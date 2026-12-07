#!/usr/bin/env python3
"""Write cues.json automatically, so Claude doesn't type 60 sound lines by hand.

usage: python3 auto_cues.py ~/sd/SLUG [music_name]
- a quiet whoosh on every cut (from SCENES in src/*.js)
- a quiet pop when every headline's big word lands (kicker ... {tb:...})
- plus any special sounds listed in ~/sd/SLUG/cues_extra.json, e.g.
  [["water_splash",0.0,0.8,0.12], ["low_hit",16.75,0.5,0.12], ["magic_sparkle",25.9,0.9,0.12]]
Volumes follow the user's rule: quiet (0.08-0.12), music 0.09, no impact_hit / impact_boom.
"""
import json, os, re, sys

D = os.path.abspath(os.path.expanduser(sys.argv[1]))
music = sys.argv[2] if len(sys.argv) > 2 else 'cinematic_tension'
src = ''.join(open(os.path.join(D, 'src', n)).read() for n in sorted(os.listdir(os.path.join(D, 'src'))) if n.endswith('.js'))
m = re.search(r'SCENES\s*=\s*\[(.*?)\n\s*\];', src, re.S)
cuts = [float(x) for x in re.findall(r"\{\s*s:\s*([\d.]+)", m.group(1))] if m else []
cues = [['whoosh_cinematic', max(0, round(s - .1, 2)), .4 if s else .5, .09] for s in cuts]

pops = []
for k in re.finditer(r"kicker\(t,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*'[^']*'\s*,\s*'[^']*'\s*(?:,\s*\{([^}]*)\})?", src):
    t0, opts = float(k[1]), k[3] or ''
    tb = re.search(r'tb:\s*(-?[\d.]+)', opts); tb = float(tb[1]) if tb else t0 + .3
    if tb > 0.3 and all(abs(tb - c) > .25 for c in cuts): pops.append(['pop', round(tb, 2), .3, .11])
cues += pops

xp = os.path.join(D, 'cues_extra.json')
extra = json.load(open(xp)) if os.path.exists(xp) else []
for n, t, d, g in extra:
    if n in ('impact_hit', 'impact_boom'): n = 'low_hit'
    cues.append([n, t, d, min(g, .14 if n == 'low_hit' else .15)])

cues.sort(key=lambda c: c[1])
json.dump({'music': music, 'musicVol': .09, 'cues': cues}, open(os.path.join(D, 'cues.json'), 'w'))
print(f'cues.json: {len(cuts)} cut whooshes, {len(pops)} headline pops, {len(extra)} extra sounds, music {music}')
