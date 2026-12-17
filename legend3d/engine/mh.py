"""MakeHuman (CC0) base -> shaped, posed, subdivided meshes."""
import numpy as np, json, os, glob
D=os.path.expanduser('~/mh/makehuman/makehuman/data/'); T=D+'targets/'
def load():
    V=[];F=[];FG=[];UV=[];g=None
    for l in open(D+'3dobjs/base.obj'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): g=l.split()[1]
        elif l.startswith('f '): F.append([int(x.split('/')[0])-1 for x in l.split()[1:]]);FG.append(g)
    return np.array(V),F,np.array(FG)
V0,FACES,FG=load()
_c={}
def target(n):
    if n not in _c:
        p=T+n+'.target'; a=[l.split() for l in open(p) if l.strip() and l[0]!='#']; _c[n]=(np.array([int(x[0]) for x in a],int),np.array([[float(y) for y in x[1:4]] for x in a],float).reshape(-1,3))
    return _c[n]
def shape(W):
    V=V0.copy()
    for n,w in W.items():
        if w: i,d=target(n); V[i]+=w*d
    return V
def both(W):
    o={}
    for k,w in W.items():
        if '*' in k: o[k.replace('*','l')]=w; o[k.replace('*','r')]=w
        else: o[k]=w
    return o
BODY=[f for f,g in zip(FACES,FG) if g=='body']
def grp(n): return sorted({i for f,g in zip(FACES,FG) if g==n for i in f})
m='macrodetails/'; E='expression/units/caucasian/'
from person import *
LOOK,FACE,SHAPE,SMILE=both(LOOK),both(FACE),both(SHAPE),both(SMILE)
