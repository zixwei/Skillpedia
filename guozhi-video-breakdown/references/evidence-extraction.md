# Evidence Extraction

Use this reference when the input is a video URL, local video/audio file, subtitles, transcript, screenshots, or contact sheets.

## Input Modes

| Input | Action | Evidence Confidence |
|---|---|---|
| Local video file | Run `scripts/extract_video_evidence.sh` directly. | High for visuals and audio. |
| Public URL | Try `scripts/extract_video_evidence.sh`; if download fails, ask for a local export. | Medium; platform access may fail. |
| Transcript/subtitle only | Analyze口播, hook, structure, gold lines, CTA. | No visual/editing claims. |
| Screenshots/contact sheet only | Analyze cover, subtitles, composition, visual rhythm. | No spoken-line claims. |
| Comments/data only | Use as spread evidence, not as the video itself. | No script/editing claims. |

## Extraction Script

Run from the Skill folder:

```bash
scripts/extract_video_evidence.sh "<url-or-local-file>" "<outdir>" "<fps>" "<whisper_model>" "<language>"
```

Defaults:

- `outdir`: `./xhs-douyin-evidence-<timestamp>`
- `fps`: `1`
- `whisper_model`: `small`
- `language`: `zh`

For dense short videos, use `fps=2`. For videos longer than 3 minutes, use `fps=0.5` or lower.

Expected output:

```text
source.*
audio.wav
transcript.txt
transcript.srt
frames/frame_00001.jpg
sheets/sheet_001.jpg
analysis_input.md
.ffmpeg_*.log
.whisper.log
```

## Evidence Reading Order

1. Read `analysis_input.md` for file paths and extraction settings.
2. Inspect `sheets/sheet_*.jpg` first for the visual flow.
3. Inspect individual `frames/` when hook frames, title overlays, CTA frames, or proof screenshots matter.
4. Read `transcript.srt` for timestamped口播. Use `transcript.txt` for full wording.
5. If the sample has platform title, cover copy, comment highlights, likes, saves, or shares, incorporate them as context but separate them from video evidence.

## Platform Notes

- 小红书 and 抖音 links may fail because of platform restrictions, login state, anti-scraping, or unsupported URLs. Stop after one failed attempt and ask for a local video export, screen recording, transcript, or screenshots.
- Do not repeatedly probe private or blocked content.
- Do not ask the user to paste cookies or tokens into chat. If browser cookies are needed, ask them to export a local file instead.

## Failure Handling

- Missing `yt-dlp`: ask the user to install it with Homebrew or provide a local file.
- Missing `ffmpeg`: visual/audio extraction cannot run; ask for install or existing frames/transcript.
- Missing `whisper`: extract frames first if possible; ask for transcript/subtitles for口播.
- No audio track: analyze visuals and mark口播 as unavailable.
- Empty transcript: rerun with explicit language `zh`, `en`, or the relevant language.
- Too many frames: rerun with lower `fps`.

## Evidence Labels

Use these labels in the final teardown:

- `证据`: directly observed in frames, subtitles, transcript, title, cover, or comments.
- `推断`: a likely creator intent based on evidence.
- `可复刻`: a transferable mechanism for the user's topic.
- `未知`: missing or unavailable evidence.
