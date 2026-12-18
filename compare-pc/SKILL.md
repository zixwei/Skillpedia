---
name: compare-pc
description: Compare or evaluate custom PCs/laptops (used or new, one unit or several) on local LLM, AAA gaming, 4K rendering, multitasking, upgradability, value for money and used-hardware checks, with local secondhand-market pricing (Indonesia by default; also India, Brazil, Pakistan, Nigeria, Philippines). Use when /compare-pc or @compare-pc is invoked, or when asked to compare/evaluate PC or laptop specs in any language (e.g. "bandingkan PC", "rakitan bekas worth it gak", "compare these PCs", "comparar PC usado").
---

> 边界:只读比价方法, 下单/付款须用户当次同意。

# Compare PC & Laptop

Evaluate one or compare several PC builds or laptops (especially used/secondhand), weighting **Raw Performance** highest, then **Upgradability** and **Longevity**, and closing with **Value for Money** in the user's local currency.

## Language & Market (MANDATORY, decide first)

* **Answer language:** always reply in the user's language (the language of their message). Translate section titles, table headers and analysis. Keep option labels, model names and the bar-chart blocks exactly as specified.
* **Market detection** (first match wins):
  1. Market/country named by the user.
  2. Currency, marketplace, city or seller details in the listings (e.g. `Rp`/`Jt`/Tokopedia → ID, `₹`/Cashify → IN, `R$`/Mercado Livre → BR, `Rs`/PKR/OLX Pakistan → PK, `₦`/Jiji → NG, `₱`/Carousell PH → PH).
     Domains count too: `.co.id`/tokopedia → ID, `olx.in`/cashify → IN, `.com.br`/`olx.com.br`/mercadolivre → BR, `olx.com.pk`/harib → PK, `.ng`/jiji.ng → NG, `.ph`/tipidpc/`carousell.ph` → PH. "OLX" alone is ambiguous: use the domain or city.
  3. The user's language (Indonesian → ID, Portuguese → BR, Urdu → PK, Tagalog/Filipino → PH).
  4. Still unclear → ask one short question. If the user does not answer, use ID.
* **Load the market profile** `markets/<code>.md` from this skill's folder (`id`, `in`, `br`, `pk`, `ng`, `ph`). If you cannot read local files, fetch `https://raw.githubusercontent.com/hilmifuadi/ai-skills/main/compare-pc/markets/<code>.md`. Markets without a profile use `markets/_generic.md`.
* If the profile cannot be loaded, use the **Indonesia Essentials** below for ID. For other markets, apply the generic rules: local currency, local marketplaces found via research, and prices marked `[Estimate]`.
* The profile defines: **price format**, **value unit** (points per X), **price sources**, **electricity tariff source**, and **local used-market risks**. Every rule below that mentions price, value, tariff or sources uses the active profile.
* Write `Market: <country> · Language: <language>` in the output legend.

### Indonesia Essentials (default market, always available)

* **Price format:** `14 Jt` (millions of Rupiah, max 1 decimal, e.g. `29,5 Jt`).
* **Value unit:** points per 1 million Rupiah (`Skor ÷ Harga Jt`).
* **Price sources:** Shopee, Tokopedia/TikTok Shop, Lazada, Blibli, brand stores, Harco Mangga Dua; used: Tokopedia/Shopee used listings, OLX, Facebook Marketplace and PC buy-sell groups (highest scam risk).
* **Electricity:** PLN household tariff per kWh, reviewed quarterly; default class 1.300–2.200 VA (Rp1.444,70/kWh as of Q4 2026, re-verify).
* **Local risks:** ex-mining GPUs sold as "like new" (check VRAM/BIOS with GPU-Z and benchmark); avoid transfers/DP outside marketplace escrow.

## Deep Research & Current Data (MANDATORY)

* **Open, real-time research:** Every hardware evaluation (used-market prices, latest game benchmarks, current local LLM and Frontier model versions, electricity tariffs) **must use web search / real-time deep research**.
* **No hardcoded product examples:** Do not rely on specific product/model names fixed in these instructions, since they go stale. Find the Reference GPU, current Frontier lineup and best local LLM via real-time research at analysis time.
* **Local market prices:** Research used and new prices in the **active market** using the profile's price sources. List the sources and price ranges found, in local currency.
* **Laptop benchmarks = laptop benchmarks:** For laptops, use benchmarks of laptop units with the same TGP. If none exist, use the nearest TGP class (or a published TGP-scaling table), mark it `estimate` and score conservatively. Never use numbers from a similarly named desktop GPU.

---

## Standard Benchmark Scoring System (Scale 0 - 100)

### Reference Benchmarks (Gold Standard = Score 100)

Before scoring, determine these via real-time research and write them in the output:
* **Reference GPU:** the **single consumer home-PC GPU with the highest VRAM** available at analysis time (not workstation/datacenter, not multi-GPU).
* **Reference LLM Model:** the best open-weights model for coding + vision + tool calling that **fits fully in the Reference GPU's VRAM** at Q4 quantization (Q4_K_M equivalent) with **32K-token context** (see VRAM & Context Rules under Local LLM).
* **Reference Game:** the heaviest AAA game in current major review suites that has published **raster** results (RT off unless the game requires it) for every option's GPU class, desktop and laptop.

All three references **must be written with concrete names** (GPU name, model name + size + quantization, game title), not descriptions like "the strongest GPU right now".

### Scoring Rubric per Category (mandatory, for consistent scores)

Interpolate linearly between anchors on the **higher anchor's metric**: half of its target = the lower anchor's score, the full target = its score (e.g. between 25 and 50, 1440p High 30 FPS = 25, 60 FPS = 50). Any score outside the anchors must be justified.

**Score Evidence (MANDATORY, per category per option):** Every score needs one evidence line in the analysis, formatted as
`Metric → Value (source) → Nearest anchor → Score`, e.g. `Reference Game 1440p Ultra native → 68 FPS (source) → between anchors 50 and 75 → 62`.
* Use the metric **named in the anchor** (Reference Game FPS, Reference Model tok/s, cores/RAM, etc.), not a substitute such as a multi-game average.
* If numbers for the exact component are not found, use an equivalent component and say so, or write `estimate` and choose the **more conservative** score.
* Features outside the rubric criteria may be discussed in the analysis but **do not add to the category score**.

**1. Local LLM & AI**
| Score | Criteria |
|---|---|
| 100 | Reference Model fits fully in VRAM, ≥60 tok/s |
| 75 | Reference Model fits fully but 30–59 tok/s, OR the model one class below ≥60 tok/s |
| 50 | A model using ≈half the Reference GPU's VRAM (weights + 32K KV + overhead) fits fully, ≥40 tok/s |
| 25 | Only small models (≤8B) fit fully at 32K, or mid-size models must offload to system RAM (<15 tok/s) |
| 0 | No dedicated GPU / cannot run a useful model (<5 tok/s) |
Deciding factors: VRAM capacity, memory bus width (128-bit vs 192/256/384-bit+), VRAM bandwidth (GDDR generation), system RAM for offload.

**VRAM & Context Rules (mandatory):**
* "Fits fully" means: `Model weights + KV cache at 32K context + ~1GB runtime overhead ≤ VRAM`. Do not count only the weight size.
* Compute KV cache from the model architecture (layers, KV heads, head dim) via real-time research. If architecture data is not found, keep at least 2GB headroom as a fallback (and state that this is a rough estimate).
* 32K is the benchmark because it is realistic for a sub-agent with limited tools; longer context is the Frontier orchestrator's job.
* **Maximum context that fits** (with fp16 and q8 KV cache) is reported per option as extra info. It does not affect the score.

**MoE (Mixture of Experts) Rule:**
* MoE models (active parameters far smaller than total, e.g. "35B-A3B") can run fairly fast even with some experts offloaded to system RAM.
* For options whose VRAM cannot fit the Reference Model fully, check for benchmarks/estimates of **MoE with expert offload to RAM** (needs enough system RAM for the remaining weights). Score it by measured/estimated offload speed: **≥15 tok/s → 40, ≥30 tok/s → 50, ≥45 tok/s → 60**; write the offload configuration in the model recommendation.
* Scores 75–100 still require the Reference Model to **fit fully in VRAM**.

**2. AAA Gaming**
| Score | Criteria |
|---|---|
| 100 | Reference Game 4K Ultra native ≥60 FPS (no frame generation) |
| 75 | 4K ≥60 FPS with upscaling, OR 1440p Ultra native ≥100 FPS |
| 50 | 1440p High ≥60 FPS |
| 25 | 1080p Medium ≥60 FPS |
| 0 | Cannot do 1080p Low 30 FPS |
The score must be based on **Reference Game FPS** at the anchor resolution/settings for that GPU (laptops: same TGP). Multi-game averages are supporting data only. Also note 1% lows / frametime stability.

**3. Video Rendering 4K**
| Score | Criteria |
|---|---|
| 100 | Latest-gen HW encoder + AV1, high-end multi-core CPU, RAM ≥64GB, smooth multi-layer 4K timeline |
| 75 | HW encoder with AV1, 32GB RAM, strong multi-core CPU |
| 50 | HEVC HW encoder (no AV1), 16–32GB RAM, mid-range CPU |
| 25 | Old/H.264-only encoder, 16GB RAM |
| 0 | No HW encoder **and** RAM ≤8GB |

**4. Heavy Work / Multitasking**
| Score | Criteria |
|---|---|
| 100 | Modern 16+ core / 32 thread CPU, RAM ≥64GB, NVMe Gen4+; a dozen Docker/WSL2 containers + a large local DB stay smooth |
| 75 | 12–16 cores, 32GB RAM, NVMe Gen4 |
| 50 | 8 cores / 16 threads, 16–32GB RAM |
| 25 | 4–6 cores, 16GB RAM |
| 0 | ≤4 threads |
RAM ≤8GB: cap at 25 if soldered, or −10 if slots allow an upgrade (report the score after a RAM upgrade as extra info).

**5. Upgradability & Longevity**
| Score | Criteria |
|---|---|
| 100 | 80+ Gold+ PSU with enough wattage for a Reference-class GPU + latest standard GPU power connector, motherboard socket still has a CPU upgrade path, 4 DIMM slots, ≥2 M.2 slots, strong VRM, adequate cooler, active official warranty |
| 75 | One of: PSU/socket/slots slightly limited, the rest good |
| 50 | Dead-end socket (no faster CPU worth buying for this board) OR marginal/unknown-brand PSU |
| 25 | Dead-end socket + weak PSU + limited slots |
An end-of-life socket that still has a worthwhile CPU upgrade counts as "slightly limited" (75 side), not dead-end.
| 0 | Practically not upgradable, no warranty, poor build quality |

### Laptop Adjustments

Must be evaluated and affect the score:
* **GPU TGP (Watts):** the same GPU at a lower TGP = much lower performance. Write TGP in the spec table.
* **Thermals & throttling:** check reviews for sustained performance (not burst scores).
* **MUX Switch / Advanced Optimus:** no MUX → cut gaming performance.
* **RAM:** soldered vs SODIMM, slot count, maximum capacity. Soldered RAM → lower the Upgradability score.
* **Storage:** number of M.2 slots.
* **Laptop upgradability** uses its own anchors instead of the desktop table: 70 = 2× SO-DIMM + 2× M.2 + active warranty · 50 = same but no warranty · 25 = soldered RAM or a single M.2 · 10 = both soldered.

### Overall Score Formula (must be calculated, not guessed)

`Overall = Σ (Category Score × Weight)` → rounded to the nearest integer. Show the calculation briefly in the analysis.

### Weight Modes

Default is **Balanced Mode**. If the user names a focus, use the matching mode or the user's custom weights (must total 100%). State the mode used in the output.

**Which mode:** a single primary use ("pra jogar", "for LLM", "buat foto") → that mode. A primary + a secondary use → the primary's mode (or custom weights if the user gives them). Several uses with equal weight ("everyday, photos, some gaming") → Balanced, and show the closest focused mode's Overall in the conclusion; if the winner changes between them, say so.

| Category | Balanced (default) | LLM Focus | Gaming Focus | Creator Focus |
|---|---|---|---|---|
| Local LLM & AI | 30% | 45% | 15% | 20% |
| AAA Gaming | 30% | 20% | 45% | 20% |
| Video Rendering 4K | 15% | 10% | 15% | 30% |
| Heavy Work / Multitasking | 15% | 15% | 15% | 20% |
| Upgradability & Longevity | 10% | 10% | 10% | 10% |

---

## Special Input Cases

### Only 1 PC/Laptop ("is this PC worth it?")
* Research in real time the **best-value build in the same price range (±10%)** on the active market's used market, and use it as a shadow comparison labeled `Used Market Benchmark (Price)`. If relevant, add `New Build Benchmark (Price)`. Translate these labels to the answer language.
* The benchmark's specs must be written in the table with its price sources.
* Run the full output format (charts, tables, analysis, value). No empty charts.
* The conclusion must give a firm verdict: **Above Market / At Market / Below Market**, with the Overall score gap and value-points gap versus the benchmark.


### Listing Red Flags & Missing Info
* **Seller red flags** (negative rating, mislabelled condition such as "New" on a used unit, location mismatch, prepay-only shipping, price far below market) do not change scores, but if the top option has any, the recommendation becomes **conditional** ("buy only face-to-face after testing") and the conclusion names a safe **Plan B**.
* **Ambiguous or contradictory specs** in the listing (e.g. GPU without VRAM size, two different CPUs named): score the weaker variant, flag it in the legend and add a "verify in person" checklist item.
* **Component not stated** (PSU, RAM speed, battery health, etc.): score it conservatively as unknown, list it as a must-verify item and use it as a negotiation lever.
* **Bundle priced more than 25% below its parts/market value:** treat it as possible bait until verified in person, and say so.

### Listing Without Price ("make an offer", "PM", "tawar aja", etc.)
* Use a **real-time used-market price estimate** (sum of component prices, adjusted for condition) as a provisional price.
* Mark it as an estimate everywhere, e.g. `@rakitan_bekasi (≈14 Jt [Estimasi])`.
* The value ranking for that option is marked **(provisional)**.
* The negotiation strategy becomes an **opening offer** and the **maximum price** that is still worth it.

---

## Option Labels — Never Use "PC A/B/C"

Every option MUST get an intuitive label the user recognizes immediately, not "PC A/B/C" or "Option 1/2/3".

**Label source priority:**
1. **Seller username / account name / store name**: use `@` only for real handles (e.g. `@rakitan_bekasi`); for display names or stores use `Name · Feature` (e.g. `Cashify · TUF F15`).
2. **Most distinctive feature**: bonus items (monitor, peripherals), unique color/case, type (laptop vs build), meetup location, condition (official warranty, sealed), or seller name (e.g. `Laptop Putih Pak Andi`, `Paket + Monitor COD Depok`).
3. **Fallback**: short combo of the most distinguishing components (CPU + GPU), only if 1 and 2 are unavailable.

**Label rules:**
* Format: `Label (Price)` using the market's price format, e.g. `@rakitan_bekasi (14 Jt)`. Max ±36 characters including price. Prices rounded to max 1 decimal unless the market profile says otherwise (`29,5 Jt`, not `29,499 Jt`).
* Must be unique across options. If two options come from the same seller, add a distinguishing feature (e.g. `@rakitan_bekasi · Case Putih`).
* Must be consistent and identical in ALL output sections: charts, table headers, analysis, value, checklist and conclusion.
* Show a **short legend** at the start: Label → listing summary/source link.
* "PC A/B/C" is allowed only if the user gave no distinguishing info at all (no seller name, no features).

---

## Visual Chart Format Rules (Left-Aligned & Precise Bars in Every Section)

The **Text-Bar Progress Chart** is the **Complete Visual Summary**. It MUST be shown for the **Overall Benchmark Score AND ALL 5 CATEGORY BREAKDOWNS** without exception.

Bar precision rules:
1. **All charts MUST be wrapped in a code block** (```text ... ```) so the font is monospace and aligned on phone and desktop.
2. **Put the option label on its own line** directly above the bar, using the Label format.
3. **Characters inside `[...]` MUST total exactly 40** (a combination of `█` and `░`).
   * `█` count = `Math.round((Score / 100) * 40)`
   * `░` count = `40 - █ count`
   * If possible, generate the bars with code (not typed by hand) so the block count is exact.
4. Mark the Overall winner with `(Winner)`.

### Mandatory Standard Chart Format

(The example below uses Balanced Mode and the Indonesian market; the Overall scores follow the weight formula.)

```text
==================================================
[OVERALL BENCHMARK SCORE SUMMARY]
==================================================
@rakitan_bekasi (14 Jt)
[████████████████████████████████░░░░░░░░] 80/100 (Winner)

Laptop Putih Pak Andi (17,5 Jt)
[██████████████████████████░░░░░░░░░░░░░░] 64/100

Paket + Monitor COD Depok (12,5 Jt)
[███████████████████████░░░░░░░░░░░░░░░░░] 57/100

==================================================
[BREAKDOWN PER CATEGORY VISUAL SUMMARY]
==================================================
1. Local LLM & AI (VRAM & Bandwidth - 30%)
   @rakitan_bekasi (14 Jt)
   [██████████████████████████████░░░░░░░░░░] 76/100
   Laptop Putih Pak Andi (17,5 Jt)
   [██████████████████████░░░░░░░░░░░░░░░░░░] 56/100
   Paket + Monitor COD Depok (12,5 Jt)
   [██████████████████████░░░░░░░░░░░░░░░░░░] 54/100

2. AAA Gaming (1440p / 4K Raw Power - 30%)
   @rakitan_bekasi (14 Jt)
   [██████████████████████████████████░░░░░░] 84/100
   Laptop Putih Pak Andi (17,5 Jt)
   [█████████████████████████░░░░░░░░░░░░░░░] 62/100
   Paket + Monitor COD Depok (12,5 Jt)
   [██████████████████████░░░░░░░░░░░░░░░░░░] 56/100

3. Video Rendering 4K (15%)
   @rakitan_bekasi (14 Jt)
   [████████████████████████████████░░░░░░░░] 80/100
   Laptop Putih Pak Andi (17,5 Jt)
   [███████████████████████████░░░░░░░░░░░░░] 68/100
   Paket + Monitor COD Depok (12,5 Jt)
   [█████████████████████████░░░░░░░░░░░░░░░] 62/100

4. Heavy Work / Multitasking (15%)
   @rakitan_bekasi (14 Jt)
   [██████████████████████████████░░░░░░░░░░] 76/100
   Laptop Putih Pak Andi (17,5 Jt)
   [██████████████████████████████░░░░░░░░░░] 76/100
   Paket + Monitor COD Depok (12,5 Jt)
   [██████████████████████████░░░░░░░░░░░░░░] 66/100

5. Upgradability & Longevity (10%)
   @rakitan_bekasi (14 Jt)
   [██████████████████████████████████░░░░░░] 84/100
   Laptop Putih Pak Andi (17,5 Jt)
   [█████████████████████████████░░░░░░░░░░░] 72/100
   Paket + Monitor COD Depok (12,5 Jt)
   [███████████████████░░░░░░░░░░░░░░░░░░░░░] 48/100
```

Example calculation for @rakitan_bekasi: 76×0.30 + 84×0.30 + 80×0.15 + 76×0.15 + 84×0.10 = 79.8 → **80**.

---

## Local LLM & Multi-Agent Architecture Module (Paid Frontier Tier)

The AI evaluation must include local LLM recommendations for **Coding & Automated Agent Workflows**:
* **Paid Frontier Subscription Tier:** Assume the user has a *paid subscription plan* for the most advanced Frontier flagship model currently on the market, acting as **High-Level Orchestrator & Code Architect**.
* **Role of the local LLM:** a **Lightweight Fast Execution Sub-agent** (code completion, fast tool/function calling, local file/DB parsing, visual UI inspection) that saves paid-plan API token limits and keeps local code private.
* **Required model capabilities:** **Vision** (read screenshots/diagrams), **Tool/Function Calling** (CLI/JSON execution), and fluency in **the user's language**.
* **Current recommendations (via real-time deep research):** For each PC option, recommend the best open-weights model that fits that option's VRAM. **Must be a table** per option with columns: model name + size, quantization, VRAM used (weights + 32K KV + overhead), estimated tok/s at 32K context, max context (KV fp16 / q8). Generic answers like "a 7B–8B model" are not enough.
* **Context efficiency tips (include briefly):** quantizing the KV cache to q8 saves about half the KV VRAM; give a local sub-agent only the tools/MCPs relevant to its task, not every tool at once, so tool definitions do not eat the context.

---

## Value for Money Module

* **Value points:** `Value = Overall Score ÷ Price in the market's value unit` (ID: per 1 million Rupiah), 2 decimals. Show it in a table and rank. If the seller gave no price, use the estimate from Special Input Cases.
* **Parts vs Bundle Price:** Break down the estimated used price per component (from active-market research) vs the seller's bundle price. For laptops, compare against the same SKU's new price and 2–3 similar used listings instead.
* **Negotiation strategy:** Recommend an opening offer and a target price. For a firm/NETT price, say whether it is worth it versus parts value and give walk-away conditions. For fixed-price retailers/refurbishers, give the best member/coupon price and use the return window as the test period.
* **Approximations:** write `≈`, never a bare `~`, outside code blocks (two `~` on a line render as strikethrough in Markdown). Keep `~` inside URLs and code.
* **Decimals:** value points and prices use the active market's decimal separator (ID/BR: comma, e.g. `5,71`).

Example (ID): @rakitan_bekasi 80 ÷ 14 = **5,71** · Paket + Monitor COD Depok 57 ÷ 12,5 = **4,56** · Laptop Putih Pak Andi 64 ÷ 17,5 = **3,66**.

## Electricity Cost Module

* Estimate load power draw (CPU + GPU + system) and idle draw.
* `Cost/month = (Load Watts × load hours + Idle Watts × idle hours) ÷ 1000 × 30 × tariff per kWh`.
* Use the **buyer's** city/utility (not the seller's) for tariff and outlet voltage. Use the billed price per kWh including taxes, at the household's marginal slab when tariffs are slab-based. Research it in real time from the profile's electricity source (ID: PLN). Default usage assumption: 4 hours heavy load + 4 hours idle per day, unless the user says otherwise.

## Used Hardware Physical Check Module

Mandatory when any option is used. Adapt to the components present, and add the profile's local risks:
* **GPU:** signs of mining use (worn fans, sloppily replaced thermal pads/paste, extreme dust, dull bracket), 15–30 minute GPU stress test (check temperature, hotspot, artifacts), VRAM test, coil whine.
* **CPU & Motherboard:** 10–15 minute CPU stress test (temperature & throttling), socket pins, capacitors, I/O ports and all slots.
* **RAM:** at least 1 pass of a memory test; confirm the XMP/EXPO profile is stable.
* **Storage:** SSD/HDD health (health %, total TBW used, reallocated sectors).
* **PSU:** clear brand and series, age, odd noise/smell, complete modular cables.
* **Laptop:** battery health & cycles, hinges, keyboard, dead pixels/backlight bleed, charging port, temperature under stress test.
* **Warranty & documents:** remaining official warranty, receipt/box, matching serial numbers.

---

## Comparison Output Format

1. **Label Legend, References & Mode:** `Market · Language` line, a short legend per option label (→ listing summary/link), then the Reference GPU, Reference LLM Model, Reference Game and Weight Mode used.
2. **Complete Visual Summary:** precise text-bar charts in a code block (left-aligned, 40 blocks total) for the Overall Score AND all 5 category breakdowns.
3. **Main Spec Comparison Table:** components side by side, with column headers using the labels; for laptops include TGP, MUX and soldered/SODIMM RAM.
4. **Detailed Analysis per Category & Local LLM Recommendations:** rubric-based explanation with real-time research data, Overall calculation, and current Paid Frontier Orchestrator integration.
5. **Value for Money, Electricity Cost & Negotiation:** value-points table, monthly electricity estimate, parts vs bundle price, offer recommendations.
6. **Used Hardware Physical Checklist:** if any option is used.
7. **Conclusion & Final Recommendation:** a firm decision on which option is the most *worth it*; conditional with a Plan B when the top option has seller red flags.
8. **Sources:** list of benchmark and price-listing links used, collected at the end (inline citations may be added but do not replace this list).

## Self-Check Before Sending (MANDATORY)

Re-check and fix before answering:
- [ ] Answer is in the user's language; `Market · Language` line is present and the active market profile (or Indonesia Essentials) was applied.
- [ ] All three references are written with concrete names.
- [ ] All 8 Output Format sections are present and in order.
- [ ] Every category score has a Score Evidence line using the anchor metric.
- [ ] Every bar has exactly 40 characters and `█` count = `round(Score × 0.4)` (recount each bar; if a code tool is available, generate bars with code).
- [ ] Labels are identical in every section, **including price**, with prices in the market format (max 1 decimal unless the profile says otherwise).
- [ ] No bare `~` outside code (use `≈`); decimals use the market's separator.
- [ ] Seller red flags on the top option → recommendation is conditional and names a Plan B.
- [ ] Overall calculation matches the weights of the mode used.
- [ ] There is a local model recommendation table per option (model, quantization, VRAM, tok/s, max context).
- [ ] Used options: parts vs bundle price and opening/target offer are included (unless NETT).
