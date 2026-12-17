#!/usr/bin/env python3
"""Spotlight Desk Shorts pipeline.
NEW STYLE (Dec 2026): films are made with tools/l3d.py (3D legend kit, see legend3d/GUIDE.md).
From this file use only: ship, log, next8am, used, ideas, idea-add. The other commands belong to the OLD 2D style.

Claude (in the daily scheduled task) does the thinking: ideas, research, script,
reviews, and writing each episode's animation code. This script does everything
that is the same every day, so each run is fast and repeatable.

Commands (run from anywhere):
  setup                      install tools, fetch voice + sound libraries
  new SLUG ["PERSON"]        make ~/sd/SLUG with the engine + the newest episode as a starting template
  voice SLUG [--target 40]   script.txt -> voice.wav fitted to the target length + word timings
  build SLUG "w1,w2,..."     captions (highlighted words) + assemble index.html + error check
  cues SLUG [music]          write cues.json automatically (whoosh per cut, pop per headline + cues_extra.json)
  lint SLUG                  free automatic checks (script, shots, headlines, sound, package, final video)
  sheet SLUG [step]          small contact sheet (1 frame per second, 1 image) -> ~/sd/SLUG/review/sheet_1.jpg
  pack SLUG                  one short review file for the single reviewer -> ~/sd/SLUG/review/brief.md
  frames SLUG t1,t2,...      a strip of chosen frames -> ~/sd/SLUG/review/frames.png
  render SLUG                render video + mix voice/music/sound cues -> ~/sd/SLUG/final.mp4
  thumb SLUG T S FX FY "NAME" "LINE 1" "LINE *2*"   clean frame at time T, camera (S,FX,FY) -> thumb.png
  ship SLUG                  compress (<95 MB) and push to the public 'media' branch; prints the public URL
  log SLUG "TITLE" "PERSON" "VIDEO_ID_OR_-"         record the episode in episodes.json (no repeats later)
  next8am                    next 8:00 am in the configured time zone, as UTC ISO (for publishAt)
  used                       list famous people + titles already made (avoid repeats)
  ideas                      show the next unused ideas from the idea bank (ideas.json)
  idea-add FILE.json         add ideas to the bank: [{"person","title","why","proof"}, ...]
"""
import glob, json, os, re, shutil, subprocess, sys, datetime
from zoneinfo import ZoneInfo

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(REPO, 'config.json')))
SD = os.path.expanduser('~/sd')
NODE_PATH = subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()


def sh(cmd, **kw):
    print('$', cmd if isinstance(cmd, str) else ' '.join(cmd), flush=True)
    return subprocess.run(cmd, shell=isinstance(cmd, str), check=True, **kw)


def skill_dir():
    hits = glob.glob(os.path.expanduser('~/.claude/skills/**/spotlight-desk-explainer/SKILL.md'), recursive=True)
    if not hits:
        sys.exit('spotlight-desk-explainer skill not found under ~/.claude/skills')
    return os.path.dirname(hits[0])


def ep(slug):
    d = os.path.join(SD, slug)
    if not os.path.isdir(d):
        sys.exit(f'no episode folder {d}: run "new {slug}" first')
    return d


def meta(d, **upd):
    p = os.path.join(d, 'episode.json')
    m = json.load(open(p)) if os.path.exists(p) else {}
    if upd:
        m.update(upd); json.dump(m, open(p, 'w'), indent=1)
    return m


def node(script, *args, env=None):
    e = dict(os.environ, NODE_PATH=NODE_PATH, **(env or {}))
    sh(['node', script, *map(str, args)], env=e)


# ---------------------------------------------------------------- commands
def setup():
    sh('pip install --break-system-packages -q kokoro-onnx soundfile 2>&1 | grep -v WARNING || true')
    if not os.path.isdir(os.path.expanduser('~/pds')):
        sh('git clone -q --depth 1 https://github.com/farm-dirt/paper-diorama-shorts ~/pds')
    if not os.path.isdir(os.path.expanduser('~/pts')):
        sh('git clone -q --depth 1 https://github.com/farm-dirt/pastel-toon-shorts ~/pts')
    sh(f'NODE_PATH={NODE_PATH} node -e "require(\'playwright\')" || npm i -g playwright')
    print('skill:', skill_dir()); print('setup ok')


def new(slug, person=''):
    SK = skill_dir(); d = os.path.join(SD, slug); os.makedirs(os.path.join(d, 'src'), exist_ok=True); os.makedirs(os.path.join(d, 'review'), exist_ok=True)
    for f in glob.glob(os.path.join(SK, 'engine', '*')):
        shutil.copy(f, d)
    tpl = os.path.join(REPO, 'episodes', CFG['template_episode'], 'src')
    for f in os.listdir(tpl):
        shutil.copy(os.path.join(tpl, f), os.path.join(d, 'src', f))
    meta(d, slug=slug, created=datetime.date.today().isoformat(), **({'person': person} if person else {}))
    print(f'{d} ready. Edit src/episode_head.js, src/episode_body.js, src/episode_ui.js (template = {CFG["template_episode"]}).')


def voice(slug, target=None):
    d = ep(slug); SK = skill_dir(); target = float(target or CFG['target_seconds'])
    sh(['python3', os.path.expanduser('~/pds/tools/voice.py'), os.path.join(d, 'script.txt'), os.path.join(d, 'voice.wav'), '--voice', CFG['voice'], '--speed', str(CFG['voice_speed'])], cwd=d)
    sh(['python3', os.path.join(SK, 'tools', 'word_times.py'), 'voice.sentences.json'], cwd=d, stdout=subprocess.DEVNULL)
    L = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(d, 'voice.wav')], capture_output=True, text=True).stdout)
    want = target - 0.4; F = 1.0
    if L > want:
        F = L / want
        if F > 1.06:
            print(f'!! voice is {L:.1f}s: needs {F:.2f}x speed-up. Cut about {int((L - want) * 2.8) + 1} words from script.txt and run voice again.'); sys.exit(2)
        sh(['ffmpeg', '-v', 'error', '-y', '-i', 'voice.wav', '-filter:a', f'atempo={F}', 'voice_t.wav'], cwd=d); os.replace(os.path.join(d, 'voice_t.wav'), os.path.join(d, 'voice.wav'))
        for fn, key in (('voice.sentences.json', None), ('voice.words.json', None)):
            p = os.path.join(d, fn); x = json.load(open(p))
            x = [dict(s, s=round(s['s'] / F, 3), e=round(s['e'] / F, 3)) for s in x] if fn.startswith('voice.s') else [[round(a / F, 3), round(b / F, 3), w] for a, b, w in x]
            json.dump(x, open(p, 'w'))
        L = L / F
    dur = round(max(L + 0.4, min(target, L + 1.0)), 1)
    meta(d, voice_len=round(L, 2), DUR=dur, tempo=round(F, 3))
    print(f'voice {L:.2f}s  DUR={dur}  tempo x{F:.3f}')
    for s in json.load(open(os.path.join(d, 'voice.sentences.json'))):
        print(f"{s['s']:6.2f} {s['e']:6.2f}  {s['text']}")
    print('WORDS:', ' '.join(f'{a:.2f}:{w}' for a, b, w in json.load(open(os.path.join(d, 'voice.words.json')))))


def assemble(d, dur):
    SK = skill_dir(); L = open(os.path.join(SK, 'engine', 'index.html')).read().split('\n')
    def find(p):
        for i, x in enumerate(L):
            if x.startswith(p): return i
        raise SystemExit('engine marker missing: ' + p)
    h = [re.sub(r'DUR=[\d.]+([,;])', f'DUR={dur}\\1', x) for x in L[:find('/* ---------- timeline')]]
    a = find('/* ---------- shading helpers'); b = find('/* ---------- episode:'); df = find('function deskFrame'); ui = find('function card('); tail = find('window.SCENES')
    S = lambda n: open(os.path.join(d, 'src', n)).read()
    out = '\n'.join(h) + '\n' + S('episode_head.js') + 'const caps=' + open(os.path.join(d, 'caps.json')).read() + ';\n' + '\n'.join(L[a:b]) + '\n' + S('episode_body.js') + '\n' + '\n'.join(L[df:ui]) + '\n' + S('episode_ui.js') + '\n' + '\n'.join(L[tail:])
    open(os.path.join(d, 'index.html'), 'w').write(out)


def build(slug, words=''):
    d = ep(slug); SK = skill_dir(); m = meta(d)
    sh(['python3', os.path.join(SK, 'tools', 'make_caps.py'), 'voice.sentences.json', 'caps.json', words], cwd=d)
    assemble(d, m['DUR'])
    chk = os.path.join(REPO, 'tools', 'check.js')
    r = subprocess.run(['node', chk, d, str(m['DUR'])], env=dict(os.environ, NODE_PATH=NODE_PATH), capture_output=True, text=True)
    print(r.stdout + r.stderr)
    if 'no errors' not in r.stdout:
        sys.exit('!! page has errors: fix the episode code and build again')
    print('build ok', d + '/index.html')


def sheet(slug, step='1'):
    d = ep(slug)
    for f in glob.glob(os.path.join(d, 'review', 'sheet_*.jpg')): os.remove(f)
    node(os.path.join(REPO, 'tools', 'sheet.js'), d, meta(d)['DUR'], step, os.path.join(d, 'review', 'sheet'))


def cues(slug, music='cinematic_tension'):
    sh(['python3', os.path.join(REPO, 'tools', 'auto_cues.py'), ep(slug), music])


def lint(slug):
    sys.exit(subprocess.run(['python3', os.path.join(REPO, 'tools', 'lint.py'), ep(slug)]).returncode)


def pack(slug):
    sh(['python3', os.path.join(REPO, 'tools', 'pack.py'), ep(slug)])


def frames(slug, ts):
    d = ep(slug); node(os.path.join(REPO, 'tools', 'frames.js'), d, ts, os.path.join(d, 'review', 'frames.png')); print(os.path.join(d, 'review', 'frames.png'))


def render(slug):
    d = ep(slug); SK = skill_dir(); dur = meta(d)['DUR']
    if not os.path.exists(os.path.join(d, 'cues.json')):
        sys.exit('!! write cues.json first (music + quiet sound cues)')
    node(os.path.join(SK, 'tools', 'render.js'), d, f'/tmp/{slug}_video.mp4', env={'DUR': str(dur)})
    sh(['python3', os.path.join(SK, 'tools', 'mix.py'), f'/tmp/{slug}_video.mp4', os.path.join(d, 'voice.wav'), os.path.join(d, 'cues.json'), os.path.join(d, 'final.mp4'), str(dur)])
    print('final', os.path.join(d, 'final.mp4'))


def thumb(slug, t, s, fx, fy, name, l1, l2):
    d = ep(slug); SK = skill_dir()
    node(os.path.join(SK, 'tools', 'clean_frames.js'), d, json.dumps([{'n': slug + '_clean', 't': float(t), 'cam': [float(s), float(fx), float(fy)]}]))
    sh(['python3', os.path.join(SK, 'tools', 'thumb.py'), f'/tmp/{slug}_clean.png', name, l1, l2, os.path.join(d, 'thumb.png')])
    print('thumb', os.path.join(d, 'thumb.png'))


def ship(slug):
    """Put the MP4 (and thumbnail) on the public 'media' branch with a normal commit (old files removed), so vidIQ can fetch it."""
    d = ep(slug); out = f'/tmp/media_{slug}'; shutil.rmtree(out, ignore_errors=True)
    url = f'https://github.com/{CFG["github_repo"]}'
    if subprocess.run(['git', 'clone', '-q', '--depth', '1', '-b', 'media', url, out]).returncode != 0:
        os.makedirs(out); sh(['git', '-C', out, 'init', '-q', '-b', 'media'])
    for f in os.listdir(out):
        if f.endswith(('.mp4', '.jpg')): os.remove(os.path.join(out, f))
    crf = 25
    while True:
        sh(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(d, 'final.mp4'), '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', os.path.join(out, f'{slug}.mp4')])
        mb = os.path.getsize(os.path.join(out, f'{slug}.mp4')) / 1e6; print(f'crf {crf}: {mb:.1f} MB')
        if mb < CFG.get('max_upload_mb', 35) or crf >= 31: break
        crf += 2
    if os.path.exists(os.path.join(d, 'thumb.png')):
        sh(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(d, 'thumb.png'), '-vf', 'scale=1080:-2', '-q:v', '3', os.path.join(out, f'{slug}_thumb.jpg')])
    g = lambda *a: sh(['git', '-C', out, *a])
    g('add', '-A'); g('-c', 'user.name=farm-dirt', '-c', 'user.email=farm-dirt@users.noreply.github.com', 'commit', '-qm', f'media: {slug}')
    g('push', url, 'media:media')
    base = f'https://raw.githubusercontent.com/{CFG["github_repo"]}/media'
    print('VIDEO_URL', f'{base}/{slug}.mp4')
    if os.path.exists(os.path.join(out, f'{slug}_thumb.jpg')): print('THUMB_URL', f'{base}/{slug}_thumb.jpg')


def log(slug, title, person, vid='-'):
    subprocess.run(['git', '-C', REPO, 'pull', '-q', '--rebase', '--autostash', 'origin', 'main'])
    p = os.path.join(REPO, 'episodes.json'); E = json.load(open(p)) if os.path.exists(p) else []
    E.append(dict(date=datetime.date.today().isoformat(), slug=slug, title=title, person=person, video=vid)); json.dump(E, open(p, 'w'), indent=1)
    d = os.path.join(SD, slug); keep = os.path.join(REPO, 'episodes', slug); os.makedirs(keep, exist_ok=True)
    for f in ('script.txt', 'shotlist.md', 'cues.json', 'cues_extra.json', 'episode.json', 'package.json', 'voice.words.json', 'voice.sentences.json', 'person.py', 'episode.js', 'sound.json', 'fact_note.md'):
        if os.path.exists(os.path.join(d, f)): shutil.copy(os.path.join(d, f), keep)
    if os.path.isdir(os.path.join(d, 'src')): shutil.copytree(os.path.join(d, 'src'), os.path.join(keep, 'src'), dirs_exist_ok=True)
    git = lambda *a: sh(['git', '-C', REPO, *a])
    ip = os.path.join(REPO, 'ideas.json')
    if os.path.exists(ip):
        I = json.load(open(ip))
        for i in I:
            if not i.get('used') and i.get('person', '').lower() == person.lower():
                i['used'] = datetime.date.today().isoformat(); break
        json.dump(I, open(ip, 'w'), indent=1)
        git('add', 'ideas.json')
    git('add', 'episodes.json', f'episodes/{slug}')
    git('-c', 'user.name=farm-dirt', '-c', 'user.email=farm-dirt@users.noreply.github.com', 'commit', '-qm', f'episode: {title}')
    git('-c', 'push.negotiate=true', 'push', 'origin', 'HEAD:main')
    print('logged', title)


def next8am():
    tz = ZoneInfo(CFG['timezone']); now = datetime.datetime.now(tz)
    hh, mm = map(int, CFG['publish_time'].split(':'))
    t = now.replace(hour=hh, minute=mm, second=0, microsecond=0)
    if t <= now + datetime.timedelta(minutes=30): t += datetime.timedelta(days=1)
    print(t.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), '=', t.strftime('%a %d %b %H:%M'), CFG['timezone'])


def used():
    p = os.path.join(REPO, 'episodes.json')
    for e in (json.load(open(p)) if os.path.exists(p) else []):
        print(f"{e['date']}  {e['person']:<22} {e['title']}")


def ideas(n='5'):
    p = os.path.join(REPO, 'ideas.json'); I = [i for i in (json.load(open(p)) if os.path.exists(p) else []) if not i.get('used')]
    done = {e['person'].lower() for e in (json.load(open(os.path.join(REPO, 'episodes.json'))) if os.path.exists(os.path.join(REPO, 'episodes.json')) else [])[-5:]}
    I = [i for i in I if i.get('person', '').lower() not in done] or I
    print(f'{len(I)} unused ideas in the bank' + ('  (LOW: add 10-20 more with idea-add)' if len(I) < 4 else ''))
    for i in I[:int(n)]:
        print(f"- {i['person']}: {i['title']}  | {i.get('why', '')}  | proof: {i.get('proof', '?')}")


def idea_add(f):
    p = os.path.join(REPO, 'ideas.json'); I = json.load(open(p)) if os.path.exists(p) else []
    have = {(i['person'].lower(), i['title'].lower()) for i in I}; new = [i for i in json.load(open(f)) if (i['person'].lower(), i['title'].lower()) not in have]
    json.dump(I + new, open(p, 'w'), indent=1); print(f'added {len(new)} ideas ({len(I) + len(new)} in the bank)')
    sh(['git', '-C', REPO, 'add', 'ideas.json'])


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit()
    cmd, args = a[0], a[1:]
    if cmd == 'voice' and '--target' in args:
        i = args.index('--target'); target = args[i + 1]; args = args[:i] + args[i + 2:]; voice(*args, target=target)
    else:
        {'setup': setup, 'new': new, 'voice': voice, 'build': build, 'sheet': sheet, 'frames': frames, 'render': render, 'thumb': thumb,
         'ship': ship, 'log': log, 'next8am': next8am, 'used': used,
         'cues': cues, 'lint': lint, 'pack': pack, 'ideas': ideas, 'idea-add': idea_add}[cmd](*args)
