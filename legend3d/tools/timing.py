"""Word timings from a voice-over + its script (no internet speech model needed beyond GitHub).
usage: python3 timing.py voice.mp3 script.txt out_dir
script.txt: the narration, any line breaks; [voice tags] are removed automatically. Writes timing.json, timing.js (captions) and segments.txt.
Steps: ffmpeg silence detection -> spoken chunks -> small Whisper (sherpa-onnx, from GitHub) reads each chunk
-> script words are matched to chunks -> words spread inside each chunk by syllables."""
import sys, os, re, json, subprocess, difflib, wave
import numpy as np
voice, script, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',voice],capture_output=True,text=True).stdout)
log = subprocess.run(['ffmpeg','-i',voice,'-af','silencedetect=noise=-38dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
sil = list(zip(st, en + [dur]*(len(st)-len(en))))
segs = []; cur = 0.0
for a, b in sil:
    if a - cur > 0.12: segs.append([cur if cur > 0 else max(0, cur), a])
    cur = b
if dur - cur > 0.12: segs.append([cur, dur])
# speech model (GitHub release; Hugging Face is often blocked)
M = '/tmp/asrdl/sherpa-onnx-whisper-tiny.en/'
if not os.path.exists(M + 'tiny.en-tokens.txt'):
    os.makedirs('/tmp/asrdl', exist_ok=True)
    subprocess.run('cd /tmp/asrdl && curl -sSL -o m.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-tiny.en.tar.bz2 && tar xjf m.tar.bz2', shell=True, check=True)
import sherpa_onnx
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'tiny.en-encoder.int8.onnx', decoder=M+'tiny.en-decoder.int8.onnx', tokens=M+'tiny.en-tokens.txt', num_threads=2)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',voice,'-ar','16000','-ac','1','/tmp/_v16.wav'],check=True)
w = wave.open('/tmp/_v16.wav'); A = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)/32768
heard = []
for i,(a,b) in enumerate(segs):
    x = A[int(max(0,a-0.08)*16000):int((b+0.08)*16000)]; x = np.concatenate([np.zeros(4000,np.float32), x, np.zeros(4000,np.float32)])
    s = rec.create_stream(); s.accept_waveform(16000, x); rec.decode_stream(s); heard.append(s.result.text.strip())
norm = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())
words = re.sub(r'\[[^\]]*\]', ' ', open(script).read()).split()  # voice tags like [whisper] are not spoken
hw, hseg = [], []
for i, h in enumerate(heard):
    for x in h.split(): hw.append(norm(x)); hseg.append(i)
sm = difflib.SequenceMatcher(None, [norm(x) for x in words], hw, autojunk=False)
wseg = [None]*len(words)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): wseg[blk.a+k] = hseg[blk.b+k]
# fill gaps: words nobody matched go to the spoken chunks nobody claimed (in order), else to the chunk before
i = 0
while i < len(words):
    if wseg[i] is not None: i += 1; continue
    j = i
    while j < len(words) and wseg[j] is None: j += 1
    lo = wseg[i-1] if i else -1; hi = wseg[j] if j < len(words) else len(segs)
    free = list(range(lo+1, hi))
    if free:
        tot = sum(segs[k][1]-segs[k][0] for k in free); n = j-i; c = 0
        for k in free:
            c += segs[k][1]-segs[k][0]
            while i < j and (j-i) > n*(1-c/tot) + 1e-6: wseg[i] = k; i += 1
        while i < j: wseg[i] = free[-1]; i += 1
    else:
        for k in range(i, j): wseg[k] = max(lo, 0)
        i = j
for i in range(1, len(words)): wseg[i] = max(wseg[i], wseg[i-1])
syl = lambda x: max(1, len(re.findall(r'[aeiouy]+', x.lower().replace('5','five'))))
out_words = []
for si,(a,b) in enumerate(segs):
    idx = [i for i in range(len(words)) if wseg[i] == si]
    if not idx: continue
    tot = sum(syl(words[i]) for i in idx); c = a
    for i in idx:
        d = (b-a)*syl(words[i])/tot; out_words.append({'w':words[i],'s':round(c,3),'e':round(c+d,3)}); c += d
chunks=[]; i=0
for si in range(len(segs)):
    n = sum(1 for x in wseg if x == si); k = 0
    while k < n:
        m = min(4, n-k)
        if n-k-m == 1: m = max(2, m-1)
        chunks.append([i+k, i+k+m-1]); k += m
    i += n
json.dump({'segs':segs,'heard':heard,'words':out_words}, open(os.path.join(out,'timing.json'),'w'), indent=0)
open(os.path.join(out,'timing.js'),'w').write('window.TIMING='+json.dumps({'words':out_words,'chunks':chunks})+';')
with open(os.path.join(out,'segments.txt'),'w') as f:
    for (a,b),h in zip(segs,heard): f.write(f'{a:6.2f}-{b:6.2f}  {h}\n')
print(open(os.path.join(out,'segments.txt')).read()); print(len(out_words),'words /',len(words),'in script')
