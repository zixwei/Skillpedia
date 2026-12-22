# Beneficiary management

## Official documentation

- [WorldFirst documentation - Benedict](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/beneficiary)
- [inquiryTemplate](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_template) | [bindBeneficiary](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/bind_beneficiary) | [removeBeneficiary](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/remove_beneficiary) | [editBeneficiary](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/edit_beneficiary) | [inquiryBeneficiaryList](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_beneficiary_list) | [notifyBindBeneficiary](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_bind_beneficiary)

## Required clarification before generating code

**Yes.** Ask the user before generating the code:

**Could you ask if your Payout integration scene uses card details mode or card token mode?**

| Mode | Description | The interface that needs to be integrated |
| --- | --- | --- |
| Card Details Mode | Send bank card details directly each time payout | Only `inquiry-template/` (Query card template) |
| Token Mode | Bind it first token, follow it up with token | All 6 Interfaces |

## Endpoints

| Endpoint | Directory | Description |
| --- | --- | --- |
| Query Card Template | `inquiry-template/` | Query card template field requirements for the specified country/currency/account type |
| Tie it up, beneficiary. | `bind/` | Tie payee to WorldFirst account, get beneficiaryToken |
| Remove | `remove/` | Remove bound |
| Edit beneficiary | `edit/` | Modify beneficiary nickname |
| Query for beneficiary list | `inquiry-list/` | pagination Queries beneficiary |
| Binding notification | `notify-bind/` | webhook notification: WorldFirst notifyor binding result |

## Integration workflow

### Card details mode

Only `inquiry-template/` interfaces are required to query card template field requirements.

### Token mode

It is recommended that the interface be in the following order:
1. Query card template  Know which fields need to be passed
2. Tie the payee to get beneficiaryToken
3. Receive binding notifications  confirm binding results (callback)
4. Ask beneficiary list * Manage bound
5. Edit/ delete benefiscary § as required

## Integration

Press [common integration guide](../common/README.md) Configure HTTPS and authenticate, and open the target `GUIDE.md` with `payloads.schema.json` from the interface list.
