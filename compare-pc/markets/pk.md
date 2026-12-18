# Market Profile: Pakistan 🇵🇰 (PK)

Shared by `compare-pc` and `compare-hp`. Facts dated "(as of …)" are volatile: re-verify them via real-time research at analysis time.

## Format
* **Currency & price format:** Rupees, `Rs 85k` below one lakh, `Rs 1.05 lakh` from one lakh (**max 2 decimals**, as OLX prints "Rs 1.05 Lac"; 1 decimal would make Rs 1,05,000 and Rs 1,10,000 look the same). Local media print full figures (`Rs 563,999`) or "lakh" in prose.
* **Value unit:** points per Rs 10,000 (`Score ÷ (Price ÷ 10,000)`).
* **Estimate marker:** `(≈Rs 85k [Estimate])`.
* **Effective price:** labels show the listing price; the value table adds an "Effective (incl. PTA tax)" column and the value ranking uses it. Use the CNIC tax route for phones bought locally; the passport route only applies within 60 days of the buyer's own arrival.

## Price Sources
* **New phones:** official brand stores/distributors, Daraz, PriceOye (phone-focused e-tailer), ProPakistani/PhoneWorld price pages.
* **New PC parts:** Daraz, PC e-tailers such as CZone and Galaxy Computers (*verify* they're still current), physical markets.
* **Used:** OLX Pakistan (biggest classifieds; its mobile category also carries new units; blocks automated access, readable via search caches), Harib (harib.com.pk: aggregated shop listings with PTA status badges and tax estimates; prices may be stale) (field test, Dec 2026; *verify*), Facebook Marketplace/buy-sell groups, Daraz "Like New".
* **Physical markets:** Hafeez Centre & Hall Road (Lahore); Saddar mobile market/Star City & Techno City (Karachi).
* Distinguish **PTA approved**, **non-PTA** and **used** prices. Most of the gap is the PTA/FBR tax.

## Electricity (compare-pc)
* One uniform NEPRA tariff covers all DISCOs **and K-Electric**. Residential base rates per kWh, after the Feb 2026 per-unit cuts (as of Dec 2026):
  * **Protected** (≤200 units/month for the past 6 months): 1–100 Rs 10.54, 101–200 Rs 13.01.
  * **Unprotected:** 1–100 Rs 22.44, 101–200 Rs 28.91, 201–300 Rs 33.10, 301–400 ~Rs 36.46, 401–500 ~Rs 38.95, 501–600 ~Rs 40.22, 601–700 ~Rs 41.85, >700 ~Rs 47.20.
  * Since Feb 2026 every slab, protected ones included, also pays fixed charges of Rs 200–675 per kW per month.
* A monthly fuel cost adjustment (FCA), quarterly adjustments and taxes come on top. Example: the Sep 2026 FCA was +Rs 2.36/unit, notified 7 Nov 2026. A gaming-PC household is usually unprotected: effective cost = slab rate + FCA + taxes + fixed charge.
* In Oct 2026 the government announced it will scrap or relax the 200-unit/6-month protected rule. It was not finalised as of Dec 2026.
* **Load-shedding** follows feeder losses. Punjab households reported 4–6 h outages plus voltage swings that damaged appliances (Jul 2026). Karachi's very-high-loss KE feeders averaged ~12 h/day (NEPRA, Sep 2026). Recommend a UPS/inverter, stabilizer/surge protection and a quality PSU.

## Network & Registration (compare-hp)
* **Operators (as of Dec 2026):** Jazz, Ufone, Zong. PTCL bought Telenor Pakistan (31 Dec 2025) and merged it with Ufone/PTML (effective 1 Jul 2026); PTA share Oct 2026: Jazz 36.4%, Ufone 36.0%, Zong 26.6%. "e&" rebrand on hold.
* **5G (as of Dec 2026):** auction 10 Mar 2026 — Jazz 700/2300/2600/3500 MHz, Ufone 2600/3500 (largest 3.5 GHz share), Zong 2600/3500. Jazz & Zong launched 19 Mar 2026; Ufone got its PTA commencement letter Apr 2026, rolling out later (Islamabad first). Rollout is phased: check the buyer's city; prefer phones with 3.5 GHz (n78).
* **Statuses (DIRBS):**
  * **Compliant (PTA Approved/Registered)**: safe, provided the model in the 8484 reply matches the phone and every IMEI (SIM 2/eSIM too) is Compliant.
  * **Non-PTA (valid IMEI, unregistered)**: caution. Works **60 days** from first use on a local SIM, then gets blocked unless the PTA tax is paid. Visiting overseas Pakistanis and foreigners can use **TMRS**: 1 device tax-free for 120 days from arrival, per visit. Add the tax to the effective price. Working on a SIM today does not prove registration.
  * **Carrier-locked "JV" (any PTA status)**: ⚠️ never the primary pick. Local SIMs and eSIMs are rejected until the foreign carrier unlocks it, and paying PTA tax does not unlock it, so effective price = n/a. Check Settings › General › About › Carrier Lock = "No SIM restrictions".
  * **Blocked / Stolen / invalid (non-GSMA) IMEI / patched or CPID / model mismatch / only one IMEI paid**: ⚠️ never the primary pick.
* **How to check:** dial `*#06#` (don't trust the box) and SMS each IMEI to **8484**, or use the DVS app or DIRBS web (dirbs.pta.gov.pk). The IMEI on the box must match the phone. Tax is paid via a PSID from DIRBS or `*8484#`.
* **PTA tax:** FBR duties/taxes on customs value by USD slab, ~40% average plus fixed duties/levies (FBR to NA committee, Jun 2026; snippet only); passport rate < CNIC rate. Finance Act 2026-27 cut RD/ACD (Sep 2026). Used-phone values: Valuation Ruling 2070/2026 (Apr 2026, up to +175% on older models). Example: iPhone 17 Pro Max ≈ Rs 204,954 passport / Rs 225,449 CNIC (Jul 2026). Always look up the exact model. Online calculators disagree by up to 2× because they use different FBR values: show a range, and tell the buyer to confirm the exact duty by IMEI on FBR WeBOC ("Mobile Device Duty Information") or by generating the DIRBS PSID before paying (field test, Dec 2026; *verify*).
* **eSIM:** no documented loophole. eSIM IMEIs are checked and blocked like physical ones. US-model iPhones from the 14 onward are eSIM-only: check the buyer's operator supports eSIM for it.

## Local Used-Market Risks
* **PC:** old ex-mining RX 570/580s are sold widely at Hafeez/Techno City, plus relabelled "RX 580 2048SP" cards (really RX 570s). Verify with GPU-Z and a real game test, check the fans, and repaste. Watch for hardware stressed by voltage swings.
* **Phones:** **patched/CPID** (IMEI rooted, masked or borrowed from a cheaper taxed phone; illegal, blockable anytime or after an OS update; 8484 often names a different model), **JV** (carrier-locked imports run via Gevey/"Turbo SIM"), **"X months SIM time"** in a listing (most likely someone else's 120-day TMRS registration, paired to their SIM and not transferable: treat as non-PTA and verify with 8484), **stolen phones re-IMEI'd** in repair shops (Karachi arrests, Nov 2026), cloned/fake devices (PTA: buy from reputable sellers with original box + warranty, distrust too-cheap prices).
* **Culture:** bargaining is normal. Meet in person and check PTA status on every IMEI before paying.

## Sources
* [NEPRA leaves end-consumer tariff unchanged](https://tribune.com.pk/story/2586812/nepra-leaves-end-consumer-tariff-unchanged): Express Tribune, 13 Jan 2026
* [NEPRA approves Rs350 fixed monthly charge](https://tribune.com.pk/story/2592092/nepra-approves-rs350-fixed-monthly-charge): Express Tribune, 12 Feb 2026 (slabs above = Jan rates minus these cuts)
* [NEPRA notifies Rs2.36 per unit hike](https://tribune.com.pk/story/2639122/nepra-notifies-rs236-per-unit-hike-in-electricity-price): Express Tribune, 7 Nov 2026
* [Govt to end slab system punishing consumers crossing 200 units](https://www.dawn.com/news/2040250/govt-to-end-slab-system-punishing-power-consumers-crossing-200-unit-threshold): Dawn, 27 Oct 2026
* [NEPRA orders K-Electric to end load-shedding](https://tribune.com.pk/story/2627009/nepra-orders-k-electric-to-end-load-shedding): Express Tribune, Sep 2026 (snippet)
* [Power outages rile citizens](https://tribune.com.pk/story/2616018/power-outages-rile-citizens-1): Express Tribune, 2 Jul 2026
* [PTCL completes acquisition of Telenor Pakistan](https://www.dawn.com/news/1964301): Dawn, 31 Dec 2025
* [Telenor Pakistan, Ufone merge into PTML](https://propakistani.pk/2026/07/02/telenor-pakistan-ufone-merge-into-ptml-as-ptcl-splits-from-mergeco/): ProPakistani, 2 Jul 2026 (snippet; fetch blocked)
* [Ufone rebranding: PC restrains PTA](https://www.brecorder.com/news/40439503/ufone-rebranding-pc-restrains-pta-from-granting-approval): Business Recorder, 15 Sep 2026
* [Ufone market share hits 36%](https://www.techjuice.pk/ufone-cellular-market-share-hits-36-closes-gap-with-jazz/): TechJuice, Nov 2026 (PTA Oct data)
* [Who won Pakistan's 5G auction?](https://profit.pakistantoday.com.pk/2026/03/12/who-won-pakistans-5g-auction/): Profit (Pakistan Today), 12 Mar 2026
* [PTA issues 5G licences to three operators](https://tribune.com.pk/story/2598531/pta-issues-5g-licences-to-three-operators): Express Tribune, 20 Mar 2026
* [PTA authorizes Ufone commercial 5G rollout](https://www.phoneworld.com.pk/pta-authorizes-ufone-to-begin-nationwide-commercial-5g-rollout/): PhoneWorld, 20 Apr 2026
* [PTA approval in 2026: how to dodge the IMEI block](https://www.techjuice.pk/guides/pta-approval-in-2026-how-to-dodge-the-imei-block-and-save-your-wallet/): TechJuice, 19 Jan 2026
* [DIRBS FAQs](https://dirbs.pta.gov.pk/faqs): PTA, undated (snippet; site refused connection)
* [PTA warns mobile buyers to exercise caution](https://www.thenews.com.pk/print/1214179-pta-warns-mobile-buyers-to-exercise-caution): The News, 28 Jul 2024
* [Used imported mobiles costlier after 175pc FBR hike](https://tribune.com.pk/story/2604416/used-imported-mobiles-become-costlier-after-175-fbr-hike): Express Tribune, 23 Apr 2026
* [PTA tax on phones up to $200 may be reduced: FBR chairman](https://propakistani.pk/2026/06/21/pta-tax-on-imported-phones-up-to-200-may-be-reduced-fbr-chairman/): ProPakistani, 21 Jun 2026 (snippet; FBR $200 slab context)
* [RD, ACD slashed on imported mobile phones](https://www.brecorder.com/news/40438963/rd-acd-slashed-on-imported-mobile-phones): Business Recorder, 11 Sep 2026
* [iPhone 17 PTA tax in Pakistan](https://www.phoneworld.com.pk/apple-iphone-17-17-air-17-pro-17-pro-max-pta-tax/): PhoneWorld, updated 8 Jul 2026
* [Karachi police recover 435 stolen and non-PTA phones](https://www.phoneworld.com.pk/karachi-police-recover-stolen-mobile-phones-imei-tampering/): PhoneWorld, 3 Nov 2026
* [5 graphics cards under Rs 30k](https://www.techjuice.pk/5-graphics-cards-under-rs-30k-for-low-budget-1080p-gaming-in-pakistan/): TechJuice, ~Dec 2025
* [Top online shopping websites of Pakistan](https://www.phoneworld.com.pk/top-5-online-shopping-websites-of-pakistan/): PhoneWorld, undated (OLX, Daraz; snippet)
* [Daraz now also offering used electronics](https://www.brecorder.com/news/40258370): Business Recorder, 2024 (snippet)
* [Selling safely on Facebook Marketplace: 2026 guide](https://www.techjuice.pk/guides/selling-safely-on-facebook-marketplace-the-ultimate-2026-guide/): TechJuice, 2026 (snippet)
* [Mobile market of Lahore](https://www.phoneworld.com.pk/mobile-market-of-lahore/): PhoneWorld, undated (Hafeez Centre, Hall Road; snippet)
* [Build a 1080p gaming PC for Rs 51,000](https://propakistani.pk/2017/10/30/build-new-1080p-gaming-pc-rs-51000-guide/): ProPakistani, 30 Oct 2017 (CZone, Galaxy)
* [Customs seizes smuggled phones in Saddar mobile market raid](https://www.thenews.com.pk/print/1322012-customs-seizes-smuggled-cell-phones-in-saddar-mobile-market-raid): The News, 2025 (Star City; snippet)
