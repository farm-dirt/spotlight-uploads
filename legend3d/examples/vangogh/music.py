import numpy as np, wave
from scipy.signal import fftconvolve, butter, sosfilt
R=44100; D=51.9; N=int(R*D); L=np.zeros(N+R*6); Rr=L.copy(); rng=np.random.default_rng(4)
f=lambda m:440*2**((m-69)/12)
def put(x,t,g,p):
    i=int(t*R); L[i:i+len(x)]+=x*g*np.cos((p+1)*np.pi/4); Rr[i:i+len(x)]+=x*g*np.sin((p+1)*np.pi/4)
def piano(m,d=3.6,soft=1.):
    t=np.arange(int(R*d))/R; x=0
    for k in range(1,8): x=x+np.sin(2*np.pi*f(m)*k*np.sqrt(1+.0004*k*k)*t+k)*np.exp(-t*(.9+.55*k+ (m-50)*.018))/k**(1.7+.6*soft)
    x*=1-np.exp(-t*140); x[-2000:]*=np.linspace(1,0,2000); return x
def pad(m,d):
    t=np.arange(int(R*d))/R; x=0
    for dt in(-.006,-.002,.003,.007):
        ph=2*np.pi*f(m)*(1+dt)*t+rng.random()*6+.0035*f(m)/5*np.sin(2*np.pi*4.6*t)
        for k in range(1,6): x=x+np.sin(k*ph)/k**2.1
    e=np.minimum(1,t/1.5)*np.minimum(1,(d-t)/1.6); return x*e/4
def bell(m,d=4):
    t=np.arange(int(R*d))/R; return sum(a*np.sin(2*np.pi*f(m)*r*t)*np.exp(-t*q) for r,a,q in((1,1,1.2),(2.0,.35,2.0),(2.76,.22,3.2),(5.4,.08,6)))*(1-np.exp(-t*400))
# (start, bass, pad notes, piano pattern) : minor and lonely first, opens to major when the star comes
C=[(0,38,(53,57,64),(62,65,69,76,69,65)),(4.7,34,(53,58,62),(58,65,70,74,70,65)),(9.9,41,(53,57,60),(60,65,69,72,69,65)),(15.5,36,(52,55,62),(60,64,67,74,67,64)),
(19.3,38,(53,57,62),(62,65,69,77,69,65)),(23.2,34,(53,57,62),(58,65,69,74,69,65)),(27.9,43,(50,58,62),(55,62,67,70,74,67)),(31.8,45,(52,57,61),(57,64,69,73,69,64)),
(35.0,34,(53,58,62),(58,65)),(39.0,41,(53,57,60,65),(65,69,72,77,81,77)),(41.7,36,(55,60,64),(64,67,72,76,79,76)),(44.1,38,(53,57,62),(62,69,74)),(46.1,34,(53,58,62,65),(62,65,70,74,77,70)),(49.0,38,(54,57,62,66),(62,66,69,74,78,81))]
for i,(t,b,p,a) in enumerate(C):
    e=C[i+1][0] if i+1<len(C) else 54.5; d=e-t; big=1.25 if 39<=t<44 or t>46 else (.75 if 34<t<39 else 1)
    for m in p: put(pad(m,d+1.4),max(0,t-.2),.052*big,(m-58)/22)
    put(pad(b,d+1.2),max(0,t-.2),.075*big,0); put(piano(b,5),t,.22,-.1)
    st=.52 if len(a)>3 else d/len(a); k=0; q=t+.02
    while q<e-.25 and q<50.6: put(piano(a[k%len(a)]+(0),3.4),q+rng.normal(0,.010),(.115 if k%len(a) else .15)*big*(1-.10*rng.random()),(a[k%len(a)]-67)/26); k+=1; q+=st
for t,m in((39.0,89),(39.5,93),(40.1,96),(40.7,93),(41.75,88),(42.1,91),(42.45,96),(42.85,100),(43.3,96),(47.35,89),(47.9,94),(50.8,86),(51.2,90)): put(bell(m),t,.030,rng.uniform(-.6,.6))
ir=rng.normal(size=(2,int(R*2.8)))*np.exp(-np.arange(int(R*2.8))/R*2.3); ir=sosfilt(butter(2,[180,4200],'band',fs=R,output='sos'),ir); ir/=np.sqrt((ir**2).sum(1,keepdims=True))
X=np.stack([L,Rr]); W=np.stack([fftconvolve(X[c],ir[c])[:X.shape[1]] for c in(0,1)]); X=(X*.75+W*.42)[:,:N]
X=sosfilt(butter(2,6500,fs=R,output='sos'),X); X=sosfilt(butter(2,45,'high',fs=R,output='sos'),X)
n=int(R*.25);X[:,:n]*=np.linspace(0,1,n); n=int(R*.9);X[:,-n:]*=np.linspace(1,0,n)**.7; X/=np.abs(X).max()/.85
w=wave.open('music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((X.T*32767).astype(np.int16).tobytes());w.close()
