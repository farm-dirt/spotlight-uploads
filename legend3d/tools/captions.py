#!/usr/bin/env python3
"""Burn word-by-word captions: white text, the key word in gold, soft shadow, no box.
usage: captions.py in.mp4 words.json out.mp4 --keys "reading,game" [--y 760] [--shots shots.json] [--size 74]
words.json = [[start,end,"word"],...] (tools/word_times.py). shots.json may give a caption height per shot: [{"start":0,"end":2.5,"cap_y":760},...]"""
import argparse, json, re, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
a=argparse.ArgumentParser(); [a.add_argument(x) for x in('src','words','out')]; a.add_argument('--keys',default=''); a.add_argument('--y',type=int,default=760); a.add_argument('--size',type=int,default=74); a.add_argument('--shots'); a=a.parse_args()
W=json.load(open(a.words)); keys={k.strip().lower() for k in a.keys.split(',') if k.strip()}; shots=json.load(open(a.shots)) if a.shots else []
f=ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf',a.size); MAXW=820      # stays clear of YouTube's right-hand buttons
norm=lambda w:re.sub(r"[^\w']",'',w).lower()
groups=[];g=[]
for w in W:
    g.append(w)
    if re.search(r'[.?!,]$',w[2]) or len(g)>=5: groups.append(g);g=[]
if g: groups.append(g)
def layer(g,n,y):
    lines=[[]]
    for i,w in enumerate(g):
        if sum(f.getlength(x[2]+' ') for _,x in lines[-1])+f.getlength(w[2])>MAXW: lines.append([])
        lines[-1].append((i,w))
    t=Image.new('RGBA',(1080,1920),(0,0,0,0));s=t.copy();d=ImageDraw.Draw(t);e=ImageDraw.Draw(s)
    for L in lines:
        x=(1080-sum(f.getlength(w[2]+' ') for _,w in L)+f.getlength(' '))/2
        for i,w in L:
            on=i<n; c=(255,200,61) if norm(w[2]) in keys and on else (255,255,255); e.text((x,y+5),w[2],font=f,fill=(0,0,0,235),stroke_width=6,stroke_fill=(0,0,0,235)); d.text((x,y),w[2],font=f,fill=c+(255 if on else 120,)); x+=f.getlength(w[2]+' ')
        y+=int(a.size*1.14)
    s=s.filter(ImageFilter.GaussianBlur(11)); o=Image.alpha_composite(Image.alpha_composite(s,s),t); q=np.asarray(o).astype(np.float32)/255; return q[...,:3]*255*q[...,3:],1-q[...,3:]
r=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=r_frame_rate','-of','csv=p=0',a.src],capture_output=True,text=True).stdout.strip(); num,den=map(int,r.split('/')); fps=num/den
i=subprocess.Popen(['ffmpeg','-v','error','-i',a.src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
o=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',r,'-i','-','-i',a.src,'-map','0:v','-map','1:a?','-c:v','libx264','-crf','16','-preset','medium','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',a.out],stdin=subprocess.PIPE)
k=0;cache=(None,None)
while True:
    b=i.stdout.read(1080*1920*3)
    if len(b)<1080*1920*3: break
    t=k/fps;k+=1;cur=None
    for j,g in enumerate(groups):
        end=groups[j+1][0][0] if j+1<len(groups) else g[-1][1]+.4
        if g[0][0]-.05<=t<min(end-.05,g[-1][1]+.6): cur=(j,sum(w[0]<=t+.03 for w in g))
    if cur:
        y=next((s['cap_y'] for s in shots if s['start']<=t<s['end'] and 'cap_y' in s),a.y); key=cur+(y,)
        if cache[0]!=key: cache=(key,layer(groups[cur[0]],cur[1],y))
        p,m=cache[1]; im=np.frombuffer(b,np.uint8).reshape(1920,1080,3); b=np.clip(im*m+p,0,255).astype(np.uint8).tobytes()
    o.stdin.write(b)
o.stdin.close();o.wait();print('captions burned ->',a.out)
