#!/usr/bin/env python3
"""Free automatic checks (no AI tokens): script, shots, headlines, sound cues, package, final video.

usage: python3 lint.py ~/sd/SLUG          (pipeline.py lint SLUG does the same)
Prints only problems, as MUST / SHOULD lines, then one summary line.
Exit code 1 if any MUST is open. Everything it checks, the AI reviewer does NOT need to check again.
"""
import json, os, re, subprocess, sys

D = os.path.abspath(os.path.expanduser(sys.argv[1]))
MUST, SHOULD = [], []
J = lambda n: json.load(open(os.path.join(D, n))) if os.path.exists(os.path.join(D, n)) else None
meta = J('episode.json') or {}
DUR = float(meta.get('DUR', 40))
PERSON = meta.get('person', '')

TRANSITIONS = ["the secret?", "you see", "now,", "imagine", "here's the thing", "believe it or not", "what if", "and then",
               "eventually", "until one day", "from that moment", "except", "however", "what they didn't realize",
               "here's where it gets interesting", "where it gets interesting", "but there's a catch", "the strange part",
               "and that's when", "but suddenly", "turns out", "except this time", "but that wasn't all",
               "everything changed when", "that's because", "in other words", "the reason?", "think about it",
               "the truth is", "here's why", "and that's how", "ever since then", "to this day", "so remember",
               "and that's why", "but the question remains", "most people think", "so next time",
               "and that's what most people overlook", "but here's the problem", "until something happened"]
HYPE = ['insane', 'crazy', 'mind-blowing', 'mindblowing', 'unbelievable', 'shocking', 'epic', 'literally', 'genius-level']
WARMUP = ('so ', 'today', 'in this video', 'let me tell you', 'did you know', 'have you ever', 'hey')
ANGLES = ('ECU', 'CU', 'MED', 'WIDE', 'POV', 'INS', 'OTS', 'IRIS', 'FULL')

# ---------------------------------------------------------------- script
sp = os.path.join(D, 'script.txt')
if os.path.exists(sp):
    lines = [l.strip() for l in open(sp) if l.strip()]
    text = ' '.join(lines); low = text.lower(); words = len(text.split())
    lo, hi = round(DUR * 2.6), round(DUR * 2.95)
    if words > hi + 6: MUST.append(f'script: {words} words, too many for {DUR:.0f} s (aim {lo}-{hi})')
    elif not lo - 8 <= words <= hi: SHOULD.append(f'script: {words} words (aim {lo}-{hi})')
    if PERSON and not lines[0].lower().startswith(PERSON.lower().split()[0]):
        MUST.append(f'line 1 must start with the famous name ({PERSON}): "{lines[0]}"')
    if lines[0].lower().startswith(WARMUP): MUST.append(f'line 1 starts with a warm-up phrase: "{lines[0]}"')
    used = [t for t in TRANSITIONS if t in low]
    if len(used) < 3: SHOULD.append(f'only {len(used)} transition phrases ({", ".join(used) or "none"}): use 3-6')
    if len(used) > 7: SHOULD.append(f'{len(used)} transition phrases: too many, keep 3-6 ({", ".join(used)})')
    for h in HYPE:
        if re.search(r'\b' + re.escape(h) + r'\b', low): MUST.append(f'hype word "{h}" in the script')
    for i, l in enumerate(lines, 1):
        if len(l.split()) > 14: SHOULD.append(f'L{i} has {len(l.split())} words (max ~12): "{l}"')
    if not any(k in low for k in ("isn't magic", "but there's a catch", "doesn't", "not a", "small boost", "won't")):
        SHOULD.append('no honest limit line found ("But it isn\'t magic..." / "But there\'s a catch")')
    if '"' in text or '“' in text: SHOULD.append('script has a quote: make sure fact_note.md proves it word for word')
else:
    MUST.append('script.txt missing')

# ---------------------------------------------------------------- pace
words_t = J('voice.words.json')
if words_t:
    vl = words_t[-1][1] - words_t[0][0]; wps = len(words_t) / max(vl, .1)
    if not 2.3 <= wps <= 3.1: SHOULD.append(f'pace {wps:.2f} words/s (aim 2.5-2.9)')
    gaps = [(words_t[i][1], words_t[i + 1][0]) for i in range(len(words_t) - 1) if words_t[i + 1][0] - words_t[i][1] > 0.9]
    for a, b in gaps: SHOULD.append(f'{a:.1f}-{b:.1f}s silent gap {b - a:.1f}s in the voice')

# ---------------------------------------------------------------- scenes (from src/*.js)
src = ''
for n in ('episode_head.js', 'episode_body.js', 'episode_ui.js'):
    p = os.path.join(D, 'src', n)
    if os.path.exists(p): src += open(p).read() + '\n'
m = re.search(r'SCENES\s*=\s*\[(.*?)\n\s*\];', src, re.S)
scenes = []
if m:
    for o in re.finditer(r"\{\s*s:\s*([\d.]+)\s*,\s*e:\s*([\d.]+)\s*,\s*set:\s*'([^']*)'\s*,\s*v:\s*'([^']*)'\s*,\s*desc:\s*'([^']*)'", m.group(1)):
        scenes.append(dict(s=float(o[1]), e=float(o[2]), set=o[3], v=o[4], desc=o[5]))
    if "\\'" in m.group(1): MUST.append('SCENES desc contains an apostrophe (breaks the page): remove it')
if not scenes:
    SHOULD.append('could not read SCENES from src/*.js (format: {s:0,e:1.6,set:\'pool\',v:\'hook\',desc:\'MED: ...\'})')
else:
    if scenes[0]['s'] > 0.01: MUST.append(f'first scene starts at {scenes[0]["s"]} s, frame 0 would be empty')
    if scenes[-1]['e'] < DUR - 0.15: MUST.append(f'last scene ends at {scenes[-1]["e"]} s but the video is {DUR} s')
    prev_angle = None
    for i, s in enumerate(scenes, 1):
        d = s['e'] - s['s']
        if d > 3.0: MUST.append(f'shot {i} ({s["s"]:.1f}-{s["e"]:.1f}s) is {d:.1f}s long: split it (max ~2 s)')
        elif d > 2.4: SHOULD.append(f'shot {i} ({s["s"]:.1f}-{s["e"]:.1f}s) is {d:.1f}s long (aim 1-2 s)')
        if i > 1 and abs(s['s'] - scenes[i - 2]['e']) > 0.02: MUST.append(f'gap/overlap before shot {i} at {s["s"]:.2f}s')
        ang = s['desc'].split(':')[0].strip().upper() if ':' in s['desc'] else None
        if ang and ang.split()[0] in ANGLES:
            if ang == prev_angle: SHOULD.append(f'shots {i - 1}-{i}: same angle "{ang}" twice in a row')
            prev_angle = ang
    tagged = sum(1 for s in scenes if ':' in s['desc'] and s['desc'].split(':')[0].strip().upper().split()[0] in ANGLES)
    if tagged < len(scenes) * .8: SHOULD.append(f'start each SCENES desc with an angle tag ({"/".join(ANGLES)}:) so angle repeats can be checked')

# ---------------------------------------------------------------- headlines (kicker / stamp text)
for k in re.finditer(r"kicker\(t,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*'([^']*)'\s*,\s*'([^']*)'", src):
    t0, t1, small, big = float(k[1]), float(k[2]), k[3], k[4]
    if len(small.split()) > 6: SHOULD.append(f'{t0:.1f}s headline small line has {len(small.split())} words: "{small}"')
    if len(big.split()) > 3: SHOULD.append(f'{t0:.1f}s headline big word has {len(big.split())} words: "{big}"')
    if t1 - max(t0, 0) < 0.8: SHOULD.append(f'{t0:.1f}s headline "{big}" on screen only {t1 - max(t0, 0):.1f}s (min 0.8)')

# ---------------------------------------------------------------- sound
cues = J('cues.json')
if cues:
    A = os.path.expanduser('~/pts/assets')
    mv = cues.get('musicVol', .1)
    if not .07 <= mv <= .11: SHOULD.append(f'music volume {mv} (aim 0.08-0.10)')
    if os.path.isdir(A) and not os.path.exists(f'{A}/music/{cues.get("music")}.mp3'): MUST.append(f'music "{cues.get("music")}" not in the library')
    lows = 0
    for n, t, d, g in cues['cues']:
        if n in ('impact_hit', 'impact_boom'): MUST.append(f'{t:.1f}s "{n}" is too loud for this channel: use low_hit or pop')
        if n == 'low_hit':
            lows += 1
            if g > .14: SHOULD.append(f'{t:.1f}s low_hit volume {g} (max 0.14)')
        elif g > .15: SHOULD.append(f'{t:.1f}s "{n}" volume {g} (max 0.15)')
        if t > DUR: SHOULD.append(f'cue "{n}" at {t:.1f}s is after the end')
        if os.path.isdir(A) and not os.path.exists(f'{A}/sfx/{n}.mp3'): MUST.append(f'sound "{n}" not in the library')
    if lows > 3: SHOULD.append(f'low_hit used {lows} times (max 3)')

# ---------------------------------------------------------------- package
pk = J('package.json')
if pk:
    t = pk.get('title', '')
    if len(t) > 45: MUST.append(f'title is {len(t)} characters (max 45): "{t}"')
    if PERSON and PERSON.split()[-1].lower() not in t.lower(): MUST.append(f'title must name {PERSON}: "{t}"')
    desc = pk.get('description', '')
    if '#shorts' not in desc.lower(): MUST.append('description needs #shorts')
    if len(pk.get('tags', [])) > 15: SHOULD.append('more than 15 tags')

# ---------------------------------------------------------------- final video
fv = os.path.join(D, 'final.mp4')
if os.path.exists(fv):
    pr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', fv], capture_output=True, text=True)
    info = json.loads(pr.stdout or '{}'); st = (info.get('streams') or [{}])[0]
    if (st.get('width'), st.get('height')) != (1080, 1920): MUST.append(f'final.mp4 is {st.get("width")}x{st.get("height")}, needs 1080x1920')
    fd = float(info.get('format', {}).get('duration', 0))
    if abs(fd - DUR) > .3: SHOULD.append(f'final.mp4 is {fd:.1f}s, expected {DUR}s')
    bd = subprocess.run(['ffmpeg', '-v', 'info', '-i', fv, '-vf', 'blackdetect=d=0.2:pix_th=0.06', '-an', '-f', 'null', '-'], capture_output=True, text=True).stderr
    for b in re.finditer(r'black_start:([\d.]+) black_end:([\d.]+)', bd):
        MUST.append(f'{float(b[1]):.1f}-{float(b[2]):.1f}s the picture is black/empty')

for x in MUST: print('MUST  ', x)
for x in SHOULD: print('SHOULD', x)
print(f'lint: {len(MUST)} MUST, {len(SHOULD)} SHOULD' + ('  -> fix the MUSTs' if MUST else '  -> ok'))
sys.exit(1 if MUST else 0)
