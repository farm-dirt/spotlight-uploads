from mh import *
import bpy,sys
def subdiv(V,F,lv):
    bpy.ops.wm.read_factory_settings(use_empty=True); me=bpy.data.meshes.new('m'); me.from_pydata([tuple(x) for x in V],[],F); ob=bpy.data.objects.new('m',me); bpy.context.collection.objects.link(ob)
    md=ob.modifiers.new('s','SUBSURF'); md.levels=lv; e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles()
    n=len(e.vertices); v=np.empty(n*3,np.float32); e.vertices.foreach_get('co',v); N=np.empty(n*3,np.float32); e.vertices.foreach_get('normal',N); t=np.empty(len(e.loop_triangles)*3,np.int32); e.loop_triangles.foreach_get('vertices',t)
    return v.reshape(-1,3),N.reshape(-1,3),t.reshape(-1,3)
if __name__=='__main__':
    V=shape({**LOOK,**FACE,**SHAPE,**SMILE}); u=sorted({i for f in BODY for i in f}); ix={a:b for b,a in enumerate(u)}
    ey=[f for f,g in zip(FACES,FG) if g in('helper-l-eye','helper-r-eye')]
    allf=BODY+ey; u=sorted({i for f in allf for i in f}); ix={a:b for b,a in enumerate(u)}
    v,n,t=subdiv(V[u],[[ix[i] for i in f] for f in allf],2); P=V[sorted({i for f in BODY for i in f})]
    lo,hi=P[:,1].min(),P[:,1].max(); v=(v-[0,lo,0])*3.75/(hi-lo); print('height dm',hi-lo,len(v))
    v=v.astype(np.float32);v.tofile('mesh/clay_v.bin');n.tofile('mesh/clay_n.bin');t.astype(np.uint32).tofile('mesh/clay_t.bin')
