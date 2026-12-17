#!/usr/bin/env python3
"""Clean "editorial" Short thumbnail (the user's approved look, Jobs thumb A).
usage: python3 thumb.py <clean_frame.png> "<NAME LABEL>" "<line 1>" "<line 2 with *gold* word>" <out.png>
- frame: 1080x1920 caption-free engine frame (tools/clean_frames.js), face big in the lower 2/3.
- label: small spaced caps, e.g. "STEVE JOBS" (always the famous person's name; if the
  picture does not show them, use "THE <NAME> HABIT"/"<NAME>'S SECRET").
- lines: sentence case, 2-3 words each, ends with a period. Wrap ONE word in *stars* -> gold.
"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D='/usr/share/fonts/opentype/inter/'
BLK=D+'InterDisplay-Black.otf'; SB=D+'Inter-SemiBold.otf'
W=(250,248,244); AMB=(245,178,60)
src,label,l1,l2,out=sys.argv[1:6]
im=Image.open(src).convert('RGB').resize((1080,1920))
g=Image.new('L',im.size,0); gd=ImageDraw.Draw(g)
for y in range(900): gd.line([(0,y),(1080,y)],fill=int(215*(1-y/900)))
im=Image.composite(Image.new('RGB',im.size,(8,10,18)),im,g)
d=ImageDraw.Draw(im)
f=ImageFont.truetype(SB,44); ws=[d.textlength(c,font=f) for c in label]; tw=sum(ws)+10*(len(label)-1); x=540-tw/2
for c,w in zip(label,ws): d.text((x,150),c,font=f,fill=W); x+=w+10
d.rectangle([500,228,580,234],fill=AMB)
F=ImageFont.truetype(BLK,150)
def parts(s):
    out=[];gold=False
    for i,seg in enumerate(s.split('*')):
        if seg: out.append((seg,AMB if i%2 else W))
    return out
def line(ps,y,track=-4):
    global im
    d=ImageDraw.Draw(im); tw=sum(d.textlength(c,font=F)+track for t,_ in ps for c in t)-track
    while tw>1000: raise SystemExit('line too long: shorten it')
    x0=540-tw/2; sh=Image.new('L',im.size,0); sd=ImageDraw.Draw(sh); x=x0
    for t,_ in ps:
        for c in t: sd.text((x,y+6),c,font=F,fill=170); x+=d.textlength(c,font=F)+track
    im.paste(Image.new('RGB',im.size,(0,0,0)),(0,0),sh.filter(ImageFilter.GaussianBlur(14)))
    d=ImageDraw.Draw(im); x=x0
    for t,col in ps:
        for c in t: d.text((x,y),c,font=F,fill=col); x+=d.textlength(c,font=F)+track
line(parts(l1),280); line(parts(l2),450)
im.save(out); print('saved',out)
