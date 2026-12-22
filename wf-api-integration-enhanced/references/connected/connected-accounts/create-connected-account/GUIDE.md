# Create a connected account

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Register and onboard a connected merchant. Submit business, contact, and legal entity information for KYC or KYB review. Both `COMPANY` and `INDIVIDUAL` registration scenarios are supported.

## Official documentation

- [create_a_connected_account official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_connected_account)

## Endpoint

`POST /api/open/v1/accounts/create`

## Request headers

Use the [headers for the application’s authentication mode](../../../common/README.md#http-requests-and-authentication). For Connected Accounts, `access-token` is optional and `account-id` is unsupported.

## Request parameters

### Top fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `referenceAccountId` | string | Yes | Integrator-defined merchant identifier and idempotency key, up to 64 characters. |
| `registrationRegion` | string | Yes | Registered country/area, ISO 3166-1 alpha-2 code |
| `registrationLegalName` | string | Yes | Name of registered legal entity, maximum 128 characters |
| `contact` | Contact | Yes | Contact information (at least one post or telephone) |
| `legalEntityInfo` | LegalEntityInfo | Yes | Information on legal entities |
| `agreements` | Agreements | Yes | Protocol records |

### Contact object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contactEmail` | string | Conditional | Contact email address. Specify exactly one of this field and contactPhone. |
| `contactPhone` | string | Conditional | Contact phone number. Specify exactly one of this field and contactEmail. |

### LegalEntityInfo object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `legalEntityType` | string | Yes | Type of legal entity: `INDIVIDUAL` (individual) or `COMPANY` (enterprise/corporate) |
| `company` | Company | Conditional | Details of the legal entity of the company, required when legalEntityType is COMPANY |
| `individual` | Individual | Conditional | Details of the individual legal entity, required when legalEntityType is INDIVIDUAL |
| `businessProfile` | BusinessProfile | Yes | Commercial archives |
| `relatedParties` | array[RelatedParty] | No | List of associated parties (UBO, directors, legal representatives, etc.) |

### Company object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `legalName` | string | Yes | Legal name of the company |
| `registrationType` | string | Yes | Type of registration |
| `registrationNo` | string | Yes | Company registration number |
| `registrationAddress` | Address | Yes | Registered address |
| `englishRegistrationAddress` | Address | No | Address of registration in English |
| `registrationDate` | string | Yes | Date of registration (in ISO 8601 format) |
| `certificates` | array[Certificate] | No | List of identity documents |
| `attachments` | array[Attachment] | No | Attachment List |
| `companyType` | string | Yes | Type of company (e.g. CompanyType) |
| `enterpriseType` | string | No | Type of enterprise |
| `stockCode` | string | No | Stock Code |
| `stockMarket` | string | No | Listed market |
| `staffNumber` | string | No | Number of employees |
| `wealthSources` | array[string] | No | Sources of wealth |
| `additionalInfo` | string | No | Can not open message |
| `taxNo` | string | No | Tax number |
| `vatNo` | string | No | VAT No. |

### Individual object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `legalName` | string | Yes | Legal name |
| `userName` | UserName | Yes | Username (full name, name, last name) |
| `userEnglishName` | UserName | No | English Name |
| `gender` | string | Yes | Gender |
| `certificates` | array[Certificate] | Yes | List of identity documents |
| `attachments` | array[Attachment] | No | Attachment List |
| `nationality` | string | Yes | Nationality (ISO 3166-1 alpha-2) |
| `birthDate` | string | Yes | Date of birth (in ISO 8601 format) |
| `birthPlace` | string | No | Place of birth |
| `residentAddress` | Address | Yes | Address of residence |
| `englishResidentAddress` | Address | No | Address of residence in English |
| `contactAddress` | Address | No | Contact address |
| `department` | string | No | Sector |
| `position` | string | No | Positions |
| `wealthSources` | array[string] | No | Sources of wealth |
| `additionalInfo` | string | No | Can not open message |
| `taxNo` | string | No | Tax number |
| `vatNo` | string | No | VAT No. |

### BusinessProfile object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `businessName` | string | Yes | Business name |
| `englishBusinessName` | string | No | English Business Name |
| `industryType` | string | Yes | Type of industry |
| `merchantCategoryCode` | string | No | Business class code |
| `brand` | string | No | Brand |
| `logo` | string | No | Logo URL |
| `operatingRegions` | array[string] | No | List of areas of operation |
| `goodsOrServices` | array[string] | No | Description of goods or services |
| `websites` | array[string] | No | Website List |
| `businessAddress` | Address | Yes | Business Address |
| `stores` | array[Store] | No | List of outlets |
| `fundsSources` | array[string] | No | Source of funds |
| `fundsDestinations` | array[string] | No | Where's the money? |
| `usEcBusinessType` | string | No | Type of U.S. electric power vendor |
| `webSiteReady` | boolean | No | Website availability |
| `ecBusinessWebsites` | array[EcBusinessWebsite] | No | List of the electronics provider ' s business sites |

### RelatedParty object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `relationship` | string | Yes | Related Party Relationship Type (Relationshipship list) |
| `legalEntityType` | string | Yes | Type of legal entity: INDIVIDUAL or COMPANY |
| `individual` | Individual | Conditional | Personal details, required when legalEntityType is INDIVIDUAL |
| `company` | Company | Conditional | Company details, required when legalEntityType is COMPANY |
| `shareHoldingRatio` | string | No | Shareholding |
| `fundsSources` | array[string] | No | Source of funds |
| `fundsDestinations` | array[string] | No | Where's the money? |
| `additionalInfo` | string | No | Can not open message |

### Certificate object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `certificateType` | string | Yes | Document type (enumerate CertificateType) |
| `certificateNo` | string | Yes | ID number. |
| `files` | array[string] | Yes | Document File URL List |
| `holderName` | string | No | Name of holder |
| `effectivePeriodType` | string | No | validity period type |
| `effectiveDate` | string | No | Effective date (in ISO 8601 format) |
| `expiresDate` | string | No | Expiration date (in ISO 8601 format) |
| `certificateAuthority` | string | No | Licensing authority |

### Attachment object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `attachmentType` | string | Yes | Attachment Type |
| `attachmentKey` | string | Yes | Annex ID |
| `attachmentName` | string | No | Attachment Name |

### Address object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `region` | string | Yes | Country/area (ISO 3166-1 alpha-2) |
| `state` | string | No | State/Province |
| `city` | string | Yes | Urban |
| `address1` | string | Yes | Address Line 1 |
| `address2` | string | No | Address Line 2 |
| `zipCode` | string | No | Postal code |

### UserName object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fullName` | string | No | Full Name |
| `firstName` | string | No | Synchronising folder |
| `middleName` | string | No | Intermediate name |
| `lastName` | string | No | Last name |

### Store object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `storeName` | string | Yes | Name of the store |
| `storeAddress` | Address | Yes | Door address. |

### EcBusinessWebsite object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `url` | string | Yes | Website URL |

### Agreements object

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `agreedToTermsAndConditions` | boolean | Yes | Whether to agree to the platform service agreement must be true |
| `agreedToDataUsage` | boolean | Yes | Whether to agree to data use authorization must be true |
| `agreedTo2C2PAnd2C2BPlusTermsAndConditions` | boolean | Conditional | TH Area recquired, consenting to articles 2C2P and 2C2B+ |
| `accessType` | string | No | Access permissions type (lists AccessType) |
| `accessScope` | string | No | Access range, required when accessType is SCOPED |

### Request example (scenario COMPANY)

```json
{
  "referenceAccountId": "PARTNER_MERCHANT_001",
  "registrationRegion": "GB",
  "registrationLegalName": "Example Trading Ltd.",
  "contact": {
    "contactEmail": "info@example-trading.com",
    "contactPhone": "+442071234567"
  },
  "legalEntityInfo": {
    "legalEntityType": "COMPANY",
    "company": {
      "legalName": "Example Trading Ltd.",
      "registrationType": "PRIVATE_LIMITED",
      "registrationNo": "12345678",
      "registrationAddress": {
        "region": "GB",
        "city": "London",
        "address1": "123 Business Street",
        "zipCode": "EC1A 1BB"
      },
      "registrationDate": "2020-01-15",
      "companyType": "PRIVATE_LIMITED"
    },
    "businessProfile": {
      "businessName": "Example Trading",
      "industryType": "RETAIL",
      "businessAddress": {
        "region": "GB",
        "city": "London",
        "address1": "123 Business Street",
        "zipCode": "EC1A 1BB"
      }
    },
    "relatedParties": [
      {
        "relationship": "LEGAL_REPRESENTATIVE",
        "legalEntityType": "INDIVIDUAL",
        "individual": {
          "legalName": "John Smith",
          "userName": {
            "fullName": "John Smith",
            "firstName": "John",
            "lastName": "Smith"
          },
          "gender": "MALE",
          "certificates": [
            {
              "certificateType": "PASSPORT",
              "certificateNo": "AB1234567",
              "files": ["https://example.com/passport.jpg"]
            }
          ],
          "nationality": "GB",
          "birthDate": "1980-05-20",
          "residentAddress": {
            "region": "GB",
            "city": "London",
            "address1": "456 Residential Road",
            "zipCode": "SW1A 1AA"
          }
        }
      }
    ]
  },
  "agreements": {
    "agreedToTermsAndConditions": true,
    "agreedToDataUsage": true
  }
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "status": "REGISTERED",
  "id": "2088000000000001",
  "referenceAccountId": "PARTNER_MERCHANT_001",
  "createdAt": "2026-04-12T10:00:00+08:00"
}
```

## Error codes

| Result code | Result status | Description |
| --- | --- | --- |
| `SUCCESS` | S | Create successful, account is in the clearance process |
| `REPEAT_REGISTRATION` | F | Repeated registration, referenceAccountId already exists |
| `REGISTRATION_UNDER_REVIEW` | F | Account is under review. Unable to repeat |
| `REGISTRATION_CLOSED` | F | Registration access closed. |
| `PARAM_ILLEGAL` | F | Parameter is illegal, checking required filed and formatting |
| `INVALID_PHONE_FORMAT` | F | telephone number format invalid |
| `INVALID_EMAIL_FORMAT` | F | Mailbox Format Invalid |
| `UN_SUPPORT_BUSINESS` | F | Not supported business type |
| `SYSTEM_ERROR` | U | System error, please try again later |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
