# Authorize

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Start OAuth authorization by redirecting the user's browser to WorldFirst. Keep client credentials out of the URL. After the user reviews and grants access, WorldFirst redirects to `redirectUri` with an authorization code (`authCode`).

> **[WARNING]** Only approved partners can use this endpoint. Contact WorldFirst for approval and a solution suited to your business.

## Official documentation

- [authorize official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/authorize)

## Endpoint

`GET /api/open/v1/oauth/authorize`

## Request parameters

### Request example

```
https://{domain}/api/open/v1/oauth/authorize?clientId=3K5YHP442YBE9W0xxxx&redirectUri=https%3A%2F%2FredirectUri.com%2Fcallback&scope=payouts%3Awrite%20accounts%3Aread&state=a1b2c3d4e5f6&referenceAccountId=nc-test
```

## Response parameters

After the user grants access, WorldFirst redirects to your `redirectUri` with the response parameters in the query string.

### Response example

```
https://redirectUri.com/callback?authCode=SG_WDFTW3HK_2828881301697638178237324xxx&state=a1b2c3d4e5f6
```

## Error codes

This endpoint uses browser redirects. When authorization fails, WorldFirst displays the error on the authorization page.

## Integration

Build the HTTPS authorization URL and URL-encode each query parameter. Store `state` before redirecting the user's browser. Verify the returned `state` against the stored value, then [exchange the authorization code for an access token](../request-token/GUIDE.md). See the [JSON Schema](payloads.schema.json) for the request and callback query parameters.

## Implementation notes

- **Browser redirects.** Send the user to the authorization URL. Keep signatures and `Client-Id` headers out of this browser request.
- **Partner access.** Contact WorldFirst for approval before using this endpoint.
- **State parameter.** Use an unpredictable random string for `state` to protect against CSRF. The recommended length is at least 32 characters.
- **Redirect URI.** Match the registered `redirectUri` exactly, including scheme, domain, and path.
- **Authorization code.** The code expires after 10 minutes and is single-use. Restart authorization after the code expires or has been used.
- **Scope encoding.** Encode spaces in URL as `%20` instead of `+` so the value can be parsed reliably.
- **Reference account.** A single WorldFirst account can authorize multiple shops by using a distinct `referenceAccountId` for each shop.
