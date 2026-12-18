# Market Profile: Indonesia 🇮🇩 (ID, default)

Shared by `compare-pc` and `compare-hp`. Facts marked *verify* or "(as of …)" are volatile: re-check them with real-time research at analysis time.

## Format
* **Currency & price format:** Rupiah in millions, `14 Jt`, `8,5 Jt` (comma decimal, max 1 decimal). Below 1 Jt use `750 Rb`. Exact figures use dot thousands and comma decimal: `Rp1.444,70`.
* **Value unit:** points per 1 million Rupiah (`Skor ÷ Harga Jt`).
* **Estimate marker:** `(≈14 Jt [Estimasi])`.

## Price Sources
* **New (online):** Shopee (~54% of 2025 e-commerce GMV), Tokopedia + TikTok Shop (~38% combined; Tokopedia still runs as its own platform, confirmed Feb 2026), Lazada (~6%), Blibli (~3%) (as of May 2026). Prefer brand "Official Store"/Mall listings. **Bukalapak stopped selling physical goods in Feb 2025: do not use.**
* **New (offline):** brand stores and authorised retailers. Jakarta hubs are Harco Mangga Dua (computers/gadgets) and ITC Roxy Mas (phones), with footfall reported down in 2023. Hi-Tech Mall Surabaya is being turned into a youth creative hub (2026) and has few electronics traders left, so it is not a price reference.
* **Used:** Carousell ID (C2C, optional safe-pay), certified used stores with warranty and branches (e.g. Maujual, Jagofon), Tokopedia/Shopee used listings (with escrow), OLX (active Handphone/Komputer categories, no escrow), Facebook Marketplace and buy-sell groups (common, but the highest scam risk). Kaskus FJB activity is *not verified*: use it only as a secondary signal.
* **Cross-border refurbishers** (stores shipping from abroad): treat as **Inter – IMEI Tidak Jelas/Tidak Terdaftar** until the seller documents Bea Cukai registration, and add import duty/tax to the price as `[Estimasi]` (field test, Dec 2026; *verify*).
* Distinguish **resmi** (official), **inter** (international/grey import), **BM** (black market, unregistered IMEI) and **bekas** (used) prices.

## Electricity (compare-pc)
* Non-subsidised tariffs are reviewed quarterly (Permen ESDM 7/2024). Q4 2026 (Oct–Dec) is **unchanged** (as of Nov 2026). Household rates per kWh:
  * R-1 900 VA non-subsidised: **Rp1.352**
  * R-1 1.300 & 2.200 VA: **Rp1.444,70** (≈Rp1.445)
  * R-2 3.500–5.500 VA & R-3 ≥6.600 VA: **Rp1.699,53** (≈Rp1.700)
  * Subsidised: 450 VA ≈Rp415, 900 VA ≈Rp605
* Default when the class is unknown: **Rp1.444,70/kWh**. *Verify* the next quarterly decision (from Jan 2027).

## Network & Registration (compare-hp)
* **Operators (as of Dec 2026):** Telkomsel, Indosat Ooredoo Hutchison, and **XLSmart** (XL Axiata + Smartfren merger, effective Apr 2025). All three run commercial 5G.
* **5G bands:**
  * Telkomsel: 2,3 GHz (n40, 30 of 50 MHz, shared with 4G; Jul 2025).
  * Indosat: 1.800 MHz (n3), plus a 2,6 GHz rollout since Aug 2026 (e.g. Samarinda, Cirebon).
  * XLSmart: 2,3 GHz TDD (n40, 40 MHz, 5G-only; Mar 2026); 2,6 GHz use is reported.
  * Komdigi awarded new spectrum in Jul 2026: 700 MHz (XLSmart 30 / Telkomsel 20 / Indosat 20 MHz) and 2,6 GHz (Telkomsel 80 / Indosat 60 / XLSmart 50 MHz). Winners must reach 51% population 5G coverage within 5 years.
  * When judging a phone, check n40 and n3, then 2,6 GHz (n41 vs n7, *verify* which) and 700 MHz (n28) for future-proofing.
* **Statuses:**
  * **Resmi ID**: IMEI entered into CEIR via the Kemenperin manufacturer/importer route.
  * **Inter – IMEI Terdaftar**: registered via the Bea Cukai baggage/shipment route.
  * **Inter – IMEI Tidak Jelas/Tidak Terdaftar** (⚠️): includes BM units.
* **Regime:** CEIR, the national IMEI database, is managed by Kemenperin and Komdigi (formerly Kominfo) with the operators.
  * A phone with an unregistered or blocked IMEI gets no cellular signal from local operators.
  * Foreign visitors can instead use the operators' "IMEI for Foreigners" service for up to 90 days.
  * The 60 days below is a Bea Cukai registration window. It is not a period of network access.
* **Phone from abroad (Bea Cukai):**
  * Declare it on the e-CD and register at the IMEI counter in the arrivals hall. Registration is free, limited to 2 units per arrival, and the phone activates within 2×24 h.
  * The **USD 500 FOB** personal-goods exemption applies only if you register before leaving arrivals. You can still register at any Bea Cukai office within 60 days, but without the exemption.
  * Above the exemption (PMK 34/2025, from Jun 2025): import duty 10% on the value above USD 500, plus PPN and PPh 22 (reported as 12% and 5%; *verify*).
  * Used phones bought inside Indonesia can't be registered.
  * **Shipments (barang kiriman):** duty/tax is charged on delivery and the IMEI must be registered; an overseas storefront price is not the landed cost (field test, Dec 2026; *verify*).
  * A Bea Cukai status reading "Data IMEI Telah Berhasil Dikirim ke Database CEIR" means the IMEI is permanently registered.
* **How to check:**
  * Kemenperin's public check (imei.kemenperin.go.id) closed in Sep 2025, and the domain did not resolve on 3 Dec 2026.
  * Bea Cukai's IMEI page [beacukai.go.id/imei](https://www.beacukai.go.id/imei) ("Cek status IMEI Anda di sini!") only covers phones registered via the **baggage/shipment** route (Inter – IMEI Terdaftar). It links to the register/check form `old.beacukai.go.id/websitenewV2/register-imei.html` (as of Dec 2026, *verify*).
  * **Resmi ID** units will not appear there and have no public checker: verify with the official distributor's box/receipt (e.g. iBox, SEIN) plus the SIM test below. An empty Bea Cukai result does not mean a Resmi unit is unregistered.
  * Practical test: put in a local SIM and confirm you get signal and data.
  * Help: Bravo Bea Cukai, 1500225.

## Local Used-Market Risks
* **PC:** ex-mining GPUs: worn VRAM, modded/overclocked BIOS, and some cleaned and resold "like new". Check VRAM and BIOS with GPU-Z, and run a benchmark.
* **Phones:**
  * BM/inter units sold as resmi.
  * "IMEI tembak": an illegally injected registration can be revoked. In 2023 police flagged 191.965 phones (~176k iPhones) registered illegally via the Kemenperin route for blocking.
  * iCloud Activation Lock or Android FRP still tied to the previous owner. In May 2026 police reported fences posing as "Apple" to phish iCloud logins.
  * Non-original replacement screens and batteries.
  * Phones still under credit-app instalments, which can lock remotely.
  * Paid "jasa unlock/registrasi IMEI" scams. Bea Cukai registration is free.
* **Culture:** COD meetups and haggling ("nego") are normal, and "NETT" means no haggling. Meet in a public place, inspect before paying, avoid transfers or down payments (DP) outside the platform's escrow, and be wary of prices far below market.

## Sources
* [Tarif Triwulan IV 2026 Tetap](https://www.pln.co.id/tarif-listrik-triwulan-iv-2026-tetap): PLN, 3 Nov 2026
* [Daftar Tarif Listrik PLN Terbaru, Berlaku hingga Desember 2026](https://www.cnnindonesia.com/ekonomi/20261103120651-85-1422703/daftar-tarif-listrik-pln-terbaru-berlaku-hingga-desember-2026): CNN Indonesia, 3 Nov 2026
* [Daftar Lengkap Tarif Listrik PLN hingga Desember 2026](https://mediaindonesia.com/ekonomi/952427/daftar-lengkap-tarif-listrik-pln-yang-berlaku-hingga-desember-2026): Media Indonesia, Q4 2026 (decimal and subsidised figures from search snippet; page blocked)
* [Komdigi Tetapkan Pemenang Seleksi Frekuensi 700 MHz dan 2,6 GHz](https://portal.komdigi.go.id/kanal-publik/berita-kini/10409): Komdigi, 21 Jul 2026
* [Total Pita Frekuensi Telkomsel, XLSmart dan Indosat](https://selular.id/2026/07/total-pita-frekuensi-milik-telkomsel-xlsmart-dan-indosat-usai-dapat-700-mhz-dan-26-ghz/): Selular.ID, 16 Jul 2026
* [Cara XLSMART Buat Jaringan 5G Lebih Ngebut](https://selular.id/2026/03/cara-xlsmart-buat-jaringan-5g-lebih-ngebut-berbeda-dari-operator-lainnya/): Selular.ID, 13 Mar 2026
* [Frekuensi Terbatas, Kok Telkomsel Bisa Ngebut 5G-nya?](https://inet.detik.com/telecommunication/d-8022127/frekuensi-terbatas-kok-telkomsel-bisa-ngebut-5g-nya): detikInet, 21 Jul 2025
* [Apa Beda 5G Indosat dan Telkomsel?](https://inet.detik.com/telecommunication/d-5607498/apa-beda-5g-indosat-dan-telkomsel): detikInet, 2021
* [Indosat 5G di Samarinda](https://www.niaga.asia/indosat-5g-di-samarinda-kecepatan-internet-tembus-543-mbps/): Niaga.Asia, Aug 2026; [Indosat 5G di Cirebon](https://www.e-satu.com/2026/08/indosat-resmi-hadirkan-jaringan-5g-di.html): e-satu.com, Aug 2026
* [Komdigi Restui Merger XL dan Smartfren](https://teknologi.bisnis.com/read/20250417/101/1869997/komdigi-restui-merger-xl-dan-smartfren-xlsmart-beroperasi): Bisnis.com, 17 Apr 2025
* [Registrasi IMEI (barang dari luar negeri)](https://soetta.beacukai.go.id/berita/baru-pulang-dari-luar-negeri-dan-membawa-handphone-simak-informasi-registrasi-imei-berikut): Bea Cukai Soekarno-Hatta, 26 Jun 2026
* [IMEI page / Cek status IMEI](https://www.beacukai.go.id/imei): DJBC, accessed 3 Dec 2026
* [PMK 34/2025 Tegaskan Ketentuan Perpajakan atas Barang Bawaan Penumpang](https://news.ddtc.co.id/berita/nasional/1811151/pmk-342025-tegaskan-ketentuan-perpajakan-atas-barang-bawaan-penumpang): DDTCNews, 2 Jun 2025
* [Data Sudah Terkirim ke CEIR, DJBC Pastikan IMEI Terdaftar Permanen](https://news.ddtc.co.id/berita/nasional/1798973/data-sudah-terkirim-ke-ceir-djbc-pastikan-imei-terdaftar-permanen): DDTCNews, 4 Dec 2023
* [Waspada Penipuan Berkedok Jasa Unlock IMEI](https://finance.detik.com/industri/d-7868246/waspada-penipuan-berkedok-jasa-unlock-imei-cek-cara-daftar-di-bea-cukai/amp): detikFinance, 14 Apr 2025
* [Cara Cek IMEI HP Terdaftar atau Tidak di Kemenperin](https://www.kompas.tv/info-publik/618240/cara-cek-imei-hp-terdaftar-atau-tidak-di-kemenperin?page=all): Kompas TV, 18 Sep 2025
* [IMEI 191.000 HP Akan Diblokir karena Ilegal](https://tekno.kompas.com/read/2023/07/31/07280027/imei-191000-hp-akan-diblokir-karena-ilegal-sebagian-besar-iphone?page=all): Kompas.com, 31 Jul 2023
* [Shopee Kuasai 54% Pasar E-Commerce Indonesia](https://teknologi.bisnis.com/read/20260508/266/1972413/shopee-kuasai-54-pasar-e-commerce-indonesia-transaksi-tembus-rp539-triliun): Bisnis.com, 8 May 2026; [Pangsa Pasar E-Commerce 2025](https://teknologi.bisnis.com/read/20260516/84/1974139/pangsa-pasar-e-commerce-2025-shopee-tiktok-gerus-bukalapak-blibli-dan-lazada): Bisnis.com, 16 May 2026
* [Tokopedia Will Not Transition to TikTok Shop](https://en.tempo.co/read/2085100/tokopedia-will-not-transition-to-tiktok-shop-tiktok-confirms): Tempo English, Feb 2026
* [Bukalapak Tutup Layanan Jual Beli Produk Fisik](https://www.tempo.co/ekonomi/bukalapak-tutup-layanan-jual-beli-produk-fisik-di-marketplace-pembeli-masih-bisa-transaksi-hingga-9-februari-2025-1191264): Tempo, Jan 2025
* [OLX Elektronik & Gadget](https://www.olx.co.id/id-id/elektronik-gadget_c92): OLX Indonesia, accessed Dec 2026
* [Plaza Harco Mangga Dua](https://plazaharcomanggadua.com/): official site; [ITC Roxy Mas](https://www.sinarmasland.com/id/development/retail/itc-roxy-mas): Sinar Mas Land; both accessed Dec 2026
* [Mal Mangga Dua dan ITC Roxy Mas Juga Sepi Pengunjung](https://teknologi.bisnis.com/read/20231025/280/1707953/seperti-di-tanah-abang-mal-mangga-dua-dan-itc-roxy-mas-juga-sepi-pengunjung): Bisnis.com, 25 Oct 2023
* [Hi-Tech Mall Direvitalisasi Jadi Pusat Kreativitas Pemuda](https://www.suarasurabaya.net/kelanakota/2026/hi-tech-mall-direvitalisasi-jadi-pusat-kreativitas-pemuda-surabaya-mulai-31-mei-2026/): Suara Surabaya, 2026
* [Jangan Terkecoh Trik Penjual Nakal saat Berburu HP Bekas](https://selular.id/2026/06/harga-hp-baru-meroket-jangan-terkecoh-trik-penjual-nakal-saat-berburu-hp-bekas/): Selular.ID, 19 Jun 2026
* [Polisi Ungkap Modus Penadah Nyamar Jadi Pihak Apple untuk Bobol iCloud](https://www.antaranews.com/berita/5560335/polisi-ungkap-modus-penadah-nyamar-jadi-pihak-apple-untuk-bobol-icloud/): ANTARA, May 2026
* [Beli HP Bekas Ternyata Masih Dicicil](https://finansial.bisnis.com/read/20230711/563/1673832/curhat-warganet-korban-penipuan-beli-hp-bekas-ternyata-masih-dalam-proses-cicilan): Bisnis.com, 11 Jul 2023
* [Duh, GPU Bekas Mining Kok Dijual seperti Baru](https://inet.detik.com/consumer/d-6836485/duh-gpu-bekas-mining-kok-dijual-seperti-baru): detikInet, 2023
