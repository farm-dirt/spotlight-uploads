#!/usr/bin/env python3
"""Put everything the reviewer needs into ONE short file: ~/sd/SLUG/review/brief.md

usage: python3 pack.py ~/sd/SLUG
Contents: timed script lines, an automatic shot table (from SCENES + the words spoken in each shot),
the headlines, a sound summary, the free lint results, the fact note and the package.
The reviewer then reads brief.md + review/sheet_1.jpg and nothing else (no shotlist.md, no words json).
"""
import collections, json, os, re, subprocess, sys

D = os.path.abspath(os.path.expanduser(sys.argv[1]))
J = lambda n: json.load(open(os.path.join(D, n))) if os.path.exists(os.path.join(D, n)) else None
meta = J('episode.json') or {}; DUR = meta.get('DUR', 40)
words = J('voice.words.json') or []
sents = J('voice.sentences.json') or []
src = ''.join(open(os.path.join(D, 'src', n)).read() for n in sorted(os.listdir(os.path.join(D, 'src'))) if n.endswith('.js'))
out = [f"# Review brief: {meta.get('slug', '')}  ({meta.get('person', '?')}, {DUR} s)\n"]

out.append('## Script (start-end s)')
for s in sents: out.append(f"{s['s']:5.1f}-{s['e']:5.1f}  {s['text']}")
if words: out.append(f"\n{len(words)} words, {len(words) / max(words[-1][1] - words[0][0], .1):.2f} words/s\n")

m = re.search(r'SCENES\s*=\s*\[(.*?)\n\s*\];', src, re.S)
heads = [(float(k[1]), k[3], k[4]) for k in re.finditer(r"kicker\(t,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*'([^']*)'\s*,\s*'([^']*)'", src)]
out.append('## Shots (auto from SCENES)\n| # | s-e | len | set | angle: what we see | words spoken | headline |\n|---|---|---|---|---|---|---|')
if m:
    for i, o in enumerate(re.finditer(r"\{\s*s:\s*([\d.]+)\s*,\s*e:\s*([\d.]+)\s*,\s*set:\s*'([^']*)'\s*,\s*v:\s*'[^']*'\s*,\s*desc:\s*'([^']*)'", m.group(1)), 1):
        s, e = float(o[1]), float(o[2])
        said = ' '.join(w for a, b, w in words if s - .05 <= a < e - .05)
        hl = ' / '.join(f'{sm} {bg}'.strip() for t0, sm, bg in heads if s - .4 <= max(t0, 0) < e - .1)
        out.append(f'| {i} | {s:.1f}-{e:.1f} | {e - s:.1f} | {o[3]} | {o[4]} | {said} | {hl} |')

other = sorted(set(re.findall(r'\b(iconCards|stamp|kinetic|counter|meter|callout|brainIcon|versus|checklist|bars|factCard|nameCard|burst|thought)\(t', src)))
if other: out.append(f"\nOther info graphics used: {', '.join(other)}")

cues = J('cues.json')
if cues:
    c = collections.Counter(n for n, *_ in cues['cues'])
    out.append(f"\n## Sound\nmusic {cues.get('music')} at {cues.get('musicVol')}; " + ', '.join(f'{n} x{k}' for n, k in c.most_common()))

r = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lint.py'), D], capture_output=True, text=True)
out.append('\n## Automatic checks (already done, do not re-check these)\n' + r.stdout.strip())

for name, title in (('review/fact_note.md', 'Fact note'), ('package.json', 'Package (title, description, tags)')):
    p = os.path.join(D, name)
    if os.path.exists(p): out.append(f'\n## {title}\n' + open(p).read().strip())

os.makedirs(os.path.join(D, 'review'), exist_ok=True)
open(os.path.join(D, 'review', 'brief.md'), 'w').write('\n'.join(out) + '\n')
print('brief', os.path.join(D, 'review', 'brief.md'), f'({len(chr(10).join(out))} chars)')
