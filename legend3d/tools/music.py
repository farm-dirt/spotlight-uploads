#!/usr/bin/env python3
"""Original soft piano + warm strings from sound.json moods. usage: music.py EPISODE_DIR SECONDS SEED  -> music.wav
moods: lonely (sad, slow) | tense (low, pulsing) | warm (hope) | quiet (almost nothing) | big (the great moment) | end (warm goodbye)"""
import numpy as np, wave, json, sys, zlib
from scipy.signal import fftconvolve, butter, sosfilt
d,D,seed=sys.argv[1],float(sys.argv[2]),zlib.crc32(sys.argv[3].encode()); S=json.load(open(d+'/sound.json'))
R=44100; N=int(R*D); L=np.zeros(N+R*9); Rr=L.copy(); rng=np.random.default_rng(seed); KEY=[0,-2,2,-4,3,-1][seed%6]; VAR=(seed//7)%3
f=lambda m:440*2**((m-69)/12)
def put(x,t,g,p):
    i=int(t*R); n=min(len(x),len(L)-i)
    if n>0: L[i:i+n]+=x[:n]*g*np.cos((p+1)*np.pi/4); Rr[i:i+n]+=x[:n]*g*np.sin((p+1)*np.pi/4)
def piano(m,d=3.6,soft=1.):
    t=np.arange(int(R*d))/R; x=0
    for k in range(1,8): x=x+np.sin(2*np.pi*f(m)*k*np.sqrt(1+.0004*k*k)*t+k)*np.exp(-t*(.9+.55*k+(m-50)*.018))/k**(1.7+.6*soft)
    x*=1-np.exp(-t*140); x[-2000:]*=np.linspace(1,0,2000); return x
def pad(m,d):
    t=np.arange(int(R*d))/R; x=0
    for dt in(-.006,-.002,.003,.007):
        ph=2*np.pi*f(m)*(1+dt)*t+rng.random()*6+.0035*f(m)/5*np.sin(2*np.pi*4.6*t)
        for k in range(1,6): x=x+np.sin(k*ph)/k**2.1
    return x*np.minimum(1,t/1.5)*np.minimum(1,(d-t)/1.6)/4
def bell(m,d=4):
    t=np.arange(int(R*d))/R; return sum(a*np.sin(2*np.pi*f(m)*r*t)*np.exp(-t*q) for r,a,q in((1,1,1.2),(2.0,.35,2.0),(2.76,.22,3.2),(5.4,.08,6)))*(1-np.exp(-t*400))
Dm=(38,(53,57,62),(62,65,69,77,69,65));Bb=(34,(53,58,62),(58,65,70,74,70,65));F=(41,(53,57,60),(60,65,69,72,69,65));Cc=(36,(52,55,62),(60,64,67,74,67,64));Gm=(43,(50,58,62),(55,62,67,70,74,67));A7=(45,(52,57,61),(57,64,69,73,69,64))
Fb=(41,(53,57,60,65),(65,69,72,77,81,77));Cb=(36,(55,60,64),(64,67,72,76,79,76));Bbb=(34,(53,58,62,65),(62,65,70,74,77,70));Dj=(38,(54,57,62,66),(62,66,69,74,78,81));Am=(33,(52,57,60),(57,64,69,72,69,64))
P={'lonely':[[Dm,Bb,F,Cc],[Dm,F,Gm,A7],[Bb,Dm,Am,Cc]],'tense':[[Dm,A7,Bb,A7],[Gm,Dm,Gm,A7],[Dm,Gm,Bb,A7]],'warm':[[Bb,F,Cc,Dm],[F,Cc,Bb,F],[Gm,Bb,F,Cc]],'quiet':[[Bb,Gm]]*3,'big':[[Fb,Cb,Bbb,Fb],[Bbb,Fb,Cb,Fb],[Fb,Bbb,Cb,Fb]],'end':[[Bbb,Fb,Dj],[Bbb,Cb,Dj],[Gm,Cb,Fb]]}
G={'lonely':.85,'tense':.95,'warm':1.,'quiet':.6,'big':1.3,'end':1.1}; C=[]; M=S['mood']
for i,(t,mo) in enumerate(M):
    e=M[i+1][0] if i+1<len(M) else D+2; n=max(1,round((e-t)/4.1))
    q=P[mo][VAR]; q=q[-1:] if (mo=='end' and n==1) else q
    for k in range(n): C.append((t+(e-t)*k/n,(e-t)/n,mo,q[-1] if mo=='end' and k==n-1 else q[k%len(q)]))
for t,dd,mo,(b,p,a) in C:
    g=G[mo]; b+=KEY
    for m in p: put(pad(m+KEY,dd+1.4),max(0,t-.2),.052*g,(m-58)/22)
    put(pad(b,dd+1.2),max(0,t-.2),.075*g,0); put(piano(b,5),t,.22*g,-.1)
    if mo=='tense':
        for q in np.arange(t+.6,t+dd-.2,.6): put(piano(b+12,1.2),q,.09,-.2)
    seq=a[:2] if mo=='quiet' else a; st=dd/2 if mo=='quiet' else (.78 if mo=='tense' else [.52,.60,.46][VAR]); k=0; q=t+.02
    while q<t+dd-.25 and q<D-1.2: put(piano(seq[k%len(seq)]+KEY,3.4),q+rng.normal(0,.010),(.115 if k%len(seq) else .15)*g*(1-.10*rng.random()),(seq[k%len(seq)]-67)/26); k+=1; q+=st
for i,t in enumerate(S.get('bells',[])): put(bell((89,93,96,93,88,91,96,100)[i%8]+KEY),t,.030,rng.uniform(-.6,.6))
ir=rng.normal(size=(2,int(R*2.8)))*np.exp(-np.arange(int(R*2.8))/R*2.3); ir=sosfilt(butter(2,[180,4200],'band',fs=R,output='sos'),ir); ir/=np.sqrt((ir**2).sum(1,keepdims=True))
X=np.stack([L,Rr]); W=np.stack([fftconvolve(X[c],ir[c])[:X.shape[1]] for c in(0,1)]); X=(X*.75+W*.42)[:,:N]
X=sosfilt(butter(2,6500,fs=R,output='sos'),X); X=sosfilt(butter(2,45,'high',fs=R,output='sos'),X)
n=int(R*.25);X[:,:n]*=np.linspace(0,1,n); n=int(R*.9);X[:,-n:]*=np.linspace(1,0,n)**.7; X/=np.abs(X).max()/.85
w=wave.open(d+'/music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((X.T*32767).astype(np.int16).tobytes());w.close();print('music',D,'s key',KEY,'variant',VAR)
