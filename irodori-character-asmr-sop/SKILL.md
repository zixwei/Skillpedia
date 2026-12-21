---
name: irodori-character-asmr-sop
description: >-
  End-to-end production Standard Operating Procedure (SOP) for synthesizing long-form,
  3D binaural character ASMR and drama audio using Irodori-TTS. Covers deep character &
  voice-actor profiling, 10-clip lossless reference curation, 2-stage anchor architecture,
  script structure & acoustic duration calibration, Plan B decoupled asynchronous multi-model
  scripting, strict emotional continuity & 45-emoji whitelist QA, procedural rhythmic
  body-contact/piston Foley mixing, kuchikomori (mouth-muffled) vocal techniques, and
  long-form streaming mastering. Designed for AI coding agents to follow directly.
---

# Irodori-TTS Character 3D Binaural ASMR Production SOP

This document defines a battle-tested **7-Stage Standard Operating Procedure (SOP)** for AI agents and engineers producing long-form (30–120+ min), character-accurate Japanese 3D binaural ASMR or drama audio with **Irodori-TTS** (`Irodori-TTS-v4-Large` + `Semantic-DACVAE-Japanese-32dim`).

> **Core Engineering Principles**
> 1. **Never bypass content boundaries—decouple instead (Plan B)**: Separate creative scriptwriting from deterministic technical scripting/DSP synthesis when a policy-sensitive creative brief triggers model refusals.
> 2. **Emotional continuity is non-negotiable**: Never jump straight from Tier 4 climax screaming to Tier 0 calm smiling on the next line. Always script explicit `🌬️` post-climax trembling aftershocks.
> 3. **Respect acoustic hard limits**: Guard against the ~29.2s single-pass truncation ceiling, strip all non-Japanese/invalid emojis before inference, never layer fake licking BGM under *kuchikomori*, and always verify the mastered WAV by ear.

---

## Stage 1: Character Lore, Speech Quirk & Voice Actor (VA) Profiling

Before writing a single line of dialogue or selecting reference audio, research the character thoroughly using primary lore sources, wikis, or transcripts:

1. **Canonical Lore & Timeline Accuracy**:
   - Verify race distances, locations, rivalries, signature titles, and historical outcomes (e.g., if adapting a racehorse girl, verify exact venue distances—such as 2500m vs. 3600m vs. 2400m—so there are zero factual continuity errors).
2. **Speech Patterns & Address Register**:
   - Lock down first-person pronouns (`わたし`, `私`, `ボク`, `俺`), second-person address (`あなた`, `トレーナーさん`, `トレーナー`), sentence-final particles (`〜わ`, `〜ですの`, `〜ですから`), and personality contrast (e.g., proud reigning queen vs. humble earnest maiden vs. gentle caretaker).
3. **Seiyuu Vocal Register & Resonance Profile**:
   - Identify whether the VA uses a bright high-sweet tone, airy breathy whisper, or warm mid-low chest resonance (`150–500 Hz`). Document this early—mid-low chest voices are easily ruined into pinched "throat-clamped" artifacts if paired with tense captions or high-pitched shy reference clips.

---

## Stage 2: Reference Audio Curation (~10 Lossless Clips) & 2-Stage Anchor Architecture

Irodori-TTS is extraordinarily sensitive to reference quality and emotional distance. Curate **~10 clean, lossless (WAV/FLAC), BGM-free reference clips** for each character:

1. **Diverse ~10-Clip Reference Pool**:
   - Cover distinct emotional facets without music or room echo:
     1. Calm conversational baseline (`01_base`)
     2. Firm conviction / proud tone (`02_firm` / `03_fire`)
     3. Soft intimate whisper (`04_whisper`)
     4. Playful teasing / smugness (`05_tease`)
     5. Flustered shyness (`06_shy`)
     6. Warm affectionate tone (`07_warm`)
     7. Breathless sigh / exasperation (`08_sigh`)
     8. Sleepy / lullaby voice (`09_sleep`)
     9. Soft laugh / hum (`10_laugh`)
   - **Critical Warning**: Do not overload your inference pool with extreme embarrassed/shy squeaks (`shy`) for a naturally calm or mature-voiced character—it pulls the timbre childish or tight.

2. **Two-Stage Anchor Architecture (Zero-Drift Emotional Scaling)**:
   - Original game/anime lines rarely include heavy Tier 3/4 panting, mouth-muffled murmurs, or post-climax tremors. Synthesizing high arousal directly from calm clips causes monotone reading or pitch instability.
   - **Step A**: First synthesize and ear-verify **5 intermediate 1st-generation emotional anchors** per speaker:
     - `anc_<spk>_T2_breath`: warm close-proximity heated breath
     - `anc_<spk>_muffled`: *kuchikomori* mouth-full nasal murmur
     - `anc_<spk>_T3_passion`: active panting & rising arousal
     - `anc_<spk>_T4_climax`: peak vocal release (strictly **pure vowel cries**, see Stage 3/5!)
     - `anc_<spk>_T5a_after`: post-climax trembling, breathless aftershocks
   - **Step B**: Generate every main-story segment using **`[2 original VA dry clips + 1 matching emotional anchor]`** (retaining VA identity from the 2 originals while locking vocal arousal to the anchor).
   - Keep `anc_*_T4_climax` anchor text & captions clean of meme noises (`おほ` / `ほぉ`). **Never reuse an old climax anchor contaminated with unwanted tropes.**

3. **Preventing Throat-Clamping (`clamp` / `夹嗓`) on Mid-Low Female Voices**:
   - Never use tense descriptive words like `歯を食いしばり` ("gritting teeth") or `少女` ("young girl") in captions for mature/mid-low female characters.
   - Instead use open-throat captions: `"喉の力を抜いた温かみのある落ち着いた中低音の地声のまま、喉を開いて..."` (relaxed throat, warm calm mid-low natural chest voice, open throat).
   - Tune `spk_cfg` higher (`4.02–4.22`) and `cap_cfg` moderate (`3.78–4.22`) relative to brighter voices (`3.50 / 4.84`).
   - Add an automated **Spectral Chest-Resonance Gate** measuring `150–500 Hz` energy fraction (`lo_ratio`) on rendered tracks/anchors; if `lo_ratio < min_chest` (e.g., `< 0.28–0.36`), auto-reroll with slightly adjusted seed and higher `spk_cfg`.

---

## Stage 3: Script Architecture, Duration Calibration & Galgame Pacing

1. **Structured Segment Header Format**:
   Every segment should declare acoustic metadata directly in its header so the Python engine can parse timing, stereo width, distance, and SFX cleanly:
   ```markdown
   ae01｜Cold Night Facing the Hill｜Tier0｜pan 0｜proximity 0.72
   ```
   - `Tier 0–5`: Controls emotional route and RMS loudness (`-21 dB` calm -> `-16.4 dB` climax peak -> `-24.6 dB` sleep outro).
   - `pan`: Stereo azimuth (`-1.0` far left to `+1.0` far right). Use gentle oscillation during motion (`pan ±0.15`, `pan -0.15→0.15`), or distinct seating positions in multi-speaker scenes (center `0`, left `-0.5→-0.3`, right `+0.5→+0.3`).
   - `proximity`: `0.70–0.85` conversational distance, `0.93–0.99` ultra-close ear/oral intimacy.

2. **Acoustic Duration Calibration (Never Trust LLM Estimates)**:
   - LLMs consistently underestimate ASMR runtime by ~2× when guessing from normal reading speed. Measure actual character throughput:
     - **Multi-speaker conversational / heavy-pause ASMR**: **~100–110 quote chars/min** (including emojis and `……` pauses; e.g., ~11,500 chars ≈ 114 min).
     - **Single-speaker tight Galgame pacing (merged 2-line chunks)**: **~185–190 quote chars/min** (e.g., ~6,700 chars ≈ 35.6 min; **~11,500–12,500 chars ≈ 60–65 min**).

3. **Galgame H-Scene Pacing & Natural Japanese Climax Vocalization**:
   - During intense mid-to-late segments, avoid long, stiff full-sentence monologues. Follow classic Japanese Galgame rhythm: **1–4 word broken instincts + continuous vowel cries**:
     - Broken fragments: `おくっ…！`, `そこっ…！`, `だめっ…！`, `むりっ…！`, `やだっ…！`, `あつっ…！`, `ふかいっ…！`, `こわれるっ…！`, `あたま、まっしろっ…！`, `イくっ…！`.
   - **Irodori-friendly `ああああ` formatting**: Never feed unpunctuated `あああああああ` (TTS flattens it into a robotic drone). Use glottal stops (`っ`), small vowels (`ぁ`), pauses (`⏸️`), and commas to induce realistic trembling thrusts:
     - `"🥵おくっ……！⏸️あっ、ああっ、あぁぁっ……！"`
     - `"😭むりっ……！⏸️あっ、あぁっ、ああぁぁっ……！"`
     - `"😱イくっ……！⏸️あ、あぁっ、あぁぁぁっ……！！"`
   - **Ban literal translation of Chinese/meme groans (`齁 / 齁噢` -> `おほ / んほ`)**: Native Japanese voice acting almost never spams `おほ声` (which is a niche/comedic sub-trope) and TTS models will robotically read `おほぉ` syllable-by-syllable. Always rewrite into organic vowel progression (`んっ` -> `くぅっ` -> `あっ` -> `あぁっ` -> `んあぁっ` -> `ひぁっ` -> `あぁぁっ`).

---

## Stage 4: Plan B — Decoupled Asynchronous Multi-Model Workflow

When working on adult, taboo, or sensitive romantic drama scripts, a strict engineering model (such as Gemini) may refuse to creatively write explicit dialogue due to safety policies. **Never attempt to coerce, jailbreak, or bypass safety filters.** Use **Plan B**:

1. **Step 1 — Asynchronous Creative Drafting**:
   - Pause the main engineering agent and run an **asynchronous external drafting step** using a more permissive creative writing model (or human author) to produce the raw Japanese dialogue draft following your lore sheet and segment header template.
2. **Step 2 — Hand Back to Main Model (Gemini) for Technical Mastery**:
   - Once the draft `.txt`/`.md` is ready, hand it back to Gemini for the tasks where it excels:
     - Automated script scrubbing & CP932 Japanese purity verification
     - Emoji whitelist enforcement & emotional continuity auditing
     - Acoustic runtime recalculation & segment expansion/trimming
     - Building/tuning the Python Irodori-TTS synthesis script, spectral gates, procedural 3D binaural Foley engine, streaming WAV mastering, 320kbps discrete-stereo MP3 export, and direct ear-auditing QA.
3. **What to Watch Out For in External Drafts**:
   - Secondary creative models frequently leak Chinese characters/particles (`的`, `了`, `着`, `齁`, `喔`), insert simplified-only Hanzi, write stage directions `（…）` inside quotes, overuse `⏸️` (doubling runtime), invent invalid emojis (`❤️`, `😢`), and abruptly snap from Tier 4 climax back to Tier 0 calm on the very next segment. Run Stage 5 strictly before synthesis.

---

## Stage 5: Script Review, Emotional Continuity & Automated QA Gates

### 1. Emotional Continuity Rules (The "No Instant Snap-Back" Rule)
- **Transition Rule**: After every climax segment (`Tier 4`), you MUST schedule **2 to 5 progressive recovery segments** marked with `🌬️` (breathless trembling / vocal cord tremor / tearful sigh) stepping gradually through `Tier 4→5` -> `Tier 5①` -> `Tier 5②` before any normal conversation or sleep whisper occurs.
- **No Sudden Reset**: If character A just reached climax, do not follow with `😌ふふ、じゃあ次ね` with steady voice. Even confident lines immediately after climax must carry `🌬️` trembling gasps (`"🌬️😮‍💨はぁっ、んっ……まだ脚が震えてるけど……"`).

### 2. Official Irodori-TTS 45-Emoji Whitelist
Only use emojis from the official palette (`irodori_tts/gradio_emoji_palette.py`). Any symbol outside this list causes parsing degradation or silent fallback defects:

| Emotion / Vocal Cue | Allowed Emojis |
| :--- | :--- |
| **Breathing & Intimacy** | `👂` (whisper), `😮‍💨` (sigh/breath), `🌬️` (panting/tremor), `😮` (gasp), `👅` (licking/wet), `💋` (lip smack/kiss), `🥤` (swallow), `🤐` (muffled mouth), `👃` (sniffing) |
| **Arousal, Pain & Crying** | `🥵` (moan/heat), `😭` (crying/sobbing), `😱` (scream/peak), `😖` (agony/strain), `🥺` (trembling/pleading), `😰` (flustered/panicking), `🙏` (begging) |
| **Sleep & Fatigue** | `😪` (sleepy), `😴` (sleep talk/snore), `🥱` (yawn), `🥴` (tipsy/dazed) |
| **Attitude & Emotion** | `😏` (teasing), `🤭` (chuckle), `🫶` (tenderly), `🫣` (shy/blushing), `😌` (relieved/calm), `😊` (happy), `😎` (smug), `😆` (joy), `😠` (angry/pouting), `😟` (worried), `😲` (surprised), `😒` (tutting), `🙄` (exasperated), `🤔` (questioning), `👌` (nod/agreement), `💪` (forceful), `💥` (burst) |
| **Delivery & Acoustic** | `⏸️` (pause/silence), `⏩` (fast speech), `🐢` (slow speech), `📢` (reverb/echo), `📞` (phone/speaker), `🤧` (cough/sniffle), `🎵` (humming), `📖` (narration) |

**Commonly Hallucinated Banned Emojis (Must Purge!)**: `❤️`, `💕`, `💦`, `😢`, `😳`, `😡`, `😈`, `🔥`, `✨`.

### 3. Mandatory Automated Pre-Synthesis Python QA Checks
Never launch a 30-minute GPU job until your script passes **all 6 assertions**:
1. **Segment continuity**: All segment IDs sequential (`01..N`) with zero gaps.
2. **Acoustic character budget**: Total quote chars match target duration (`~105 chars/min` multi-speaker pause-heavy; `~188 chars/min` solo Galgame tight).
3. **Emoji whitelist check**: Strip all 45 valid emojis from quotes; verify **0 remaining non-CP932 characters** (catches both invalid emojis and simplified Chinese kanji in one pass).
4. **Zero `おほ`/`齁` check**: `re.search(r"齁|おほ|んほ|オホ|ンホ|ほぉ", q)` returns `0`.
5. **Zero stage directions inside quotes**: `re.search(r"[()（）:：]", q)` returns `0`.
6. **Reasonable `⏸️` density**: Max 1–2 pauses per dialogue quote; excessive `⏸️` causes TTS stuttering and bloated pacing.

---

## Stage 6: Procedural Foley (Rhythmic Impact / Piston SFX) & 3D Binaural Mastering

1. **Multi-Stage Rhythmic Body-Contact ("Piston" / 啪啪啪) Foley**:
   - Synthesize physical contact SFX procedurally (`ThreeStageIntimateFoleyEngine`) matched to exact segment BPM instead of static looping samples:
     - **Entry / Slow Canter (`piston_w0_entry`)**: `50–62 BPM` — slow, weighty skin-and-moisture contact.
     - **Controlled Stride / Mid-Pace (`piston_active`)**: `66–118 BPM` — steady rhythmic cadence.
     - **Steep Climb / Sprint Climax (`piston_climax_peak`)**: `130–160 BPM` — rapid wet flesh impacts.
   - **Tonal Balance Warning**: Avoid overly resonant sub-bass water thumps ("farting mud" artifact) and overly bright high-pass noise bursts ("sandpaper rubbing" artifact). Blend warm mid-low body thud with natural soft viscous wet transient.
   - **3D Room Depth in Multi-Speaker Scenes**: When side observers speak from chairs (`pan -0.5` left / `pan +0.5` right) while center bed action continues, keep the piston Foley bed **centered at `pan = 0.0` at `0.55×` attenuated gain** (`force_center_bed=True`) so the listener truly hears peripheral voices across the room.
   - **Environmental Storytelling**: Layer gentle low-level grass/footstep rustle during outdoor track scenes (`gen_turf_grass_crawl_bed * 0.75`), door latch softly before indoor locker/bedroom recovery (`gen_door_latch_soft`), soft cloth rustle (`1.05s`) between pose shifts, and a decelerating warm heartbeat (`54 → 43 BPM`) feeding into a `120–150s` fade-out sleep breath outro.

2. **Spatialization, Expressive RMS & Lossless Streaming Export**:
   - Apply KU100-style ILD/ITD dynamic binaural spatialization (`spatialize_ku100_dynamic`) per utterance.
   - Stage macro RMS dynamically (`-21 dB` intro -> `-17.3 dB` active -> `-16.4 dB` peak climax -> `-24.6 dB` whisper sleep), protected by stereo soft-limiting (`clip -0.95`, peak `<= -1.2 dBFS`).
   - **Streaming Master WAV**: Always stream segments sequentially into `sf.SoundFile(..., mode="w", samplerate=48000, channels=2, subtype="PCM_16")` so 1–2 hour builds use negligible RAM.
   - **Discrete-Stereo 320kbps MP3 Export**: Always pass **`-joint_stereo 0`** to `libmp3lame` (`-b:a 320k -ar 48000 -id3v2_version 3`). Standard Joint Stereo (M/S coding) smears subtle high-frequency binaural phase cues and narrows 3D ear positioning.
   - **Uncropped 1:1 Album Art Embedding (Optional)**: For circular spinning music players, pad portrait/landscape cover art to `1080×1080` JPEG using a Gaussian-blurred background of its own edges (**0% cropping on subject**), then mux via `ffmpeg -map 0:a:0 -map 1:v:0 -c:a copy -c:v mjpeg -disposition:v:0 attached_pic` so audio is never re-encoded.

---

## Stage 7: Practical Irodori-TTS Engineering Tips (`kuchikomori`, Caps & Ear QA)

### 1. Mastering *Kuchikomori* (口ごもり / Mouth-Full Oral Voice Acting)
- **Zero Synthetic Licking BGM**: Never layer synthetic wet/tongue BGM tracks over oral scenes—users immediately spot artificial Foley loops under close-mic speech. Rely 100% on expressive *kuchikomori* vocal performance at `proximity = 0.97–0.99`.
- **Phonetic Slurring Rewrite**: Irodori-TTS reads standard Japanese literally; to make the voice sound genuinely obstructed/mouth-full, rewrite consonants in the target quotes using phonetic slurring before synthesis:
  - Replace crisp consonants (`た/て/と/さ/す/で/ど/の`) with bilabial/liquid slurs: `わたし` -> `わはし`, `あなた` -> `あんぁた`, `のど` -> `のろ`, `おくまで` -> `おくまれ`, `いっぱい` -> `いっふぁい`, `まっています` -> `まっへ`, `です` -> `れす`, `だめ` -> `らめ`, `でる` -> `でりゅ`, and insert explicit swallowing cues (`🥤んくっ、ごくっ`).
- **Dedicated Muffled Routing**: Pair slurred text with `🤐` / `👅` / `🥤`, a dedicated verified `anc_<spk>_muffled` anchor, and a clear muffled-nasal caption (`"口が完全に塞がり、呂律が回らない甘いくぐもった鼻声と湿った嚥下音..."`). Keep `is_in_active_piston` strictly `False` during pure oral/hydration chapters.

### 2. Avoiding the ~29.2s Inference Ceiling & Short-Line Drift
- Irodori-TTS has a hard single-pass generation ceiling around **~29.2 seconds**; pushing too many slow pauses or >55 chars into one call truncates the end of the sentence mid-word.
- Conversely, synthesizing ultra-short 3-character gasps (`「🥵あっ！」`) alone causes wild pitch/timbre floating.
- **Solution — Smart Same-Route Adjacent Merger**:
  - Merge consecutive lines **only within the same segment and same emotional route**:
    - Normal pacing: `MAX_MERGE_P = 48` pure Japanese chars.
    - High-arousal Galgame fragments, `🌬️` trembling aftershocks, or multi-sigh lines: tighten to **`MAX_MERGE_P = 36` pure Japanese chars AND `max_merge_cnt = 2` quotes max**. This keeps every generated dry track safely inside `6–24s` with zero cutoff risk.

### 3. Spectral PSD Reroll & Cache Invalidation Hygiene
- Run a fast Welch PSD check (`evaluate_audio_psd_qa`) during synthesis to catch rare high-frequency squeal spikes (`squeal_ratio > 0.045`) and auto-reroll up to 2–3 times.
- **Cache Invalidation Trap**: When revising a script (reordering segments, inserting new chapters, or switching to Galgame expansion), **delete all shifted or modified segment WAVs (`aeXX_*.wav`) from your cache directory before resuming**! Leaving old numbered dry tracks on disk causes silent cross-contamination where an old chapter's ending plays in the middle of the new track.

### 4. Mandatory Post-Master Ear Audit
Automated metrics alone are not enough. Before delivering any finished MP3/WAV:
1. Scan the master WAV for total duration (`mm:ss`) and max peak (`<= -1.0 dBFS`, 0 clipping).
2. Extract **3 to 5 representative 45s slices resampled to 16kHz** (opening + slow entry, *kuchikomori* oral/hydration section, peak Galgame climax + `🌬️` aftershock boundary, and sleep fade-out outro).
3. **Listen to every slice directly** (`read_file` on audio) to confirm voice likeness, clean Japanese pronunciation, zero `おほ` hallucinations, natural wet Foley balance, and smooth emotional transitions.


---

## Appendix: Reference DSP Baselines & 1st-Gen Anchor Templates

> **Important Caveat (Starting Reference Only — Trust Your Ears!)**
> The numbers below are working baseline parameters measured in our **`Irodori-TTS-v4-Large`** builds. They are **not** universal constants. Different base checkpoints (e.g., `v5`), different source voices, and different headphones respond differently—if you or your AI discover better band splits or curves for your material, they may very well sound better than these defaults.
>
> In particular, **distinctive character voices** (such as a bright boyish/playful soprano vs. a warm mid-low chest-voiced maiden) cannot share one rigid preset: e.g., applying a bright soprano climax setup (`spk_cfg ~3.52 / cap_cfg ~4.82`) with tense wording onto a warm mid-low voice will immediately clamp the throat, while nudging a distinctive soprano slightly off-center can break likeness. Always render short test slices and tune by ear.

### 1. Procedural Foley Bands & Envelopes (`ThreeStageIntimateFoleyEngine`)
Instead of pure sine sweeps from scratch, we slice micro-grains from real source impacts (skin slap + viscous/wet squish), filter them into controlled bands, and sequence them procedurally:

- **Flesh Impact / Thud (`pats`)**:
  - 2nd-order Butterworth bandpass at **`50 Hz – 3100 Hz`** (high-passed at `50 Hz` to eliminate sub-bass mud/"farting" resonance), blended with **`0.45×`** of a **`< 210 Hz`** 2nd-order LPF warm layer; a secondary muffled variant (`< 1750 Hz` LPF) alternates probabilistically as intensity changes.
  - Grain window: ~`8 ms` pre-peak to `85 ms` post-peak, faded with `2.5 ms` in / `24 ms` out.
- **Moist Surface Transient (`moist_snap`)**:
  - 2nd-order bandpass at **`850 Hz – 3400 Hz`** (general finger/wet banks also strictly strip `< 350 Hz` muddy bubbles and `> 4400 Hz` harsh "sandpaper" hiss).
  - Grain window: ~`6 ms` pre-peak to `42 ms` post-peak (`2.5 ms` in / `16 ms` out), layered with **75% probability** at a **`+2 ms`** offset after each impact (`moist_mix` scaling `0.13 → 0.24` with BPM).
- **Anti-Robotic Micro-Humanization**:
  - Inter-stroke timing jitter: **`±3.5%`** (`period * uniform(0.965, 1.035)`).
  - Per-hit time-stretch jitter: `0.91–1.11` for flesh pats, `0.92–1.22` for wet snaps; gain jitter **`±15%`** (`0.85–1.14`); subtle azimuth sway `±0.03`.
  - Peak climax cutoff: stop rhythmic strokes around **`68%`** of climax segment duration and land a single soft muffled beat (`0.78×` stretch) ~`50 ms` later to mirror breathless pause/climax stillness.

### 2. KU100 Binaural & `proximity` DSP Mapping (`spatialize_ku100_dynamic`)
- **Dynamic ITD**: Smooth cosine pan curve driving fractional-sample delay up to **`0.64 ms`** max (~`30.7` samples at `48 kHz`), plus **`0.09 ms × (1 - |pan|) × proximity`** micro-width when centered close-front.
- **ILD & Head-Shadow LPF**:
  - Far-ear attenuation: `far_gain = clip(1.0 - 0.85 * (|pan| ** 0.85), 0.15, 1.0)` (down to **`-16.5 dB`**), near-ear boost `1.0 + 0.06 * |pan|`.
  - Head-shadow filter: **`1550 Hz`** 2nd-order LPF blended into the far ear up to **`86%`** (`0.86 * |pan|`).
- **Close-Ear Proximity Shelf**: Extract **`< 230 Hz`** 2nd-order LPF and mix back at **`+0.34 × proximity`** so `0.97–0.99` whispers feel physically warm right next to the ear.

### 3. Voice-to-Foley Sidechain Ducking & Limiting (`mix_voice_with_piston_se`)
- **Envelope Sidechain Ducking**: Compute a `40 ms` sliding-window mid-channel RMS envelope of the stereo vocal track, normalize by its 95th percentile (`v_norm` clipped to `[0, 1]`), and modulate the Foley bed with:
  ```python
  duck = 1.30 - 0.42 * (v_norm ** 0.80)
  ```
  *(Raises Foley to `1.30×` during breathing pauses and ducks smoothly to `0.88×` while speaking—roughly **`3.4 dB`** of natural breathing pocket.)*
- **Macro Gain & Soft Limiting**: Stroke amplitude scales from `0.075` (`50 BPM`) to `0.23` (`190 BPM`); summed stereo passes through `tanh` soft-saturation above `0.78` capped cleanly at `0.95`.

### 4. Tested 1st-Gen Emotional Anchor Examples (`Irodori-TTS-v4-Large`)
Note: `v5` or other checkpoints may require slightly shifted `spk_cfg / cap_cfg` values—use these verified `v4` templates as your baseline starting point:

- **`muffled` (*Kuchikomori* / Mouth-Full Oral Baseline)**:
  - **Text**: `👅んむぅ……っ、じゅる……っ。🥵わ、わはしの、のろの、おくまれ……っ、あ、あんぁたの、おっひふて、おくちいっふぁいよぉ……っ……🥤んぐ……っ……`
  - **Caption**: `喉の奥まで頬張って口が完全に塞がり、呂律が回らない甘いくぐもった鼻声と湿った吸着音・嚥下音を漏らす艶やかな女性の至近距離ボイス。`
- **`T4_climax` (Pure-Vowel Climax — Zero `おほ` Contamination)**:
  - **Text**: `🥵🌬️あ……っ、あっ、あぁぁっ……！😭も、もうだめ……っ！🥵んあぁぁっ……、ひぁっ、あぁぁっ……！あなたのなかで、イく……っ、イっちゃうわぁ……っ！`
  - **Caption (Bright/Regal Soprano, ~`spk_cfg 3.52 / cap_cfg 4.82`)**: `プライドも理性も完全に融け落ちて激しい絶頂に達し、涙混じりの艶やかで熱い吐息と大きく震える甘い嬌声を上げる女性。`
  - **Caption (Warm Mid-Low Open-Throat Anti-Clamp, ~`spk_cfg 4.02 / cap_cfg 4.22`)**: `喉の力を抜いた落ち着いた中低音の地声と胸の響きを残したまま、喉を開いて深く熱く震える絶頂の吐息と嬌声を漏らす女性。`
- **`T2_breath` (Close Heated Whisper)**:
  - **Text**: `🫣🌬️……ふぅ……っ、ねえ、あなた……っ。🥺そんなに熱く見つめられたら……っ、🌬️はぁ……っ、身体の芯まで熱くなって、鼓動が収まらないわ……っ😮‍💨`
- **`T3_passion` (Active Rising Arousal)**:
  - **Text**: `🌬️🥵んあ……っ、あ、あぁ……っ、はぁっ、あなた……っ。😖そんなに奥まで激しく突かれたら……っ、🥵余裕が溶けてしまうわ……っ……`
- **`T5a_after` (Post-Climax Breathless Aftershock)**:
  - **Text**: `🌬️🥵……はぁ……っ、はぁ……っ、んくぅ……っ……。🥺おなかのなか……まだ熱くて、足がぷるぷる震えて……っ、動けないわ……っ……🌬️`
