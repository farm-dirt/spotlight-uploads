from mh import *
import bpy,bmesh,sys
from scipy.spatial import cKDTree, ConvexHull
from mathutils import Vector
R3=np.radians
def rx(a):a=R3(a);c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a):a=R3(a);c,s=np.cos(a),np.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a):a=R3(a);c,s=np.cos(a),np.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
def axr(u,a):
    u=u/np.linalg.norm(u);a=R3(a);K=np.array([[0,-u[2],u[1]],[u[2],0,-u[0]],[-u[1],u[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
SK=json.load(open(D+'rigs/default.mhskel')); WT=json.load(open(D+'rigs/default_weights.mhw'))['weights']; BN=list(SK['bones'])
Wm=np.zeros((len(V0),len(BN)),np.float32)
for b,l in WT.items():
    for i,w in l: Wm[int(i),BN.index(b)]=w
s=Wm.sum(1,keepdims=True); Wm/=np.where(s>0,s,1); Wm[s[:,0]==0,BN.index('root')]=1
class Man:
    def __init__(s,W):
        s.V=shape(W)/10; b=sorted({i for f in BODY for i in f}); s.V-=[0,s.V[b][:,1].min(),0]; s.J={k:s.V[v].mean(0) for k,v in SK['joints'].items()}
        s.hd={b:s.J[SK['bones'][b]['head']] for b in BN}; s.tl={b:s.J[SK['bones'][b]['tail']] for b in BN}
    def fk(s,pose,k=1.):
        G={}
        def g(b):
            if b in G: return G[b]
            p=SK['bones'][b]['parent']; M=g(p) if p else np.eye(4); L=np.eye(4)
            if b in pose:
                R=np.eye(3)
                for f,a in pose[b]:
                    R=(f(a*k) if callable(f) else axr(np.asarray(f,float),a*k))@R
                L[:3,:3]=R; L[:3,3]=s.hd[b]-R@s.hd[b]
            G[b]=M@L; return G[b]
        return np.stack([g(b) for b in BN])
    def skin(s,G,P,W): 
        A=np.einsum('vb,bij->vij',W,G); return np.einsum('vij,vj->vi',A[:,:3,:3],P)+A[:,:3,3]
def curl(m,p,a):
    for S in 'LR':
        n=np.cross(m.hd['finger2-1.'+S]-m.hd['wrist.'+S],m.hd['finger5-1.'+S]-m.hd['wrist.'+S])*(1 if S=='L' else -1)
        for f in range(2,6):
            for j in range(1,4):
                b=f'finger{f}-{j}.{S}'; d=m.tl[b]-m.hd[b]; p[b]=[(np.cross(d,n)*(1),-a*(.7+.12*f))]
    return p
WALK=lambda m:curl(m,{'root':[(ry,5)],'spine03':[(ry,-5)],'spine02':[(rx,-1),(ry,-5)],'neck01':[(ry,2)],'head':[(rx,1),(ry,-9)],
 'clavicle.L':[(rz,-4)],'clavicle.R':[(rz,4)],
 'upperarm01.L':[(rz,-28),(rx,20)],'upperarm01.R':[(rz,28),(rx,-4)],'lowerarm01.L':[(rx,8),(rz,-6)],'lowerarm01.R':[(rx,0),(rz,6)],'lowerarm02.L':[(m.tl['lowerarm02.L']-m.hd['lowerarm02.L'],6)],'lowerarm02.R':[(m.tl['lowerarm02.R']-m.hd['lowerarm02.R'],-6)],
 'upperleg01.L':[(rz,-8),(rx,-18),(ry,-5)],'upperleg01.R':[(rz,8),(rx,11),(ry,5)],'lowerleg01.L':[(rx,9)],'lowerleg01.R':[(rx,21)],'foot.L':[(rx,-4)],'foot.R':[(rx,14)]},11)
STAND=lambda m:curl(m,{'root':[(ry,0)],'spine02':[(rx,-2)],'neck01':[(rx,-5)],'head':[(rx,-7),(ry,4)],'clavicle.L':[(rz,-1)],'clavicle.R':[(rz,1)],
 'upperarm01.L':[(rz,-29),(rx,3)],'upperarm01.R':[(rz,29),(rx,5)],'lowerarm01.L':[(rx,2),(rz,-9)],'lowerarm01.R':[(rx,-4),(rz,9)],'lowerarm02.L':[(m.tl['lowerarm02.L']-m.hd['lowerarm02.L'],38)],'lowerarm02.R':[(m.tl['lowerarm02.R']-m.hd['lowerarm02.R'],-38)],
 'upperleg01.L':[(rz,-6),(rx,-2)],'upperleg01.R':[(rz,6),(rx,2)],'lowerleg01.L':[(rx,3)]},15)
PAINT=lambda m:curl(m,{'root':[(ry,0)],'spine02':[(rx,4)],'neck01':[(rx,5)],'head':[(rx,3),(ry,-3)],'clavicle.L':[(rz,-2)],'clavicle.R':[(rz,2)],
 'upperarm01.L':[(rz,-27),(rx,-10)],'upperarm01.R':[(rz,25),(rx,-40)],'lowerarm01.L':[(rz,4),(rx,-74)],'lowerarm01.R':[(rz,6),(rx,-58)],'lowerarm02.L':[(m.tl['lowerarm02.L']-m.hd['lowerarm02.L'],-30)],'lowerarm02.R':[(m.tl['lowerarm02.R']-m.hd['lowerarm02.R'],-25)],
 'upperleg01.L':[(rz,-5),(rx,-9)],'upperleg01.R':[(rz,5),(rx,5)],'lowerleg01.L':[(rx,9)],'lowerleg01.R':[(rx,4)]},34)
RUN=lambda m:curl(m,{'root':[(rx,9),(ry,9)],'spine02':[(ry,-16)],'neck01':[(rx,-5)],'head':[(ry,4)],
 'upperarm01.L':[(rz,-34),(rx,46)],'upperarm01.R':[(rz,34),(rx,-40)],'lowerarm01.L':[(rx,-72)],'lowerarm01.R':[(rx,-78)],
 'upperleg01.L':[(rz,-5),(rx,-66)],'upperleg01.R':[(rz,5),(rx,22)],'lowerleg01.L':[(rx,62)],'lowerleg01.R':[(rx,72)],'foot.R':[(rx,28)]},26)
def newob(n,V,F):
    me=bpy.data.meshes.new(n); me.from_pydata([tuple(map(float,x)) for x in V],[],[list(map(int,f)) for f in F]); me.update(); o=bpy.data.objects.new(n,me); bpy.context.collection.objects.link(o); return o
def getm(me):
    n=len(me.vertices); v=np.empty(n*3,np.float32); me.vertices.foreach_get('co',v); N=np.empty(n*3,np.float32); me.vertices.foreach_get('normal',N); return v.reshape(-1,3).astype(float),N.reshape(-1,3)
def sub(V,F,lv,extra=None):
    """Catmull-Clark; extra per-vertex data is carried through by subdividing it as coordinates (linear-ish)"""
    def one(X):
        o=newob('s',X,F); m=o.modifiers.new('s','SUBSURF'); m.levels=lv; e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me=e.to_mesh(); me.calc_loop_triangles(); v,N=getm(me); t=np.empty(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('vertices',t); fs=[tuple(p.vertices) for p in me.polygons]; e.to_mesh_clear(); bpy.data.objects.remove(o); return v,N,t.reshape(-1,3),fs
    v,N,t,fs=one(V); ex=[]
    if extra is not None:
        for i in range(0,extra.shape[1],3): ex.append(one(extra[:,i:i+3])[0])
    return v,N,t,fs,(np.concatenate(ex,1) if ex else None)
def lap(V,F,it,lock=None,k=.5):
    n=len(V); A=np.concatenate([np.stack([np.array([f[i],f[(i+1)%len(f)]]) for i in range(len(f))]) for f in F]); A=np.concatenate([A,A[:,::-1]]); c=np.bincount(A[:,0],minlength=n)[:,None]; V=V.copy()
    for _ in range(it):
        S=np.stack([np.bincount(A[:,0],V[A[:,1],j],n) for j in range(3)],1)/np.maximum(c,1); W=V+k*(S-V); 
        if lock is not None: W[lock]=V[lock]
        V=W
    return V
def cut(V,F,planes,X):
    """planes: (point, normal, mask(v)->bool): remove the masked side with clean edges; X carried (linear)"""
    for p,n,mk in planes:
        bm=bmesh.new(); [bm.verts.layers.float_vector.new(f'x{i}') for i in range(X.shape[1]//3)]; L=[bm.verts.layers.float_vector[f'x{i}'] for i in range(X.shape[1]//3)]; vs=[bm.verts.new(x) for x in V]; bm.verts.ensure_lookup_table()
        for i,q in enumerate(vs):
            for j,l in enumerate(L): q[l]=X[i,3*j:3*j+3]
        for f in F: bm.faces.new([vs[i] for i in f])
        M=mk(V); fs=[f for f in bm.faces if any(M[v.index] for v in f.verts)] if vs else []
        bm.verts.index_update(); fs=[f for f in bm.faces if any(M[v.index] for v in f.verts)]; g=fs+list({e for f in fs for e in f.edges})+list({v for f in fs for v in f.verts})
        bmesh.ops.bisect_plane(bm,geom=g,dist=1e-5,plane_co=p,plane_no=n)
        bm.verts.index_update(); P=np.array([v.co for v in bm.verts]); kill=((P-p)@np.asarray(n)>1e-5)&mk(P); bmesh.ops.delete(bm,geom=[v for v,k in zip(bm.verts,kill) if k],context='VERTS')
        bm.verts.index_update(); V=np.array([v.co for v in bm.verts]); X=np.array([[c for l in L for c in v[l]] for v in bm.verts]); F=[[v.index for v in f.verts] for f in bm.faces]; bm.free()
    return V,F,X
def keep_component(V,F,X,seed):
    import scipy.sparse as sp, scipy.sparse.csgraph as cg
    e=np.array([(f[i],f[(i+1)%len(f)]) for f in F for i in range(len(f))]); n=len(V); c=cg.connected_components(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)))[1]; k=c[np.argmin(((V-seed)**2).sum(1))]; u=np.where(c==k)[0]; ix=-np.ones(n,int); ix[u]=np.arange(len(u)); return V[u],[[ix[i] for i in f] for f in F if c[f[0]]==k],X[u]
bu=sorted({i for f in BODY for i in f}); bi={a:b for b,a in enumerate(bu)}; BF=[[bi[i] for i in f] for f in BODY]
def garments(m):
    B=m.V[bu]; H=m.hd; T=m.tl; Wb=Wm[bu]
    sm=lap(B,BF,14); v,N,t,fs,ex=sub(sm,BF,1,np.concatenate([B],1)); tr=cKDTree(B)
    _,ii=tr.query(v); w=Wb[ii]
    arm=lambda P:np.abs(P[:,0])>abs(H['upperarm01.L'][0])*.86
    ay=H['upperarm01.L'][1]; hipy=H['upperleg01.L'][1]; ny=H['neck01'][1]
    up={s:(H['lowerarm01.'+s]-H['upperarm01.'+s]) for s in 'LR'}; out={}
    print('joints sh',H['upperarm01.L'],'el',H['lowerarm01.L'],'hip',H['upperleg01.L'],'knee',H['lowerleg01.L'],'neck',H['neck01'],'head',H['head'])
    # shirt
    off=.018+.008*LOOSE+.030*LOOSE*np.clip((ay-.08-v[:,1])/.28,0,1); a=np.clip((np.abs(v[:,0])-.19)/.10,0,1); off=off*(1-a)+(.030+.010*np.clip((np.abs(v[:,0])-.30)/.15,0,1))*a; nd=(v-np.array([0,ny+.014,H['neck01'][2]]))@np.array([0,.93,.37]); off=off*(1-np.exp(-np.maximum(-nd,0)/.035)*.8*(np.abs(v[:,0])<.12)); o=v+N*off[:,None]
    hem=hipy-.02-HEM; pl=[(np.array([0,hem,0]),np.array([0,-1.,0]),lambda P:np.abs(P[:,0])<abs(H['upperleg01.L'][0])+.17)]
    for s,sg in(('L',1),('R',-1)):
        if SLEEVES=='short':
            n=up[s]/np.linalg.norm(up[s]); pl.append((H['upperarm01.'+s]+up[s]*.70,n,(lambda sg:lambda P:(P[:,0]*sg>.236))(sg)))
        else:
            lo=H['wrist.'+s]-H['lowerarm01.'+s]; n=lo/np.linalg.norm(lo); pl.append((H['lowerarm01.'+s]+lo*.95,n,(lambda sg:lambda P:(P[:,0]*sg>abs(H['lowerarm01.L'][0])))(sg)))
    nk=np.array([0,ny+.014,H['neck01'][2]]); pl.append((nk,np.array([0,.93,.37]),lambda P:(np.abs(P[:,0])<.115)&(P[:,1]>ny-.09)))
    out['shirt']=keep_component(*cut(o,fs,pl,v.copy()),np.array([0,ay-.2,.2]))
    # white shirt collar that shows above the smock
    c0=np.array([0,ny+.014,H['neck01'][2]]); cn=np.array([0,.93,.37]); hh=(v-c0)@cn; oc=v+N*(.006+COLLAR_FLARE*np.clip(hh,0,.05))[:,None]
    out['collar']=keep_component(*cut(oc,fs,[(c0-cn*.020,-cn,lambda P:np.ones(len(P),bool)),(c0+cn*COLLAR,cn,lambda P:np.ones(len(P),bool))],v.copy()),c0+np.array([0,.01,.06]))
    # shorts
    y=v[:,1]; off=.010+.036*LOOSE*np.clip((hipy+.04-y)/.24,0,1); o=v+N*off[:,None]; ky=H['lowerleg01.L'][1]
    out['shorts']=keep_component(*cut(o,fs,[(np.array([0,hipy+.115,0]),np.array([0,1.,0]),lambda P:np.ones(len(P),bool)),(np.array([0,(ky+.085 if PANTS=='short' else H['foot.L'][1]-.028),0]),np.array([0,-1.,0]),lambda P:np.ones(len(P),bool))],v.copy()),np.array([0,hipy,-.2]))
    return out
def weights_for(m,R):
    tr=cKDTree(m.V[bu]); d,i=tr.query(R,k=6); w=1/(d+1e-4)**2; w/=w.sum(1,keepdims=True); return np.einsum('vk,vkb->vb',w,Wm[bu][i])
def simulate(m,gar,pose,steps=10,f1=22,f2=48):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.frame_start=1; sc.frame_end=f2; sc.render.fps=24
    Q=np.array([[1,0,0],[0,0,-1],[0,1,0]],float)  # y-up -> z-up
    B=m.V[bu]; lim=[i for i,b in enumerate(BN) if b.startswith(('wrist','finger','metac','foot','toe'))]; bad=Wm[bu][:,lim].sum(1)>.5; co=newob('col',B@Q.T,[f for f in BF if not any(bad[i] for i in f)]); co.shape_key_add(name='b')
    for k in range(1,steps+1):
        P=m.skin(m.fk(pose,k/steps),B,Wm[bu]); kb=co.shape_key_add(name=f'k{k}'); kb.data.foreach_set('co',(P@Q.T).astype(np.float32).ravel())
    for k in range(1,steps+1):
        kb=co.data.shape_keys.key_blocks[f'k{k}']; fr=lambda j:1+(f1-1)*j/steps
        for j,vv in((k-1,0),(k,1),(k+1,0)):
            if 0<=j<=steps: kb.value=vv; kb.keyframe_insert('value',frame=fr(j))
    cm=co.modifiers.new('c','COLLISION'); co.collision.thickness_outer=.005; co.collision.cloth_friction=12; co.collision.damping=.6
    obs={}
    for n,(V,F,X) in gar.items():
        if n=='collar': continue
        o=newob(n,V@Q.T,F); c=o.modifiers.new('cl','CLOTH'); s=c.settings; s.quality=9; s.mass=.22; s.tension_stiffness=22; s.compression_stiffness=18; s.shear_stiffness=8; s.bending_stiffness=.35; s.air_damping=2.5; s.tension_damping=12; s.compression_damping=12
        c.collision_settings.collision_quality=4; c.collision_settings.distance_min=.004; c.collision_settings.use_self_collision=False; c.point_cache.frame_start=1; c.point_cache.frame_end=f2
        if 1:
            g=o.vertex_groups.new(name='pin'); top=V[:,1].max(); nd=(V-np.array([0,m.hd['neck01'][1]+.014,m.hd['neck01'][2]]))@np.array([0,.93,.37]); pin=(V[:,1]>top-.02) if n=='shorts' else ((nd>-.016)&(np.abs(V[:,0])<.115)); g.add([int(i) for i in np.where(pin)[0]],1,'REPLACE'); s.vertex_group_mass='pin'
            # waist follows the body
            W=weights_for(m,X); o.shape_key_add(name='b')
            for k in range(1,steps+1):
                P=m.skin(m.fk(pose,k/steps),V,W); kb=o.shape_key_add(name=f'k{k}'); kb.data.foreach_set('co',(P@Q.T).astype(np.float32).ravel())
                for j,vv in((k-1,0),(k,1),(k+1,0)):
                    if 0<=j<=steps: kb.value=vv; kb.keyframe_insert('value',frame=1+(f1-1)*j/steps)
        obs[n]=o
    for key in bpy.data.shape_keys:
        an=key.animation_data
        if an and an.action:
            try: cur=[c for l in an.action.layers for st in l.strips for cb in st.channelbags for c in cb.fcurves]
            except Exception: cur=an.action.fcurves
            for c in cur:
                for p in c.keyframe_points: p.interpolation='LINEAR'
    for f in range(1,f2+1): sc.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get(); out={}
    for n,o in obs.items():
        e=o.evaluated_get(dg); me=e.to_mesh(); v,_=getm(me); out[n]=v@Q; e.to_mesh_clear()
    return out
