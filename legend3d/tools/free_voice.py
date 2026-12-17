#!/usr/bin/env python3
"""script.txt -> voice.mp3 with a free deep male voice (Kokoro), 1.05x speed and normal pitch unless asked.
usage: free_voice.py script.txt voice.mp3 [--speed 1.05] [--pitch-up] [--voice am_adam|am_onyx|am_michael|am_fenrir|bm_george]
Default = 1.05x speed, normal pitch. --pitch-up raises the pitch with the speed."""
# needs: pip install --break-system-packages kokoro-onnx soundfile numpy ; ffmpeg
import argparse, os, re, subprocess, tempfile
D = os.path.expanduser("~/.cache/kokoro")
URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
a = argparse.ArgumentParser()
a.add_argument("script"); a.add_argument("out")
a.add_argument("--speed", type=float, default=1.05)
a.add_argument("--pitch-up", action="store_true")
a.add_argument("--voice", default="am_adam")
o = a.parse_args()
os.makedirs(D, exist_ok=True)
for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):          # first run: ~340 MB, resumes if the link drops
    if os.path.exists(f"{D}/{f}.ok"): continue
    for _ in range(8):
        if subprocess.run(["curl", "-fsSL", "-C", "-", "-o", f"{D}/{f}", URL + f]).returncode == 0:
            open(f"{D}/{f}.ok", "w").close(); break
    else: raise SystemExit(f"Could not download {f}")
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
text = re.sub(r"\[[^\]]*\]", "", open(o.script, encoding="utf-8").read())   # drop [voice tags]
paras = [" ".join(p.split()) for p in re.split(r"\n+", text) if p.strip()]
k = Kokoro(f"{D}/kokoro-v1.0.onnx", f"{D}/voices-v1.0.bin"); parts = []
for p in paras:
    s, sr = k.create(p, voice=o.voice, speed=1.0, lang="en-gb" if o.voice[0] == "b" else "en-us")
    parts += [s, np.zeros(int(sr * .25), np.float32)]
with tempfile.NamedTemporaryFile(suffix=".wav") as t:
    sf.write(t.name, np.concatenate(parts[:-1]), sr)
    f = f"atempo={o.speed}" if not o.pitch_up else f"asetrate={round(sr*o.speed)},aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", t.name, "-af", f + ",loudnorm=I=-16:TP=-1.5",
                    "-ar", "48000", "-b:a", "192k", o.out], check=True)
d = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", o.out], text=True)
print(f"{o.out}: {float(d):.1f}s, {o.voice}, {o.speed}x, pitch {'normal' if not o.pitch_up else 'raised with speed'}")
