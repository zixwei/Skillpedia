---
name: trip-travel-search
description: Trip.com search for hotels, flights, trains, and car rentals through the trip MCP server. Search is temporarily suspended and the server may expose no search tools. Use when the user asks to search Trip.com or use this plugin, to check whether a search tool is available and, if not, tell the user the service is suspended.
---

> 边界:预订/付款须用户当次同意, 凭证不入库。

# Trip.com travel search

## Service status: temporarily suspended

Trip.com has suspended the search tools while it improves them. They will
return in phases. Before following the rest of this skill, check whether the
`trip` MCP server currently exposes the tool you need.

If the tool is not listed, or a call says it is unavailable:

- Tell the user that Trip.com search through this plugin is temporarily
  unavailable. Do not give a return date; none has been announced.
- Do not call the tool, retry, or ask the user to reinstall or reconfigure.
- Do not invent results, prices, availability or Trip.com links, and do not
  present information from other sources as Trip.com results.

If the tool is listed, use it as described below.

## About the tools

The tools of the `trip` MCP server are read-only. None of them books anything:
every result carries a Trip.com link, and the user completes the booking there.

## When to use

- The user wants hotels in a place for specific dates: `search_hotels`.
- The user wants flight fares for a route and dates: `search_flights`.
- The user wants train tickets between stations or cities: `search_trains`.
- The user wants to rent a car at a place for given times: `search_car_rentals`.

Ask the user only for missing trip details (place, dates, number of travellers).
Fill the technical fields below yourself.

## search_hotels

Required: `head`, `destination`, `stay`.

| Field | Rule |
| --- | --- |
| `head.currency` | Three-letter code, e.g. `USD`. |
| `head.deviceType` | `Desktop` or `Mobile`. Use `Desktop` unless you know the user is on a phone. |
| `head.userCountryCode` | Two-letter country the user is in, e.g. `US`. |
| `head.pos` | Two-letter sales market, normally the same as `userCountryCode`. |
| `head.locale` | `en-US` (default) or `zh-HK`. |
| `destination.cityName` | City name. Add `countryName` when the city name is ambiguous. |
| `destination.latitude`, `destination.longitude` | Required in practice. Use well-known coordinates of the city centre, or of the landmark the user named. Do not invent coordinates for a place you cannot identify; ask the user instead. |
| `stay.checkIn`, `stay.checkOut` | `yyyyMMdd`, no separators, e.g. `20270110`. |
| `stay.roomCount` | Always `1`. |
| `stay.adults` | 1 to 8. Children go in `stay.children` as `[{"age": 7}]`, up to 3. |

Optional: `filters` (price range, star levels, hotel types, facilities), `sort`
(`by` and `order`), `page` (`index`, `size` up to 20).

Example:

```json
{
  "head": {"locale": "en-US", "currency": "USD", "deviceType": "Desktop", "userCountryCode": "US", "pos": "US"},
  "destination": {"cityName": "Tokyo", "countryName": "Japan", "latitude": 35.6812, "longitude": 139.7671},
  "stay": {"checkIn": "20270110", "checkOut": "20270112", "roomCount": 1, "adults": 2}
}
```

## search_flights

Required: `head`, `route`, `dates`, `tripType`, `cabin`, `passengers`, `limit`.

| Field | Rule |
| --- | --- |
| `head.locale`, `head.language`, `head.currency` | e.g. `en-US`, `en`, `USD`. |
| `route.departureCity`, `route.arrivalCity` | Three-letter IATA codes. City codes by default (`TYO`, `LON`); set `departureType` or `arrivalType` to `AIRPORT` when passing an airport code (`HND`). |
| `dates.departureStart`, `dates.departureEnd` | `yyyy-MM-dd`. A range of at most seven days; use the same date twice for a single day. |
| `dates.returnStart`, `dates.returnEnd` | Round trips only, same format. |
| `tripType` | `OW` one-way, `RT` round trip. |
| `cabin` | `Y` economy, `W` premium economy, `C` business, `F` first. |
| `passengers` | `adults` (1 to 9), `children`, `infants`. All three are required; pass `0` when there are none. |
| `limit` | 1 to 20. |

Optional `filters`: `nonstopOnly`, `airlineCode`, and departure or arrival time
windows per journey.

Example:

```json
{
  "head": {"locale": "en-US", "language": "en", "currency": "USD"},
  "route": {"departureCity": "SIN", "arrivalCity": "TYO"},
  "dates": {"departureStart": "2027-01-10", "departureEnd": "2027-01-12"},
  "tripType": "OW",
  "cabin": "Y",
  "passengers": {"adults": 1, "children": 0, "infants": 0},
  "limit": 5
}
```

## search_trains

Required: `head`, `departureLocation`, `arrivalLocation`, `departureDate`.

| Field | Rule |
| --- | --- |
| `head.locale` | `language-REGION`, e.g. `en-US` or `zh-HK`. Do not send tags like `zh-Hant-HK`. |
| `head.currency` | Three-letter code, e.g. `GBP` or `CNY`. |
| `departureLocation`, `arrivalLocation` | Prefer `name` (station or city, e.g. `London`, `Shanghai Hongqiao`). Use `code` only when taken from a previous result. |
| `departureDate` | `yyyy-MM-dd`. |
| `tripType` | `single` (default) or `return`. |
| `returnDate` | `yyyy-MM-dd`. Required for, and only allowed with, `tripType` `return`. |
| `passengers` | Optional; defaults to one adult. Each item may set `type` (`1` child, `2` adult, `3` senior, `4` baby, `5` youth) and optional `age`. |
| `preference` | Optional. `directOnly`, `sortBy` (`CHEAPEST` / `EARLIEST` / `FASTEST` / `LATEST`), departure/arrival time windows as `HH:mm`, `minPrice` / `maxPrice`. |
| `limit` | 1 to 20; default `5`. |

A return trip takes **two calls**:

1. `tripType` `return` with `returnDate` lists outbound trains.
2. After the user picks one, **repeat the first call unchanged** (same
   locations, dates, `tripType` `return`, `returnDate`) and add `leg`
   `inbound` plus `selectedOutbound` from that offer: `departureDateTime`,
   `arrivalDateTime`, and `trainNumbers`. Copy those three fields verbatim
   from the offer (structured `trainNumbers` is already an array; do not
   reformat datetimes to ISO `T` form). If you only have the text line, take
   the `trains:` values split on ` / `.

Example (one-way):

```json
{
  "head": {"locale": "en-US", "currency": "GBP"},
  "departureLocation": {"name": "London"},
  "arrivalLocation": {"name": "Manchester"},
  "departureDate": "2027-01-10",
  "limit": 5
}
```

Example (return, step 2 — inbound):

```json
{
  "head": {"locale": "en-US", "currency": "GBP"},
  "departureLocation": {"name": "London"},
  "arrivalLocation": {"name": "Manchester"},
  "departureDate": "2027-01-10",
  "tripType": "return",
  "returnDate": "2027-01-12",
  "leg": "inbound",
  "selectedOutbound": {
    "departureDateTime": "2027-01-10 08:11:00",
    "arrivalDateTime": "2027-01-10 10:24:00",
    "trainNumbers": ["LM100100", "AW120200"]
  },
  "limit": 5
}
```

## search_car_rentals

Required: `head`, `pickup`, `pickupTime`, `dropoffTime`.

| Field | Rule |
| --- | --- |
| `head.locale` | Market/site `language-REGION`, e.g. `en-SG`, `en-US`, `en-XX`, or `zh-HK`. The region is required; `en` alone and `zh-CN` are not supported. Prefer a user-specified Trip.com site, market, or locale; otherwise combine the user's language and country/market (English falls back to `en-XX` when no dedicated site exists or the market is unknown; Chinese uses `zh-TW` in TW, `zh-SG` in SG, and `zh-HK` otherwise). Never infer `head.locale` from the pickup location, and keep the reply in the user's language regardless of `head.locale`. |
| `head.currency` | Three-letter ISO 4217 code, e.g. `USD`. Use a user-stated currency first (e.g. `JPY`). Otherwise, when the user's country/market is known, automatically use its local currency without asking first (e.g. `SGD` for SG, `USD` for US, even for a pickup at Tokyo Narita). Never infer currency from the pickup location. Ask only when both a user-stated currency and the user's market are unknown; with the first returned prices, state the currency briefly and offer to switch if needed. |
| `head.deviceType` | Optional. `Desktop` (default) or `Mobile`. |
| `pickup.name` | Airport, station, hotel or address name, e.g. `Los Angeles International Airport`. The name alone is enough. |
| `pickup` extras | Optional: `cityName`, `locationType` (`airport`, `train`, `city`, `other`), `locationCode` (IATA code of an airport), `latitude` with `longitude` (always both). |
| `dropoff` | Same shape as `pickup`. Omit it when the car is returned at the pickup place. |
| `pickupTime`, `dropoffTime` | Local time at that place as `yyyy-MM-dd HH:mm`, e.g. `2027-01-20 10:00`. `dropoffTime` must be later than `pickupTime`. Ask the user when a time is unknown; do not invent one. |

Optional `filters`, only for what the user asked for:

| Filter | Rule |
| --- | --- |
| `vehicleGroups` | A list with exactly one of `suv`, `mpv`, `economy`, `comfort`, `luxury`, `sports`, `rv`, `minibus`, `pickup`. |
| `brands` | A list of up to 10 brand names, written in the language of `head.locale`: `["Toyota"]` with `en-US`, `["豐田"]` with `zh-HK`, `["トヨタ"]` with `ja-JP`. A name in another language is not applied. |
| `seats` | Either `{"min": 5}` or `{"exact": 7}`, never both. |
| `transmission` | `auto` or `manual`. |
| `equipment` | Any of `child_seat`, `snow_tire`, `gps`, `etc`, `wifi`, `antiskid_chain`, `extra_driver`; the car must offer all listed. |
| `driveType` | `awd`, `fwd` or `rwd`. |

Do not send `vehicleNames`: the model filter does not match reliably at present.
When the user names a model, filter by its brand and point out the matching cars.

Do not restrict the pickup region locally; let the server resolve coverage. Typical coverage is international destinations, Hong Kong, Macau, Taiwan, and five cities in mainland China (Shanghai, Beijing, Hangzhou, Guangzhou, Shenzhen), though this is a soft hint only—still call `search_car_rentals` for other pickup places rather than refusing locally, and use the returned error message if the server reports an unsupported or unresolved location.

Example:

```json
{
  "head": {"locale": "en-US", "currency": "USD"},
  "pickup": {"name": "Los Angeles International Airport"},
  "dropoff": {"name": "San Francisco International Airport"},
  "pickupTime": "2027-01-20 10:00",
  "dropoffTime": "2027-01-22 10:00",
  "filters": {"vehicleGroups": ["suv"], "seats": {"min": 5}, "transmission": "auto"}
}
```

## Presenting results

- Each tool returns a text list, one hotel, fare, train, or car per line, with a
  Trip.com link. Show the link for every option you mention, exactly as returned.
- Hotel prices are reference prices. Flight fares are cached. Train fares are
  the lowest fare found. Tell the user the final price and availability are
  confirmed on the Trip.com page.
- Car rental results are the few cars Trip.com recommends, not every match.
  Their first line gives the pickup and return place and time actually
  searched; check it matches what the user asked. Offer the "All cars" link
  when the user wants more choice. Car prices are reference prices. The
  supplier rating ("rated 8.2") is out of 10, not out of 5.
- When a car search says filters were not applied or were loosened, tell the
  user which cars do not match what they asked for.
- Note the date formats differ: hotels use `yyyyMMdd`; flights and trains use
  `yyyy-MM-dd`; car rentals use `yyyy-MM-dd HH:mm`.

## Pitfalls

- If a call returns an error naming a missing field, fix that field and retry
  once. The message says whether to ask the user.
- The server is shared and rate limited. On a rate-limit error, wait a few
  seconds before retrying, and do not fan out many searches at once. Train
  and car rental searches are live and concurrency is tight; avoid parallel
  train or car rental searches.
- Do not send the user's name, email, phone or other personal details; the
  tools do not need them.
