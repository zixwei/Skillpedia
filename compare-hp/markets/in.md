# Market Profile: India 🇮🇳 (IN)

Shared by `compare-pc` and `compare-hp`. Facts dated "(as of …)" are volatile: re-verify them with real-time research at analysis time before relying on them.

## Format
* **Currency & price format:** Rupees with Indian digit grouping (`₹1,29,900`). In prose: `₹45k` below one lakh, `₹1.2L` from one lakh (1 lakh = ₹1,00,000; max 1 decimal).
* **Value unit:** points per ₹10,000 (`Score ÷ (Price ÷ 10,000)`).
* **Estimate marker:** `(≈₹45k [Estimate])`.

## Price Sources
* **New:** brand stores and brand-authorised sellers on Amazon.in/Flipkart (Samsung warns unauthorised marketplace sellers may ship refurbished, pre-activated or counterfeit units as new; Jan 2025), Croma, Reliance Digital. PC parts: Nehru Place (Delhi), Ritchie Street (Chennai), Lamington Road (Mumbai), SP Road (Bengaluru), also CTC (Hyderabad).
* **Used PC parts/builds:** OLX (Computers & Laptops), TechEnclave Market/Classifieds, r/hwswapindia, r/hardwareswapindia; Computify's used-GPU price list as a reference (field test, Dec 2026; *verify*). OLX shows display names, not handles.
* **Fixed-price refurbishers** (Cashify, ControlZ, Amazon Renewed): no haggling; quote the member/coupon price and use the return window as the test period.
* **Used/refurbished:** Cashify (largest organised refurbished seller), ControlZ, GREST, Budli; Amazon Renewed (Amazon-certified units only since Mar 2025); OLX for private sales. Both Amazon and Flipkart dropped third-party refurbished phones in 2025; whether Flipkart still lists refurbished phones to consumers is unclear: check live.
* Organised refurbished phone market grew 13% YoY in H1 2026 (Counterpoint, as of Sep 2026).
* Distinguish **Indian official** (brand India warranty + GST invoice), **imported** and **used/refurbished** prices.

## Electricity (compare-pc)
* Tariffs are set per state by the State Electricity Regulatory Commission, usually slab-based (telescopic) plus fixed charge, fuel/power-purchase surcharge and duty. Use the user's state/DISCOM if known (tariff schedule on the DISCOM/SERC site, or the slabs on their bill); otherwise state the assumption.
* **Reference points (as of Dec 2026):**
  * Delhi: ₹3.00 (0–200) / 4.50 / 6.50 / 7.00 / ₹8.00 per kWh (>1,200) from the DERC FY2021-22 schedule, still in force (no newer DERC tariff order), plus monthly PPAC ~17–19% (Nov 2026); GNCTD subsidy makes ≤200 units free.
  * Karnataka (BESCOM etc.): flat ₹5.80/kWh energy charge for FY2025-26 and FY2026-27, plus fixed charge per kW (KERC, Mar 2025).
  * Maharashtra (MSEDCL, FY2026-27, MERC Case 75/2025): energy ₹3.96 / 10.80 / 15.03 / 17.53 per kWh (0–100 / 101–300 / 301–500 / >500 units) + ₹1.60 wheeling + FAC ₹0.20–0.60 + 16% duty; a typical 101–300-unit home pays ≈₹14.9/kWh on extra units (field test, Dec 2026; *verify*).
  * Rule of thumb: ≈₹5–15/kWh all-in. A PC's extra kWh is billed at the household's **marginal** slab, not the average: use that.
* National average supply 22.6 h/day rural, 23.4 h/day urban (2025): suggest an inverter/UPS mainly for rural or outage-prone areas.

## Network & Registration (compare-hp)
* **Operators (TRAI wireless share, Oct 2026):** Jio 39.3%, Airtel 38.1%, Vi 15.4%, BSNL 7.3%.
* **5G (as of Dec 2026):** Jio = standalone (SA) on n28 (700 MHz) + n78 (3.3 GHz), n258 (26 GHz) only in select spots. Airtel = n78 NSA, with SA on FWA and phased mobile SA rollout (2026). Vi = n78 in ~225 towns. BSNL = 4G only, 5G targeted for Dec 2026 but not commercially launched. For full Jio 5G a phone needs n28 + n78 **and** SA support; n78 covers Airtel/Vi.
* **How to check:** CEIR via DoT **Sanchar Saathi** (sancharsaathi.gov.in → "Know genuineness of your mobile handset", OTP login; or the Sanchar Saathi app) or SMS `KYM <15-digit IMEI>` to **14422**. Get the IMEI by dialling `*#06#` and match it to the box/bill and the brand/model the check returns. Lost/stolen phones are blocked via CEIR (ceir.sancharsaathi.gov.in).
* **Statuses (CEIR/KYM):**
  1. ✅ **Valid, not blacklisted** and brand/model match + Indian bill: safe.
  2. 🟡 **Not found / details mismatch, or personally imported unit:** caution, no Indian warranty; verify the IMEI on the phone matches the box and confirm with the seller.
  3. ⚠️ **Blacklisted, duplicate or "already in use"** (CEIR says avoid buying): never primary pick.
* **Rules:** IMEI tampering and knowingly possessing a device with a tampered IMEI are offences under the Telecommunications Act 2023 s.42(3)(c)/(f): up to 3 years jail and/or ₹50 lakh fine; programmable-IMEI devices count as tampering (DoT, Nov 2025). Since 22 Oct 2025, anyone buying/selling used IMEI devices must check DoT's tampered/restricted IMEI database (fee applies). Commercial importers must register IMEIs on the ICDR (Device Setu) portal before import; passenger-baggage phones appear exempt, but the official text was not confirmed.

## Local Used-Market Risks
* **Phones:** stolen or scrap phones re-flashed with new IMEIs and resold. Delhi Police seized 1,826 such phones in Karol Bagh (Nov 2025), supplied to Karol Bagh/Gaffar Market. Mumbai police busted an IMEI-changing racket at a mobile shop (Sep 2025). Unauthorised online sellers ship refurbished, pre-activated or counterfeit units as new (Samsung warning, Jan 2025).
* **OLX/private sales:** fake "army/CISF officer" buyers or sellers, advance "token" payment requests, and QR-code/UPI-PIN tricks (scanning a QR or entering a PIN only *sends* money). OLX advises never to pay before meeting the seller and checking the item.
* **PC:** ex-mining GPUs (Palit: wear can cost up to ~10% performance a year, and modifications void warranty); grey-market/counterfeit risk in open IT markets (Ritchie Street was on the USTR notorious-markets list in 2009–2010). Insist on the original GST invoice for warranty claims.

## Sources
* [Sanchar Saathi portal](https://sancharsaathi.gov.in/) – DoT, accessed Dec 2026 (fetch blocked; services confirmed via search and guides)
* [CEIR mobile user manual (KYM via SMS to 14422; avoid blacklisted/duplicate/already-in-use)](https://ceir.sancharsaathi.gov.in/HelpDocuments/English/CEIR_Mobile_User_Manual_English_v02.pdf) – DoT CEIR, undated v02 (seen in search; link now 404)
* [CEIR portal](https://ceir.sancharsaathi.gov.in/Home/) – DoT
* [How to check the IMEI of a second-hand phone](https://gadgetstouse.com/blog/2026/01/05/check-imei-of-second-hand-phone/) – Gadgets To Use, Jan 2026
* [DoT cautions manufacturers and importers on IMEI registration and tampering penalties](https://digitalindiatimes.com/dot-cautions-manufacturers-and-importers-on-mandatory-imei-registration-warns-of-strict-penalties-for-tampering/) – Digital India Times (relaying the DoT/PIB advisory), 17 Nov 2025
* [DoT press release on IMEI registration and tampering](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190763&reg=48&lang=2) – PIB, Nov 2025 (fetch blocked)
* [Telecom Cyber Security Amendment Rules, 2025](https://www.scconline.com/blog/post/2025/10/25/telecommunications-telecom-cyber-security-amendment-rules-2025-legal-news/) – SCC Online, 25 Oct 2025
* [ICDR public notice](https://icdr.ceir.gov.in/IVSDATA/NOTICE/Public_Notice.pdf) – DoT, Feb 2021
* [Jio, Airtel, Vi and BSNL add wireless users in Oct 2026 (TRAI data)](https://telecomtalk.info/jio-airtel-vi-bsnl-users-oct2026-trai/1014648/) – TelecomTalk, Dec 2026
* [5G standalone in India (Jio)](https://www.ericsson.com/en/reports-and-papers/mobility-report/articles/5g-standalone-india-jio) – Ericsson Mobility Report, Nov 2023
* [5G spectrum auction results](https://pib.gov.in/PressReleasePage.aspx?PRID=1847279) – PIB, Aug 2022
* [Airtel says its 5G network is fully SA-ready, FWA on SA](https://telecomtalk.info/airtel-says-5g-network-is-fully-sa-ready-fwa-already-runs-on-standalone-5g/1007589/) – TelecomTalk, 2026
* [Vodafone Idea expands 5G to Ujjain and nine MP towns (225 towns)](https://telecomtalk.info/vodafone-idea-expands-5g-services-ujjain-madhyapradesh/1010648/) – TelecomTalk, 2026
* [BSNL moves closer to 5G as its 4G network gains ground](https://telecomtalk.info/bsnl-5g-4gnetwork-as-its-gains-ground/1012760/) – TelecomTalk, 2026; [BSNL to launch 5G by December](https://en.channeliam.com/2026/08/15/bsnl-5g-launch-december-kerala/) – Channel IAM, 15 Aug 2026
* [MSEDCL tariff press note FY2025-26 to FY2029-30](https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MSEDCL-MYT-Order_English.pdf) – MERC, Mar 2025
* [Hike in fixed charge to raise power bill in Karnataka](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fhike-in-fixed-charge-to-raise-power-bill-in-karnataka-3466600) – Deccan Herald, 28 Mar 2025
* [No hike in electricity tariffs, assures NDMC (no DERC tariff order since FY2021-22)](https://www.tribuneindia.com/news/delhi/no-hike-in-electricity-tariffs-assures-ndmc) – The Tribune, 4 Jan 2025
* [Delhi electricity tariff 2025-26 (slabs, PPAC, subsidy)](https://thediscombill.com/tariffs/delhi/) – TheDiscomBill (third-party), updated 1 Dec 2026
* [Average rural power supply rises to 22.6 hours](https://swarajyamag.com/amp/story/news-brief/indias-average-electricity-supply-rises-226-hours-in-rural-areas-234-hours-in-urban-areas) – Swarajya (Ministry of Power data), Feb 2025
* [Amazon India revamps Renewed and drops externally refurbished products](https://aimgroup.com/2025/03/10/amazon-india-revamps-recommerce-division-renewed-drops-externally-refurbished-products/) – AIM Group, 10 Mar 2025; [Amazon Renewed update](https://inc42.com/buzz/update-amazon-renewed-to-discontinue-sales-of-externally-refurbished-products/) – Inc42, Mar 2025
* [Refurbished smartphone market eyes double-digit growth](https://www.varindia.com/news/refurbished-smartphone-market-eyes-double-digit-growth) – VARIndia, 24 Dec 2025
* [India's refurbished smartphone market grows 13% in H1 2026](https://dailypioneer.com/news/india-refurbished-smartphone-market-growth-h1-2026) – The Pioneer (Counterpoint), 1 Sep 2026
* [Samsung warning on unauthorised Amazon/Flipkart sellers](https://x.com/AimraIndia/status/1883070202746704322) – AIMRA on X, 25 Jan 2025
* [Top 7 IT markets in India](https://www.dqchannels.com/buy-best-it-products-from-these-top-7-it-markets-in-india/) – DQ Channels, Jul 2021; [Ritchie Street](https://en.wikipedia.org/wiki/Ritchie_Street) – Wikipedia
* [Karol Bagh illegal mobile manufacturing and IMEI racket busted](https://aninews.in/news/national/general-news/illegal-mobile-manufacturing-racket-busted-in-karol-bagh-five-held-over-1800-phones-seized20251127135144/) – ANI, 27 Nov 2025
* [IMEI tampering racket busted in Mumbai](https://www.lokmattimes.com/mumbai/imei-tampering-racket-busted-in-mumbai-2-arrested-from-mobile-shop-in-tunga-village-a522/) – Lokmat Times, Sep 2025
* [Another user is asking for advance payment](https://help.olx.in/hc/en-us/articles/36390705277469-Another-user-is-asking-for-advance-payment-product) – OLX India Help; [Cyber frauds exploiting goodwill of security forces](https://www.sentinelassam.com/topheadlines/cyber-frauds-exploiting-goodwill-of-security-forces-to-dupe-people-online-500228) – The Sentinel (Assam)
* [Palit: mining cards lose ~10% performance a year](https://www.pcgamer.com/palit-used-mining-graphics-cards-advice) – PC Gamer
