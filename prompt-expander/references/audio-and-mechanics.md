# Audio Menu + Omni Flash Mechanics & Constraints

---

## PART A — AUDIO

Always specify audio. Leaving it blank is the #1 mistake: the model defaults to
inventing unwanted (usually English) speech.

### A1. Dialogue
Syntax: **`<Speaker> says, "exact line."`** + tone/accent.
- `A woman says, "We have to leave now."` — quotes = verbatim speech
- `The old man whispers, "..."` — the verb carries volume/tone
- append `, in a calm British accent` for accent/emotion
- one short line per clip; crowding garbles lip-sync; name the speaker to avoid voice drift

### A2. Sound effects
Syntax: **`SFX: <sound>, <timing/intensity>.`** Tie each SFX to a visible action.
Foley (footsteps, cloth rustle) · impacts (glass shatter, door slam) · nature (thunder, waves) ·
mechanical (engine rev, servo whir) · UI (click, chime, whoosh).

### A3. Ambient / atmosphere
Syntax: **`Ambient: <bed>.`** One bed per clip — layering muddies the mix.
Room tone · crowd murmur · steady rain · city traffic · forest birds.

### A4. Music
Syntax: **`Music: <genre>, <tempo>, <instrumentation>.`**
Name genre + tempo + lead instrument. Swell = rising build; stinger = sharp accent.
Diegetic (in-scene radio) vs score (non-diegetic). `No music.` is a valid explicit cue.

### A5. Sync / timing
Sound-on-action (SFX lands at the visible event) · beat-matched motion ·
timestamped `[00:03] door slam`.

### A6. SILENCE (gotcha)
To force a silent clip, state absence **positively**:
- `No dialogue. No music. Ambient room tone only.`
- A thin ambient bed is safer than total dead air (which can read like a glitch).
- Never add an `Audio language:` line to a silent clip — it forces speech.

---

## PART B — OMNI FLASH MECHANICS (the new part vs Veo)

Omni Flash supports **multi-turn conversational editing**: you refine a clip by chatting,
and it preserves the characters/lighting/scene context from earlier turns.

### B1. Conversational editing — the surgical rule
- **One change per turn.** Isolate a single dimension; verify before the next edit.
- **Freeze-list:** explicitly name what stays. End the turn with
  `Keep the camera, subject, location, timing, and audio identical.`
- **Vagueness over-edits.** Loose instructions ("make it nicer") mutate things you wanted frozen.
- **Batch edits as a numbered list, not prose:**
  `1. Jacket to burgundy. 2. Add rain on the window. Keep everything else identical.`
- Example: `Change golden hour to blue hour. Keep camera, subject, location, and audio identical.`

### B2. Reference inputs
- Accepts **text + image + audio + video** in one prompt, reasoned jointly.
- Reference by ROLE: `apply the style from [image] to the subject from [video].`
- Keep to a few clearly-labelled references. [Practical max not documented — unverified.]

### B3. Exclusions / negative prompts
- No dedicated negative-prompt field. Phrase absence **positively**:
  `a deserted, empty street` (not "street, no people"); `clear blue sky` (not "sky, no text").
- For audio exclusion, use the explicit silence cues (A6).

### B4. Timestamp / multi-shot in one ~10s clip
`[00:00-00:02] wide establishing shot; [00:02-00:06] push-in on subject; [00:06-00:10] cutaway.`
Pin SFX/dialogue to ranges for sync. Keep the shot count low — 10s won't hold many beats.

### B5. Constraints to design around
| Constraint | Implication |
|---|---|
| ~10s clip cap, 720p *(press-reported; not confirmed on the model card)* | Plan ≤2–3 beats; don't over-stuff |
| Speech-changing currently **restricted** *(confirmed, model card)* | Can't reliably chat-edit a clip's spoken audio |
| Weak exact text / typography | Avoid relying on rendered signage/captions |
| Consistency drift across many edits | Re-state the freeze-list each turn |
| Complex motion less reliable | Favor simple, single-actor action |

---

## Verification status
- B1, B3, B4 and the conversational-editing direction: web-sourced and consistent across
  the DeepMind model card + press guides.
- B5 "speech-changing restricted": confirmed on the official model card.
- The 10s / 720p numbers: reported by press coverage, **not** stated as hard limits on the
  official model card. Treat as approximate until the developer API docs publish exact specs.
