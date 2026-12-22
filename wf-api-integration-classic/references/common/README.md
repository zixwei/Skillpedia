# Classic API integration

Use the selected project's HTTP, JSON, and cryptography libraries. Get the HTTPS origin, client ID, merchant private key, and WorldFirst public key from that environment's configuration.

## Payload schemas

Each Classic endpoint guide has a sibling `payloads.schema.json`. The root validates the request and `#/$defs/response` identifies the response. For notifications, these describe the incoming event and the acknowledgment. Keep each schema's relative paths when resolving references to the [common data types](payloads.schema.json). Use the endpoint guide and its Classic documentation link for scenario-specific requirements, status transitions, and error handling.

## RSA256 signing

1. Serialize the request body as UTF-8 JSON once. Use the uppercase HTTP method, endpoint path without the origin, application client ID, and ISO 8601 timestamp.
2. Form the bytes as `UTF8(method + " " + path + "\n" + clientId + "." + requestTime + ".") + rawBodyBytes`.
3. Sign with the merchant private key using SHA-256 and RSA PKCS#1 v1.5. Base64-encode the signature bytes, then URL-encode the Base64 string.
4. Send the same body bytes over HTTPS with `Content-Type: application/json; charset=UTF-8`, `Client-Id`, `Request-Time`, and `Signature: algorithm=RSA256, keyVersion=2, signature=<encoded-signature>`. Follow the endpoint guide for any additional headers.
5. Require `Signature` and `Response-Time` before consuming a Classic API response. Verify with the WorldFirst public key over the original method and path, the expected client ID, the exact `Response-Time` value, and the raw response bytes. Extract `signature`, URL-decode it, and Base64-decode it. Treat missing or malformed headers, a mismatched client ID when returned, and an invalid signature as authentication failures. Keep HTTP errors distinct from authenticated business results.

## Webhook integration

1. Use the externally registered callback path as the signing URI. Require `Client-Id`, `Request-Time`, and `Signature`, check the expected client identity, and verify the original request bytes before parsing.
2. Persist the event and the endpoint's deduplication key together before acknowledging. A verified duplicate of an already accepted event can be acknowledged again. Process downstream business work asynchronously from the durable record.
3. Sign the exact acknowledgment bytes with the merchant private key using the callback method and path, client ID, and the same timestamp returned in `Response-Time`. Return `Content-Type`, `Client-Id`, `Response-Time`, and `Signature`. If durable acceptance or signing fails, withhold the success acknowledgment so WorldFirst can retry.

The [TypeScript RSA example](rsa-example.ts) shows signing bytes, signature verification, and a signed acknowledgment. Apply the same protocol with the target project's cryptography library.

## Result

Common response result object used by all WorldFirst API responses.

| Field | Type | Description |
| --- | --- | --- |
| `resultStatus` | `String` | `S` means the API call succeeded, including asynchronously accepted operations. `F` means failure. `U` means the outcome is unknown. |
| `resultCode` | `String` | Error code string |
| `resultMessage` | `String` | Human-readable description |

Use the endpoint guide's error table. An `F` result is never an automatic retry. For `U`, query the original operation when possible. If the endpoint allows retrying the same write, keep the original idempotency key and identical body. Preserve unfamiliar result codes for diagnostics and determine retry behavior from the documented status and operation. Separate transport, HTTP, signature, and invalid JSON failures from business results.
