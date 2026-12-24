# Breakdown Format Reference

## Shot sizes

| Code | Name | Use |
|---|---|---|
| ECU | Extreme close-up | eyes, a ring, a text message |
| CU | Close-up | face; the default for emotion in vertical video |
| MCU | Medium close-up | chest up; dialogue |
| MS | Medium shot | waist up; gestures, two-shots |
| MLS | Medium long shot | knees up; movement in a room |
| WS | Wide shot | full body in the location; establishing |
| EWS | Extreme wide shot | city, landscape; rare in 9:16 |

## Camera moves

`static`, `push-in` (tension, realisation), `pull-out` (isolation, reveal), `pan`, `tilt`, `track` (follow a walk), `handheld` (chaos, fights), `orbit` (romance, confrontation), `crash zoom` (shock, comedy), `whip pan` (fast transition).

## Markdown output

```markdown
## Settings
9:16 · 3–8 s shots · Style lock: cinematic live-action microdrama, cool blue night grade with warm city bokeh, 35mm, shallow depth of field, vertical 9:16 · Prompts in English, dialogue in English

## Asset Bible

### Characters
| ID | Name | Role | Visual anchor |
|---|---|---|---|
| C1 | Lin Wan | Lead | 24-year-old woman, pale oval face, wide dark eyes, long straight black hair, slim build, beige trench coat over a white blouse, small jade pendant |
| C2 | Shen Yu | Male lead | 30-year-old man, sharp jaw, narrow eyes, short swept-back black hair, tall broad build, tailored black three-piece suit, silver watch, black umbrella |

### Locations
| ID | Name | INT/EXT · Time | Look |
|---|---|---|---|
| L1 | Skyscraper rooftop | EXT · Night | glass-and-steel rooftop edge, puddles reflecting neon, heavy rain, city lights below |

### Props
| ID | Name | Look |
|---|---|---|
| P1 | The contract | a three-page contract in a clear sleeve, red seal on the last page |

## Scenes
| # | Heading | Loc | Cast | Summary | Dur | Purpose |
|---|---|---|---|---|---|---|
| 1 | EXT. SKYSCRAPER ROOFTOP — NIGHT | L1 | C1, C2 | Lin Wan confronts the man who bought her family's debt | 25 s | Hook |

## Shot List — Scene 1
| Shot | Dur | Size | Angle & move | Action | Dialogue / SFX | Refs | Continuity | Prompt |
|---|---|---|---|---|---|---|---|---|
| EP01-S01-01 | 4 | WS | high angle, slow push-in | Rain on a rooftop; Lin Wan stands alone at the edge holding a contract | SFX: thunder | C1, L1, P1 | — | Wide shot, high angle, slow push-in. … |
| EP01-S01-02 | 4 | CU | low angle, static | Lin Wan glares up, jaw trembling | LIN WAN: "You bought my family's debt." | C1, P1 | rain-soaked hair from 01 | Close-up, low angle. … |
```

## JSON export

When the user wants to import the shot list into a tool, use this shape:

```json
{
  "settings": { "aspect_ratio": "9:16", "style_lock": "…", "prompt_language": "en" },
  "characters": [{ "id": "C1", "name": "Lin Wan", "role": "Lead", "anchor": "…" }],
  "locations": [{ "id": "L1", "name": "Skyscraper rooftop", "int_ext": "EXT", "time": "NIGHT", "look": "…" }],
  "props": [{ "id": "P1", "name": "The contract", "look": "…" }],
  "shots": [{
    "id": "EP01-S01-02", "episode": 1, "scene": 1, "duration_s": 4,
    "size": "CU", "angle": "low", "move": "static",
    "action": "…", "dialogue": [{ "speaker": "C1", "line": "You bought my family's debt." }],
    "sfx": null, "refs": ["C1", "P1"], "continuity": "…", "prompt": "…"
  }]
}
```

## CSV export

Columns: `shot_id,episode,scene,duration_s,size,angle,move,action,dialogue,sfx,refs,continuity,prompt`. Quote every field; join multiple refs with `|`.
