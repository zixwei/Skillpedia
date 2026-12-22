---
name: wf-api-integration-enhanced
description: Look up or integrate WorldFirst Enhanced APIs (/api/open/v1/) over HTTPS in any language. Covers account and store information, global and connected accounts, merchant authorizations, charges, referrals, single and batch payouts, card issuing, foreign exchange, and reporting. Includes endpoint guides, JSON Schema, and guidance for OAuth 2.0, API key authentication, RSA256 signing and verification, and webhooks.
---

# WorldFirst Enhanced API integration

Integrate with the WorldFirst Enhanced API over HTTPS. Enhanced endpoints use `/api/open/v1/`.

## Select an endpoint

1. Identify the target module using the [decision tree, scenarios, and module index](references/routing.md).
2. Use the module README to find the endpoint, then open its `GUIDE.md` and adjacent `payloads.schema.json`. Find the corresponding page in the [WorldFirst official documentation index](https://docs.worldfirst.com/llms.txt) by module, method, and path. Check fields, conditional requirements, enumerations, and error codes.
3. OAuth authorization uses a browser redirect. Follow the [OAuth authorization guide](references/authorization/oauth2/authorize/GUIDE.md) to construct the URL and verify the callback.

## Select a language

For API lookups, provide the contract and authentication rules directly. When writing code, use the language requested by the user. If the user did not specify a language, infer it from the target module's source files, dependency manifest, and build tools. Reuse the project's HTTP, JSON, and cryptography libraries. Ask the user to choose a language or module if there is no target project, or if several modules in a multilingual project are equally suitable.

## Integration workflow

1. Confirm the gateway environment, the application's authentication mode, and the credential source. Use each environment's own gateways and credentials.
2. Implement HTTP calls and authentication in the selected language using the [common integration guide](references/common/README.md). Add delegation headers as specified by the endpoint. The RSA example bundled with the skill illustrates how to sign the original bytes.
3. Generate the request mapping and result handling needed by the project. Use `GUIDE.md` to check fields, conditions, and business statuses. Reuse existing wrappers where available.
4. Run the target project's build and applicable local checks for the selected authentication mode, result handling, delegated requests, and Webhook redelivery. Report which checks passed and which still need integration testing. Keep funds-moving tests out of the default suite. Use a sandbox gateway and explicit authorization for live financial tests.

## Security rules

- Send all requests over HTTPS. Verify RSA-signed responses. Verify notifications using the configured authentication mode before running business logic.
- Load credentials from environment variables, deployment configuration, or a secrets manager. Limit logs and exception details to safe metadata such as correlation IDs, HTTP status, and result codes. Omit credentials, OAuth tokens, signatures, and business payloads.
- Use unique idempotency keys for create operations and keep the request content unchanged on retries. Confirm the final financial status by querying the operation or receiving an asynchronous notification.
