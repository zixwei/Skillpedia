# Request for Information

Official specification: [Overview](https://docs.worldfirst.com/wfdocs/api-sdk/request_for_information_overview). Check date: 2026-11-18.

## Endpoints

| Operation | Guide | HTTP endpoint |
| --- | --- | --- |
| `retrieve_an_rfi` | [retrieve-an-rfi/GUIDE.md](retrieve-an-rfi/GUIDE.md) | `POST /api/open/v1/rfis/query` |
| `response_to_an_rfi` | [response-to-an-rfi/GUIDE.md](response-to-an-rfi/GUIDE.md) | `POST /api/open/v1/rfis/respond` |
| `list_rfis` | [list-rfis/GUIDE.md](list-rfis/GUIDE.md) | `POST /api/open/v1/rfis/list` |

## Integration workflow and scope

- The list endpoint returns summaries. Retrieve the RFI to get its questions. Copy `questions[].id` into `answers[].questionId`. Treat `auditKey` as an opaque string.
- Submit answers while the RFI is `ACTION_REQUIRED`. A successful submission moves it to `ANSWERED` for review. A rejected answer can return it to `ACTION_REQUIRED`. Only an RFI with `expiresAt` can expire.
- Submit 1 to 50 answers. Populate `files`, `text`, or `textList` according to `answerType`. An attachment answer accepts up to 10 files of up to 7 MB each. A text-list answer accepts up to 20 items.
- Upload attachments using the file module. Map the returned `id` and `fileName` to the answer's `fileId` and `fileName`. Answer only questions returned by the service and include every question marked `required=true`.
- The retrieve request takes only `id`. The response submission does not take a `requestId`. An attempt to answer an RFI outside `ACTION_REQUIRED` returns `RFI_INVALID_STATUS` without side effects. After a timeout, retrieve the current RFI status before deciding whether to resubmit.
- Use the `account-id` header to act on behalf of an account. In a list request, use `accountId` as a filter. Use the `access-token` header when authorized through OAuth 2.0 and permitted by the endpoint. Send at most one of these two headers per request.
- Follow the endpoint guide for `PROCESS_FAIL`. RFI operations may allow a later retry under the rules in that guide.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Enumerations


### RfiStatus

| Value | Description |
| --- | --- |
| `ACTION_REQUIRED` | Awaiting the merchant's answer. Set when the RFI is created or reopened after a rejected answer. |
| `ANSWERED` | The merchant has answered; awaiting review by the requesting party. |
| `CLOSED` | Terminal state. The requesting party approved the answer or closed the RFI. |
| `EXPIRED` | Terminal state. Reached only when an RFI with an `expiresAt` deadline passes its deadline. |

### RfiType

| Value | Description |
| --- | --- |
| `KYC_RFI` | Information request raised during the KYC process. |
| `KYC_ONGOING_CDD_RFI` | Information request raised during ongoing customer due diligence (Ongoing CDD). |

### AnswerType

| Value | Description |
| --- | --- |
| `ATTACHMENT` | File-upload question. The answer must provide the `files` field. |
| `TEXT` | Free-text question. The answer must provide the `text` field. |
| `TEXTLIST` | Text-list question. The answer must provide the `textList` field. |
