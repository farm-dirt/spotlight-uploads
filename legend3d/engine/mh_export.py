from mh_build import *
from mh_clay import subdiv
import time
OUT=3.75/1.7175
MANF=json.load(open('mesh/man5.json')) if os.path.exists('mesh/man5.json') else {}
def save5(n,v,N,t,ex,g0,info=None):
    A=np.concatenate([(v-[0,g0,0])*OUT,N,ex],1).astype(np.float32); A.tofile(f'mesh/{n}.v5'); t.astype(np.uint32).tofile(f'mesh/{n}.i5'); MANF[n]=dict(stride=A.shape[1],**(info or {}))
def st(a,b,x): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def person(tag,look,posef,cloth,cache=None):
    m=Man(look); pose=posef(m); G=m.fk(pose); P=m.skin(G,m.V,Wm); B=P[bu]
    ee={s:grp(f'helper-{s}-eye') for s in 'lr'}; ec={s:(m.V[i].min(0)+m.V[i].max(0))/2 for s,i in ee.items()}; er=float(np.mean([np.ptp(m.V[i][:,1])/2 for i in ee.values()]))
    # head units: eye at (.262,.045), chin at -1
    eyc=(ec['l'][1]+ec['r'][1])/2; ex_=abs(ec['l'][0]-ec['r'][0])/2; zf_=ec['l'][2]; mid=m.V[bu][(np.abs(m.V[bu][:,0])<.006)&(m.V[bu][:,2]>zf_-.02)&(m.V[bu][:,1]>eyc-.14)&(m.V[bu][:,1]<eyc)]; cy=mid[:,1].min(); lips=[target(f'mouth/mouth-{q}lip-volume-incr') for q in('upper','lower')]
    lm=np.zeros(len(V0)); 
    for i,d in lips: q=np.linalg.norm(d,axis=1); lm[i]=np.maximum(lm[i],q/q.max())
    li=np.where(lm>.5)[0]; my=m.V[li][:,1].mean(); su=1.045/(eyc-cy); print('eye',ec,er,'chin',cy,'mouth',my)
    x=m.V; h=np.zeros_like(x); h[:,0]=x[:,0]*.262/ex_; ys=[cy-.3,cy,my,eyc,eyc+.3]; h[:,1]=np.interp(x[:,1],ys,[-1-.3*su,-1,-.535,.045,.045+.3*su]); zf=x[bu][(np.abs(x[bu][:,0])<.012)&(np.abs(x[bu][:,1]-eyc-.03)<.01)][:,2].max(); h[:,2]=.70+(x[:,2]-zf)*su
    ex=np.concatenate([x,h,np.stack([lm,Wm[:,BN.index('head')],Wm[:,[BN.index(b) for b in BN if b.startswith(('head','jaw','oris','oculi','orbic','levator','risor','tempor','special','neck'))]].sum(1)],1)],1)[bu]
    v,N,t,fs,X=sub(B,BF,2,ex); R=X[:,:3]; H=X[:,3:6]; lip=X[:,6]; hw=X[:,8]
    hx=np.abs(H[:,0]); hy=H[:,1]; hz=H[:,2]
    _e=np.zeros(len(V0)); _i,_d=target('ears/l-ear-scale-incr'); _q=np.linalg.norm(_d,axis=1); _i=_i[_q>.25*_q.max()]; ze=float(h[_i][:,2].mean()); print('ear',ze,h[_i].min(0),h[_i].max(0))
    l=np.interp(hx,[0,.05,.20,.30,.38,.48,.56,.64],BEARD_TOP); lipm=st(.25,.55,lip)
    beard=st(.03,-.03,hy-l)*st(ze+.02,ze+.14,hz)*st(-1.10,-.97,hy)*st(0.,.14,hz+.55*(hy+.95))*(1-st(.06,.22,lip))*(hw>.5); beard*=np.where(hx>.3,1-.75*st(.40,.56,hx)*st(-.75,-.45,hy),1)
    bc=.168+.05*(hx-.10)-.8*np.maximum(0,hx-.34)**1.5; bh=.027*(1-.5*st(.27,.50,hx)); brow=st(1.,.55,np.abs(hy-bc)/bh)*st(.085,.13,hx)*st(.52,.46,hx)*(hz>.2)
    hl=np.interp(hz-ze,[-1.1,-.75,-.50,-.26,-.12,.02,.10,.17,.25,.40,.60,.76,.86],HAIRLINE)
    ear=np.zeros(len(V0)); 
    for s in 'lr':
        i,d=target(f'ears/{s}-ear-scale-incr'); qn=np.linalg.norm(d,axis=1); ear[i]=st(.15,.35,qn/qn.max())
    _,_,_,_,E_=sub(B,BF,2,np.stack([ear]*3,1)[bu]); er_=E_[:,0]
    hl=hl+TEMPLES*st(.10,.30,hx)*st(.48,.36,hx)*st(.30,.50,hz)
    hair=st(-.05,.04,hy-hl+.022*np.sin(H[:,0]*23)+.014*np.sin(H[:,0]*51+1))*(hw>.5)*(1-st(.2,.4,er_)*st(.20,.10,hy))
    hair*=1-st(.10,.04,hy)*st(-.44,-.38,hz)*st(.0,-.06,hz)
    # skin colour
    lin=lambda c:np.array([((int(c[i:i+2],16)/255)**2.2) for i in(1,3,5)])
    skin=lin(SKIN); C=np.tile(skin,(len(v),1)); q=np.stack([hx,hy,hz],1)
    red=np.clip(.50*st(.20,0,np.linalg.norm(q-[0,-.24,.86],axis=1))+.45*st(.30,.02,np.linalg.norm(q-[.36,-.18,.48],axis=1))+.45*er_*(hw>.5),0,1); C*=1-red[:,None]*np.array([.02,.24,.28])
    mixc=lambda C,c,w:C*(1-w[:,None])+np.array(c)*w[:,None]
    C=mixc(C,skin*np.array([.80,.46,.44]),lipm*.75); 
    if 1: C=mixc(C,BEARD_SKIN,beard*(.60 if BEARD>.1 else 2.5*STUBBLE))
    C=mixc(C,HAIR_SKIN,brow*.45); C=mixc(C,HAIR_SKIN,hair*.90)
    M=np.stack([hair,beard*(BEARD>.02),brow],1); ao=np.ones(len(v))
    # hide skin under clothes
    g0=0
    cl={}
    if cloth=='sim':
        if cache and os.path.exists(cache): z=np.load(cache,allow_pickle=True); g=z['g'].item(); o=z['o'].item()
        else:
            g=garments(m); tt=time.time(); o=simulate(m,g,pose); V_,F_,X_=g['collar']; o['collar']=m.skin(G,V_,weights_for(m,X_)); print('sim',time.time()-tt); np.savez(cache,g=g,o=o)
    else:
        g=garments(m); o={k:m.skin(G,V,weights_for(m,X0)) for k,(V,F,X0) in g.items()}
    # boots: hull loft around each foot
    bt=[]
    foot=[i for i,b in enumerate(BN) if b.startswith(('foot','toe'))]
    for S in 'LR':
        sel=(Wm[bu][:,[i for i in foot if BN[i].endswith(S)]].sum(1)>.3)&(m.V[bu][:,1]<.105); F=m.V[bu][sel]; z0,z1=F[:,2].min(),F[:,2].max(); nz,na=34,44; rings=[]
        ang=np.linspace(0,2*np.pi,na,endpoint=False); dirs=np.stack([np.cos(ang),np.sin(ang)],1)
        for k in range(nz):
            u=k/(nz-1); u=.5-.5*np.cos(np.pi*u); zc=z0+(z1-z0)*u; w=.016; q=F[np.abs(F[:,2]-zc)<w]; 
            if len(q)<6: q=F[np.argsort(np.abs(F[:,2]-zc))[:14]]
            c=(q[:,:2].min(0)+q[:,:2].max(0))/2; hv=q[ConvexHull(q[:,:2]).vertices][:,:2]-c; sup=(dirs@hv.T).max(1); rings.append((c,sup))
        c=np.array([r[0] for r in rings]); sp=np.array([r[1] for r in rings])
        for _ in range(3): sp[1:-1]=(sp[:-2]+2*sp[1:-1]+sp[2:])/4; c[1:-1]=(c[:-2]+2*c[1:-1]+c[2:])/4; sp=(np.roll(sp,1,1)+2*sp+np.roll(sp,-1,1))/4
        Vb=[];Xb=[]
        for k in range(nz):
            u=.5-.5*np.cos(np.pi*k/(nz-1)); e=np.sqrt(max(0.,1-(2*u-1)**12)); zc=z0-.007+(z1-z0+.016)*u
            rr=sp[k]; dr=(np.roll(rr,-1)-np.roll(rr,1))/(2*2*np.pi/na); pts=np.stack([rr*np.cos(ang)-dr*np.sin(ang),rr*np.sin(ang)+dr*np.cos(ang)],1)+dirs*.0065
            pts=c[k]+pts*(.25+.75*e); pts[:,1]=np.maximum(pts[:,1],-.010)
            for p in pts: Vb.append([p[0],p[1],zc]);Xb.append([p[0]-F[:,0].mean(),p[1],(zc-z0)/(z1-z0)])
        Fb=[[k*na+j,k*na+(j+1)%na,(k+1)*na+(j+1)%na,(k+1)*na+j] for k in range(nz-1) for j in range(na)]+[[j for j in range(na)][::-1],[(nz-1)*na+j for j in range(na)]]
        Vb=np.array(Vb);Xb=np.array(Xb); 
        for sx,sz in():
            cc=np.array([F[:,0].mean()+sx,-.006,z0+(z1-z0)*sz]); b0=len(Vb); rg=[(.0085,.0),(.0065,-.011)]
            R_=np.array([[cc[0]+r*np.cos(a),cc[1]+d,cc[2]+r*np.sin(a)] for r,d in rg for a in np.linspace(0,2*np.pi,10,endpoint=False)]); Vb=np.concatenate([Vb,R_]); Xb=np.concatenate([Xb,np.tile([0,-.05,0],(20,1))]); Fb+=[[b0+j,b0+10+j,b0+10+(j+1)%10,b0+(j+1)%10] for j in range(10)]+[[b0+10+j for j in range(10)]]
        g4=G[BN.index('foot.'+S)]; vv,NN,tt_,_,XX=sub(Vb@g4[:3,:3].T+g4[:3,3],Fb,1,Xb); 
        cen=vv.mean(0); fnm=np.einsum('ij,ij->i',NN,vv-cen).mean(); 
        if fnm<0: NN=-NN; tt_=tt_[:,::-1]
        bt.append((vv,NN,tt_,XX))
    g0=min(b[0][:,1].min() for b in bt)+.004
    n0=len(bt[0][0]); save5(tag+'_boots',np.concatenate([bt[0][0],bt[1][0]]),np.concatenate([bt[0][1],bt[1][1]]),np.concatenate([bt[0][2],bt[1][2]+n0]),np.concatenate([bt[0][3],bt[1][3]]),g0)
    head4=G[BN.index('head')]; eyes=[((head4[:3,:3]@ec[s]+head4[:3,3]-[0,g0,0])*OUT).tolist() for s in('r','l')]
    arms={s:[m.hd['upperarm01.'+s].tolist(),m.hd['lowerarm01.'+s].tolist()] for s in 'LR'}
    save5(tag+'_skin',v,N,t,np.concatenate([R,H,C,M],1),g0,dict(eyes=eyes,er=er*OUT,headR=head4[:3,:3].ravel().tolist(),us=OUT/su,arms=arms,neck=m.hd['neck01'].tolist(),wrist=m.hd['wrist.L'].tolist(),foot=m.hd['foot.L'].tolist(),knee=m.hd['lowerleg01.L'].tolist(),sl=SLEEVES,pa=PANTS,beard=BEARD,hip=m.hd['upperleg01.L'].tolist()))
    from mathutils.bvhtree import BVHTree
    if 'shirt' in o:   # shirt always hangs outside the shorts
        sv=o['shorts']; sf=g['shorts'][1]; bv=BVHTree.FromPolygons([tuple(map(float,x)) for x in sv],[tuple(f) for f in sf]); so=o['shirt'].copy(); X0=g['shirt'][2]; hy0=m.hd['upperleg01.L'][1]; ctr=sv[X0.shape[0] and np.argsort(-g['shorts'][2][:,1])[:200]].mean(0)
        for it in range(3):
            D_=np.zeros_like(so)
            for i in np.where(X0[:,1]<hy0+.12)[0]:
                c,nn,_,dd=bv.find_nearest(Vector(so[i]))
                if c is None or dd>.06: continue
                nn=np.array(nn); out_=np.array(c)-ctr; out_[1]=0
                if nn@out_<0: nn=-nn
                sd=(so[i]-np.array(c))@nn
                if sd<.011: D_[i]=nn*(.011-sd)
            so=so+D_
        lk=X0[:,1]>hy0+.14; o['shirt']=lap(so,g['shirt'][1],2,lock=lk,k=.4)
    for k in o:
        V,F,X0=g[k]; bd=X0; vv,NN,tt_,_,XX=sub(o[k],F,1,X0); save5(f'{tag}_{k}',vv,NN,tt_,XX,g0)
    # socks from the lower leg
    ky=m.hd['lowerleg01.L'][1]; R0=m.V[bu]; v1,N1,t1,f1_,X1=sub(R0,BF,1,R0); ay_=m.hd['foot.L'][1]
    ti=cKDTree(R0).query(X1)[1]; off=.0035+.004*st(ky-.085,ky-.062,X1[:,1])+.0012*np.sin(X1[:,1]*900)*st(ky-.10,ky-.085,X1[:,1]); so=v1+N1*off[:,None]
    al=lambda P:np.ones(len(P),bool); sv,sf,sx=cut(so,f1_,[(np.array([0,ky-.040,0]),np.array([0,1.,0]),al),(np.array([0,.055,0]),np.array([0,-1.,0]),al)],np.concatenate([X1],1))
    sk=m.skin(G,sv,weights_for(m,sx)); vv,NN,tt_,_,XX=sub(sk,sf,1,sx); save5(tag+'_socks',vv,NN,tt_,XX,g0)
    dl=np.zeros_like(m.V)
    for s_ in('left','right'):
        i_,d_=target(E+f'eye-{s_}-closure'); dl[i_]+=d_*.1; i_,d_=target(E+f'eye-{s_}-opened-up'); dl[i_]-=d_*.1*.48
    dl=(dl@head4[:3,:3].T)[bu]; vb=sub(B+dl,BF,2)[0]; ((vb-v)*OUT).astype(np.float32).tofile(f'mesh/{tag}_blink.f')
    hwv=np.zeros(len(V0))
    for b_ in BN:
        k_=1. if b_.startswith(('head','jaw','oris','oculi','orbic','levator','risor','tempor','special','tongue','eye')) else {'neck01':.12,'neck02':.40,'neck03':.72}.get(b_,0.)
        if k_: hwv+=Wm[:,BN.index(b_)]*k_
    print('headw bones',[b for b in BN if b.startswith('neck')]); sub(B,BF,2,np.stack([hwv]*3,1)[bu])[4][:,0].astype(np.float32).tofile(f'mesh/{tag}_hw.f')
    pj=lambda b,k:((G[BN.index(b)]@np.append(getattr(m,k)[b],1))[:3]-[0,g0,0])*OUT
    MANF[tag+'_skin'].update(pj={k:pj(b,q).tolist() for k,b,q in(('neck','neck01','hd'),('head','head','hd'),('elbR','lowerarm01.R','hd'),('wriR','wrist.R','hd'),('finR','finger2-1.R','tl'),('thR','finger1-2.R','tl'),('wriL','wrist.L','hd'),('finL','finger3-1.L','tl'),('shR','upperarm01.R','hd'))})
    json.dump(MANF,open('mesh/man5.json','w'))
ALL={**LOOK,**FACE,**SHAPE,**SMILE}
if __name__=='__main__':
    # messi = standing, paint = right arm raised in front, left hand forward
    for k,pose in (('messi',POSE_A or STAND),('paint',POSE_B or PAINT)):
        if len(sys.argv)<2 or k in sys.argv[1:]: person(k,ALL,pose,'sim',f'sim_{k}.npz')
