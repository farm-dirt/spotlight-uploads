#!/usr/bin/env python3
"""3D legend film kit. Episode folder = ~/sd/SLUG. Read legend3d/GUIDE.md first.
  setup                install everything (run it again if it is cut off; it continues)
  new SLUG "PERSON"    folder with person.py, episode.js, script.txt, sound.json to fill in
  voice SLUG           script.txt -> voice.wav (free Adam, speed 1.0) + words with times
  face SLUG            grey head and body pictures -> face.png (fast check of person.py)
  body SLUG            skin, hair areas, cloth -> mesh/ (2 poses, about 3-4 min)
  check SLUG           rules: words, shot lengths, cues, package
  stills SLUG [t1,t2]  quick frames (default: middle of every shot) -> stills.jpg; big:t = one full size frame
  render SLUG          full 1080x1920 frames with 2 workers. Waits up to 9 min, then prints progress: run it again until it says DONE
  finish SLUG          music + voice + sounds + captions -> final.mp4
  thumb SLUG T "NAME" "LINE 1" "LINE *2*"   thumbnail from the clean frame at T
  approve SLUG         the user said yes to this video (counts the first 3)
  approvals            how many yeses so far, and whether this run must ask"""
import glob,json,math,os,re,shutil,subprocess,sys,time,wave
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));K=REPO+'/legend3d';CFG=json.load(open(REPO+'/config.json'));H=os.path.expanduser('~');SD=H+'/sd';A=sys.argv[1:]
NP=subprocess.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip();FPS=24
def sh(c,**k):return subprocess.run(c,shell=isinstance(c,str),check=True,**k)
def ep(s):
    d=f'{SD}/{s}'
    if not os.path.isdir(d):sys.exit('no folder '+d+': run new first')
    os.chdir(d);return d
def nodeenv():return dict(os.environ,NODE_PATH=NP)
def setup():
    sh('pip install --break-system-packages -q kokoro-onnx soundfile sherpa-onnx scipy numpy pillow opencv-python-headless 2>&1 | grep -v WARNING || true')
    sh('python3 -c "import bpy" 2>/dev/null || pip install --break-system-packages -q bpy 2>&1 | grep -v WARNING || true');sh('python3 -c "import bpy,scipy,kokoro_onnx,sherpa_onnx,cv2"')
    if not os.path.exists(H+'/mh/makehuman/makehuman/data/3dobjs/base.obj'):shutil.rmtree(H+'/mh/makehuman',ignore_errors=True);sh('git clone -q --depth 1 https://github.com/makehumancommunity/makehuman.git ~/mh/makehuman')
    if not os.path.isdir(H+'/pts/assets/sfx'):shutil.rmtree(H+'/pts',ignore_errors=True);sh('git clone -q --depth 1 https://github.com/farm-dirt/pastel-toon-shorts ~/pts')
    if not os.path.isdir(H+'/l3d/node_modules/three'):os.makedirs(H+'/l3d',exist_ok=True);sh('cd ~/l3d && npm init -y >/dev/null && npm i --silent three@0.187.0 >/dev/null')
    sh(f'NODE_PATH={NP} node -e "require(\'playwright\')" 2>/dev/null || npm i -g playwright')
    if not os.path.exists('/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf'):sh('apt-get install -y -q fonts-inter >/dev/null')
    print('setup ok')
def new(s,person=''):
    d=f'{SD}/{s}';os.makedirs(d+'/mesh',exist_ok=True)
    for f in glob.glob(K+'/engine/*.*'):shutil.copy(f,d)
    for f in glob.glob(K+'/template/*'):
        if not os.path.exists(d+'/'+os.path.basename(f)):shutil.copy(f,d)
    if not os.path.islink(d+'/node_modules'):os.symlink(H+'/l3d/node_modules',d+'/node_modules')
    json.dump({'slug':s,'person':person},open(d+'/episode.json','w'));print(d,'ready: person.py, episode.js, script.txt, sound.json')
def voice(s):
    ep(s);txt=open('script.txt',encoding='utf-8').read();import numpy as np;pz=[];n=0
    for m in re.finditer(r'\[pause ([\d.]+)\]|\[[^\]]*\]|\S+',txt):
        if m[1]:pz.append((n,float(m[1])))
        elif m[0][0]!='[':n+=1
    open('_spoken.txt','w').write(re.sub(r'\[[^\]]*\]','',txt));sh(['python3',K+'/tools/free_voice.py','_spoken.txt','voice0.mp3','--speed',str(CFG.get('voice_speed',1.0)),'--voice',CFG.get('voice','am_adam')]);sh(['python3',K+'/tools/timing.py','voice0.mp3','_spoken.txt','.'],stdout=subprocess.DEVNULL)
    W=json.load(open('timing.json'))['words'];sh('ffmpeg -y -v error -i voice0.mp3 -ar 44100 -ac 1 -sample_fmt s16 _v0.wav');w=wave.open('_v0.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16);cut=[]
    for i,g in pz:
        if not 0<i<len(W):continue
        lo=max(0,(W[i-1]['e']+W[i]['s'])/2-.15);q=x[int(lo*44100):int((lo+.30)*44100)].astype(float);j=min(range(0,max(1,len(q)-882),220),key=lambda a:np.abs(q[a:a+882]).sum());cut.append((lo+(j+441)/44100,g,i))
    out=[];p=0
    for c,g,_ in cut:q=int(c*44100);out+=[x[p:q],np.zeros(int(g*44100),np.int16)];p=q
    f=wave.open('voice.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(44100);f.writeframes(np.concatenate(out+[x[p:]]).tobytes());f.close()
    T=[[round(o['s']+sum(g for _,g,i in cut if i<=k),3),round(o['e']+sum(g for _,g,i in cut if i<=k),3),o['w']] for k,o in enumerate(W)]
    END=round((T[-1][1]+1.6)*FPS)/FPS;json.dump(T,open('voice.words.json','w'));m=json.load(open('episode.json'));m['END']=END;json.dump(m,open('episode.json','w'));print(f'END={END:.2f}s, {len(T)} words (wanted: 120-145 words, END 44-58 s)');print(' '.join(f'{a:.1f}:{w}' for a,_,w in T))
    print('HEARD:',open('segments.txt').read()[:1500] if os.path.exists('segments.txt') else '')
def face(s):ep(s);sh(['python3','mh_clay.py'],stdout=subprocess.DEVNULL);sh(['node','clay_shot.js','face.png@'],env=nodeenv());print(os.getcwd()+'/face.png')
def body(s):
    ep(s);os.makedirs('mesh',exist_ok=True)
    for f in glob.glob('sim_*.npz'):
        if os.path.getmtime('person.py')>os.path.getmtime(f):os.remove(f)
    r=subprocess.run(['python3','mh_export.py'],capture_output=True,text=True);print((r.stdout+r.stderr)[-900:])
    if r.returncode:sys.exit('body failed')
    print('body ok')
def build():
    m=json.load(open('episode.json'));P=[K+'/engine/src/10_core.js',K+'/engine/src/20_kit.js','episode.js',K+'/engine/src/50_frame.js'];t=[open(p).read() for p in P];E=m.get('END',8)
    open('scene.js','w').write(t[0]+t[1]+f'\nconst END={E};\n'+t[2]+'\nfor(const k in CAST)s.add(CAST[k]);\n'+t[3]);e=open('scene.js').read()
    r=subprocess.run(['node','--input-type=module','--check'],input=e,text=True,capture_output=True)
    if r.returncode:n=(t[0]+t[1]).count('\n')+2;print(re.sub(r'\[stdin\]:(\d+)',lambda x:f'episode.js line {int(x[1])-n}',r.stderr[:600]));sys.exit('episode.js has a typing error')
    return E
def shots():
    t=open('episode.js').read();t=t[t.index('const SHOTS='):];E=json.load(open('episode.json')).get('END',8);a=[float(x) for x in re.findall(r'\{\s*a:\s*([\d.]+)',t)];return a,E
def stills(s,ts=''):
    ep(s);E=build();a,_=shots();big=ts.startswith('big:')
    T=[float(x) for x in ts.replace('big:','').split(',')] if ts else [(p+q)/2 for p,q in zip(a,a[1:]+[E])];F=[min(int(t*FPS),int(E*FPS)-1) for t in T];shutil.rmtree('_st',ignore_errors=True)
    r=subprocess.run(['node','film.js','_st',','.join(map(str,F)),'4' if big else '2','1080' if big else '480']+([] if big else ['pv']),env=nodeenv(),capture_output=True,text=True);o=(r.stdout+r.stderr)
    if 'ERR' in o or r.returncode:print(o[-900:])
    from PIL import Image,ImageDraw
    if big:shutil.copy(f'_st/{F[0]:04d}.jpg','big.jpg');print(os.getcwd()+'/big.jpg');return
    n=min(6,len(F));w=300;h=533;S=Image.new('RGB',(n*w,math.ceil(len(F)/n)*h));d=ImageDraw.Draw(S)
    for i,f in enumerate(F):
        p=f'_st/{f:04d}.jpg'
        if os.path.exists(p):S.paste(Image.open(p).resize((w,h)),(i%n*w,i//n*h));d.text((i%n*w+6,i//n*h+6),f'{i+1}  {T[i]:.1f}s',fill='yellow')
    S.save('stills.jpg',quality=88);print(os.getcwd()+'/stills.jpg')
def render(s,wait='530'):
    ep(s);t0=time.time();import hashlib;E=build();N=round(E*FPS);sig=hashlib.md5(open('scene.js','rb').read()).hexdigest();old=open('fin.sig').read() if os.path.exists('fin.sig') else ''
    if old!=sig and os.path.isdir('fin') and not os.path.exists('_keep'):print('episode changed: frames start again');subprocess.run('for p in $(cat fin.pid 2>/dev/null); do kill -- -$p 2>/dev/null; done; rm -rf fin',shell=True)
    open('fin.sig','w').write(sig);os.makedirs('fin',exist_ok=True)
    def left():return [i for i in range(N) if not os.path.exists(f'fin/{i:04d}.jpg')]
    def alive(p):
        try:return open(f'/proc/{p}/stat').read().split(')')[1].split()[0]!='Z'
        except Exception:return False
    pids=[int(x) for x in open('fin.pid').read().split()] if os.path.exists('fin.pid') else []
    while True:
        L=left()
        if not L:break
        if not any(alive(p) for p in pids):
            bl=[[i for i in L if (i//20)%2==k] for k in(0,1)]
            if not bl[0] or not bl[1]:h=len(L)//2;bl=[L[:h],L[h:]]
            pids=[subprocess.Popen(['node','film.js','fin',','.join(map(str,b)),'1','1080'],env=nodeenv(),stdout=open(f'fin_w{k}.log','w'),stderr=subprocess.STDOUT,start_new_session=True).pid for k,b in enumerate(bl) if b];open('fin.pid','w').write(' '.join(map(str,pids)))
        if time.time()-t0>float(wait):print(f'{N-len(L)}/{N} frames. Run render again.');return
        time.sleep(5)
    subprocess.run('tail -n 2 fin_w*.log',shell=True);print('DONE',N,'frames')
def finish(s):
    ep(s);m=json.load(open('episode.json'));D=m['END'];S=json.load(open('sound.json'));N=len(glob.glob('fin/*.jpg'))
    if N<round(D*FPS):sys.exit('render is not complete')
    sh(['python3',K+'/tools/music.py','.',str(D),s]);A_=H+'/pts/assets/sfx';ins=['voice.wav','music.wav'];lb=['[v]','[m]']
    fc=[f"[0]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur={D},asplit=2[v][k]","[1]aresample=48000,volume=0.42[m0]","[m0][k]sidechaincompress=threshold=0.03:ratio=3.5:attack=60:release=500:makeup=1[m]"]
    for i,(n,t,d,g) in enumerate(S['cues']):ins.append(f'{A_}/{n}.mp3');fc.append(f"[{i+2}]aresample=48000,atrim=0:{d},afade=t=in:d=0.04,afade=t=out:st={max(0,d-.4):.2f}:d=0.4,volume={min(g,.14)},pan=stereo|c0=c0|c1=c0,adelay={int(t*1000)}|{int(t*1000)}[c{i}]");lb.append(f'[c{i}]')
    fc.append(''.join(lb)+f'amix=inputs={len(lb)}:normalize=0:duration=longest,atrim=0:{D},apad=whole_dur={D},alimiter=limit=0.89,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000[o]')
    sh(['ffmpeg','-v','error','-y']+sum([['-i',x] for x in ins],[])+['-filter_complex',';'.join(fc),'-map','[o]','-t',str(D),'audio.wav'])
    W=json.load(open('voice.words.json'))
    for a,b in S.get('cap_fix',[]):
        q=a.lower().split();i=0
        while i<=len(W)-len(q):
            if [w[2].lower() for w in W[i:i+len(q)]]==q:W[i:i+len(q)]=[[W[i][0],W[i+len(q)-1][1],b]]
            i+=1
    json.dump(W,open('cap.json','w'));t=open('episode.js').read();a,E=shots();cy=[re.search(r'\bcap:\s*(\d+)',x) for x in re.split(r'\{\s*a:\s*[\d.]+',t[t.index('const SHOTS='):])[1:]]
    json.dump([{'start':p,'end':q,'cap_y':int(c[1]) if c else 1080} for p,q,c in zip(a,a[1:]+[E],cy)],open('shots.json','w'))
    sh(f'ffmpeg -v error -y -framerate {FPS} -i fin/%04d.jpg -i audio.wav -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -t {D} clean.mp4');sh(['python3',K+'/tools/captions.py','clean.mp4','cap.json','final.mp4','--keys',','.join(S.get('gold',[])),'--shots','shots.json','--y','1080']);m['DUR']=D;json.dump(m,open('episode.json','w'))
    r=subprocess.run('ffmpeg -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate,duration -of csv=p=0 final.mp4; ls -la final.mp4',shell=True,capture_output=True,text=True);print(r.stdout)
    tt=[D*(i+.5)/24 for i in range(24)];sel='+'.join(f'eq(n\\,{int(x*FPS)})' for x in tt);sh(['ffmpeg','-v','error','-y','-i','final.mp4','-vf',f"select='{sel}',scale=225:-1,tile=8x3",'-fps_mode','vfr','-frames:v','1','sheet.jpg']);print(os.getcwd()+'/sheet.jpg')
def thumb(s,t,name,l1,l2):ep(s);f=t if os.path.exists(t) else f'fin/{int(float(t)*FPS):04d}.jpg';sh(['python3',K+'/tools/thumb.py',f,name,l1,l2,'thumb.png']);print(os.getcwd()+'/thumb.png')
def check(s):
    ep(s);bad=[];txt=re.sub(r'\[[^\]]*\]','',open('script.txt').read());n=len(txt.split());a,E=shots();L=[q-p for p,q in zip(a,a[1:]+[E])];S=json.load(open('sound.json'))
    if not 115<=n<=150:bad.append(f'script has {n} words, want 120-145')
    if not 42<=E<=59:bad.append(f'length {E}s, want 44-58')
    if a[0]!=0 or sorted(a)!=a:bad.append('shots must start at 0 and go up in time')
    for i,l in enumerate(L):
        if l>4.2 or l<.6:bad.append(f'shot {i+1} at {a[i]}s lasts {l:.1f}s (want 0.8-3.5)')
    if len(a)<18:bad.append(f'only {len(a)} shots, want 20-32')
    have={os.path.basename(f)[:-4] for f in glob.glob(H+'/pts/assets/sfx/*.mp3')}
    for c in S['cues']:
        if c[0] not in have:bad.append('no sound called '+c[0])
        if c[3]>.14:bad.append(f'{c[0]} at {c[1]}s is too loud ({c[3]}), max .14')
    if S['mood'][0][0]!=0:bad.append('mood must start at 0')
    if not S.get('gold'):bad.append('no gold caption words')
    if os.path.exists('package.json') and 'titles' in open('package.json').read():
        for t in json.load(open('package.json')).get('titles',[]):
            t=t if isinstance(t,str) else t.get('title','')
            if len(t)>45:bad.append(f'title too long ({len(t)}): {t}')
    print(f'{n} words, {E}s, {len(a)} shots, average {E/len(a):.1f}s');print('\n'.join('!! '+b for b in bad) or 'check ok')
AP=REPO+'/approvals.json'
def approvals(q=False):
    d=json.load(open(AP)) if os.path.exists(AP) else {'need':3,'approved':[]};n=len(d['approved'])
    if not q:print(f"{n} of {d['need']} approved.",'ASK FIRST: wait for the user\'s yes in this chat before posting.' if n<d['need'] else 'AUTO: you may schedule this one without asking, if the safety gate passes.')
    return d
def approve(s):
    subprocess.run(['git','-C',REPO,'pull','-q','--rebase','--autostash','origin','main']);d=approvals(True)
    if s not in d['approved']:d['approved'].append(s)
    json.dump(d,open(AP,'w'),indent=1);g=['git','-C',REPO];sh(g+['add','approvals.json']);sh(g+['-c','user.name=farm-dirt','-c','user.email=farm-dirt@users.noreply.github.com','commit','-qm','approved: '+s]);sh(g+['push','-q','origin','HEAD:main']);approvals()
if __name__=='__main__':
    if not A:sys.exit(__doc__)
    {'setup':setup,'new':new,'voice':voice,'face':face,'body':body,'stills':stills,'render':render,'finish':finish,'thumb':thumb,'check':check,'approve':approve,'approvals':approvals}[A[0]](*A[1:])
