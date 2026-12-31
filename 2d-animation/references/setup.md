# Setup

**Needed**

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r SKILL/requirements.txt
```

ffmpeg: `brew install ffmpeg` (Mac), `sudo apt install ffmpeg` (Linux), `winget install ffmpeg` (Windows). On Windows, `openrouter.py` needs WSL; the other scripts do not depend on it.

**Optional: free local voice (Kokoro, about 350 MB)**

```bash
pip install kokoro-onnx soundfile
mkdir -p ~/.cache/kokoro && cd ~/.cache/kokoro
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

`python SKILL/scripts/voice.py audio/line1.wav am_puck 1.1 "All my groceries come inside in one trip."` Good voices: `am_puck` (young man), `af_heart` (woman). If pip finds no package for a very new Python, make the venv with Python 3.12.

**Optional: exact word times (whisper.cpp, about 490 MB)**

```bash
brew install whisper-cpp
mkdir -p ~/.cache/whisper && curl -L -o ~/.cache/whisper/ggml-small.en.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small.en.bin
```

Without it, use `lips.py LINE.wav LINE.json --text "the spoken words"`. `--text` always wins over whisper. For another language, use `--text` in Latin letters.

Other places for the models: set `KOKORO_DIR` (folder) and `WHISPER_MODEL` (file). Ask the user before you download models.

**An older voice** from any young one:

```bash
ffmpeg -i line.wav -af "asetrate=48000*1.12,aresample=48000,atempo=1/1.05,vibrato=f=6.5:d=0.25" old.wav
```

(48000 = the sample rate of the file.)
