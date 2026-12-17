import * as THREE from 'three';
import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE};
const C=h=>new THREE.Color(h);
let seed=7; export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}; export const rr=(a,b)=>a+(b-a)*rnd();
export const man=await fetch('mesh/man.json').then(r=>r.ok?r.json():{});
const cache={};
export async function mesh(n){ if(cache[n])return cache[n];
  const b=await (await fetch('mesh/'+n+'.bin')).arrayBuffer(),[nv,nt]=man[n],g=new THREE.BufferGeometry();let o=0;
  const f=(k,s)=>{g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(b,o,nv*s),s));o+=nv*s*4};
  f('position',3);f('normal',3);f('uv',2);g.setIndex(new THREE.BufferAttribute(new Uint32Array(b,o,nt*3),1));return cache[n]=g}
// ---------- materials: matte clay, real knit, combed hair. One patch adds fine surface relief.
const NOISE=`varying vec3 vOb; varying vec2 vU;float h1(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*ns(p)+.3*ns(p*2.1)+.2*ns(p*4.3);}
// rough stone blocks: x = height of the stone, y = random number per stone, z = mortar (1 = stone)
vec3 blk(vec2 q,vec2 s){q+=.075*vec2(ns(vec3(q*2.9,1.)),ns(vec3(q*2.9,9.)))+.018*vec2(ns(vec3(q*13.,1.)),ns(vec3(q*13.,9.)));float r=floor(q.y/s.y);float hr=h1(vec2(r,3.));float wd=s.x*(.75+.6*hr);float x=q.x/wd+hr*7.;vec2 id=vec2(floor(x),r);vec2 f=vec2(fract(x)*wd,fract(q.y/s.y)*s.y);vec2 e=min(f,vec2(wd,s.y)-f);float d=min(e.x,e.y);float m=smoothstep(.002,.040,d);return vec3(m*(.7+.5*h1(id+5.)),h1(id),m);}
float pls(vec3 p,float s){return smoothstep(.50,.535,fb(p*.62+s)+.10*fb(p*3.1)-.05+.16*smoothstep(.2,2.2,p.y)-.10);}
float wal(vec3 p,float s){float k=pls(p,s);return mix(.040*blk(p.xy,vec2(.66,.34)).x+.016*fb(p*4.)+.022*fb(p*9.),.075+.012*fb(p*3.)+.004*fb(p*22.),k);}`;
export function mat(col,o={}){const {bump='0.',color='',glow='',uni={},...p}=o;
  const m=new THREE.MeshPhysicalMaterial({color:col,roughness:.6,...p});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);const ud=Object.keys(uni).map(k=>`uniform ${uni[k].value.isTexture?'sampler2D':'float'} ${k};`).join('');
    s.vertexShader='varying vec3 vOb; varying vec2 vU;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOb=position; vU=uv;');
    s.fragmentShader=ud+NOISE+`float hgt(vec3 p){return ${bump};}\n`+s.fragmentShader
     .replace('#include <color_fragment>','#include <color_fragment>\n'+color)
     .replace('#include <normal_fragment_maps>',`{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float h=hgt(vOb);vec2 dh=vec2(hgt(vOb+dFdx(vOb))-h,hgt(vOb+dFdy(vOb))-h);
       vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);de*=float(gl_FrontFacing)*2.-1.;vec3 g=sign(de)*(dh.x*r1+dh.y*r2);normal=normalize(abs(de)*normal-g);}`)
     .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+glow)};
  m.customProgramCacheKey=()=>bump+color+glow+Object.keys(uni);return m}
export const skinM=(c,red='#c8503a')=>mat(c,{roughness:.56,sheen:.5,sheenRoughness:.5,sheenColor:C('#ff9a6a'),bump:'.0016*fb(p*15.)+.0004*ns(p*70.)',
  color:`{float k=smoothstep(.2,.0,length((vOb-vec3(sign(vOb.x)*.31,-.10,.47))*vec3(1.,1.15,1.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${C(red).toArray().map(x=>x.toFixed(3))}),k*.30);}`});
export const limbM=c=>mat(c,{roughness:.56,sheen:.5,sheenRoughness:.5,sheenColor:C('#ff9a6a'),bump:'.0016*fb(p*15.)+.0004*ns(p*70.)'});
const ST='ns(vec3(p.x*7.,(p.y-.45*p.x)*64.,p.z*64.))',ST2=ST.replace(/p\./g,'vOb.');
export const hairM=c=>mat(c,{roughness:.78,specularIntensity:.55,sheen:.6,sheenRoughness:.5,sheenColor:C(c).lerp(C('#e09a5c'),.45),bump:'.0030*'+ST,color:'diffuseColor.rgb*=.74+.5*'+ST2+';'});
const KNIT='.0003*(sin(p.x*380.+1.6*sin(p.y*340.))*.5+.5)*(sin(p.y*340.)*.5+.5)+.004*fb(p*7.)';
export const clothM=(c,o={})=>mat(c,{roughness:.86,sheen:.7,sheenRoughness:.45,sheenColor:C('#ffffff'),side:THREE.DoubleSide,bump:KNIT,...o});
export function jersey(n,a,b,ink,striped=true){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const x=cv.getContext('2d');
  x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='900 400px "Inter Display"';x.fillText(n,256,270);x.font='900 400px "Inter Display"';x.fillText(n,768,270);
  const t=new THREE.CanvasTexture(cv);t.anisotropy=8;const v=q=>`vec3(${C(q).toArray().map(z=>z.toFixed(4))})`;
  return clothM('#fff',{uni:{tN:{value:t}},color:`{float back=step(5.,vU.y);vec2 q=vec2(vU.x,vU.y-10.*back);
   float s=abs(fract(q.x/.25)-.5)*2.;float w=fwidth(q.x/.25)*2.;vec3 cc=${striped?`mix(${v(a)},${v(b)},smoothstep(.5-w,.5+w,s))`:v(a)};
   vec2 bx=back>.5?vec2(-q.x/.50+.5,(q.y+.12)/.50+.5):vec2(q.x/.26+.5,(q.y+.02)/.26+.5);
   if(bx.x>0.&&bx.x<1.&&bx.y>0.&&bx.y<1.){float m=texture2D(tN,vec2(bx.x*.5+.5*back,bx.y)).a;cc=mix(cc,${v(ink)},m);}
   {float nk=length((vOb-vec3(0.,3.06,.09))/vec3(.150,.13,.150));cc=mix(${v(a)}*.82,cc,smoothstep(1.22,1.25,nk));}diffuseColor.rgb=cc*(.93+.1*fb(vOb*9.));}`})}
// ---------- cast
const add=(g,geo,m,sh=true)=>{const o=new THREE.Mesh(geo,m);o.castShadow=sh;o.receiveShadow=true;g.add(o);return o};
const eyeM=new THREE.MeshPhysicalMaterial({color:'#1a0d08',roughness:.12,clearcoat:1,clearcoatRoughness:.04});
const lit=new THREE.MeshBasicMaterial({color:C('#fff').multiplyScalar(1.5)});
function eyes(h,o){for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*.212+(o.look||0)*.035,o.ey,o.ez-Math.abs(o.look||0)*.004);e.rotation.y=s*.30;h.add(e);
   const b=add(e,new THREE.SphereGeometry(1,40,28),eyeM,false);b.scale.set(o.ew,o.eh*(o.open??1),.035);
   const k=add(e,new THREE.SphereGeometry(1,12,10),lit,false);k.position.set(-.02-s*.0,o.eh*.42*(o.open??1),.032);k.scale.setScalar(o.ew*.27);
   if(o.lid){const l=add(e,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI*.42),o.lid,false);l.scale.set(o.ew*1.22,o.eh*1.12,.052);l.position.y=.004}}}
export async function messiHead(o={}){const h=new THREE.Group(),sk=skinM('#e0a883');
  add(h,await mesh('head'),sk);add(h,await mesh('hair'),hairM('#4a2815'));add(h,await mesh('beard'),hairM('#6e3a1c'));
  const b=add(h,await mesh('brows'),hairM('#3d2010'),false);b.position.y=o.brow||0;
  eyes(h,{ey:.055,ez:.572,ew:.062,eh:.088,...o});
  const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.105,-.288,.568),new THREE.Vector3(.005,-.342,.618),new THREE.Vector3(.12,-.266,.563));
  add(h,new THREE.TubeGeometry(cv,24,.0115,8),mat('#4a1c14',{roughness:.7}),false);return h}
export async function kidHead(o={}){const h=new THREE.Group(),sk=skinM('#e6b18c');add(h,await mesh('khead'),sk);add(h,await mesh('khair'),hairM('#54301a'));
  const b=add(h,await mesh('kbrows'),hairM('#41230f'),false);b.position.y=.02;eyes(h,{ey:.03,ez:.578,ew:.07,eh:.098,...o});
  const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.15,-.235,.545),new THREE.Vector3(.02,-.375,.625),new THREE.Vector3(.175,-.205,.532));
  add(h,new THREE.TubeGeometry(cv,24,.0155,8),mat('#5a2118',{roughness:.7}),false);return h}
export async function player(pose,o){const g=new THREE.Group(),A=async(p,m)=>add(g,await mesh(pose+'_'+p),m);
  const sk=limbM(o.skin);await A('shirt',o.shirt);await A('shorts',clothM(o.shorts,{sheen:.25}));await A('limbs',sk);await A('socks',clothM(o.socks));
  await A('boots',mat(o.boots,{roughness:.45,clearcoat:.15,clearcoatRoughness:.3}));await A('soles',mat(o.soles||'#f2efe6',{roughness:.5}));
  let h=o.head;if(!h){h=new THREE.Group();add(h,await mesh('head'),skinM(o.skin));add(h,await mesh('phair'),hairM(o.hair||'#1b1210'));const b=add(h,await mesh('brows'),hairM('#1b1210'),false);eyes(h,{ey:.055,ez:.572,ew:.062,eh:.088})}
  h.position.set(...o.hp);g.add(h);g.head=h;return g}
// ---------- world
export function grass(scene,{n,x0,x1,z0,z1,h=.16,col,w=.02,keep}){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-w,0,0,w,0,0,-w*.6,h*.55,.02,w*.6,h*.55,.02,0,h,.07],3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,.3,0,1,.3,0,1,.2,0,1,.2,0,1,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,0,0,0,.55,0,.55,0,1],2));g.setIndex([0,1,2,2,1,3,2,3,4]);
  const m=mat('#fff',{roughness:.75,side:THREE.DoubleSide,color:'diffuseColor.rgb*=.35+.85*vU.y;'});
  const I=new THREE.InstancedMesh(g,m,n),d=new THREE.Object3D(),c=C('#fff');let k=0;
  for(let i=0;i<n;i++){const x=rr(x0,x1),z=rr(z0,z1);if(keep&&!keep(x,z))continue;d.position.set(x,0,z);d.rotation.set(rr(-.35,.35),rr(0,6.3),rr(-.3,.3));const s=rr(.6,1.25);d.scale.set(s,s,s);d.updateMatrix();I.setMatrixAt(k,d.matrix);col(x,z,c);c.multiplyScalar(rr(.8,1.2));I.setColorAt(k++,c)}
  I.count=k;I.receiveShadow=true;I.frustumCulled=false;scene.add(I);return I}
export function ground(scene,color){const m=mat('#fff',{roughness:.95,color});const o=new THREE.Mesh(new THREE.PlaneGeometry(160,160),m);o.rotation.x=-Math.PI/2;o.receiveShadow=true;scene.add(o);return o}
export function glowTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
const GT=glowTex();
export function glow(scene,p,s,c,k=1){const o=new THREE.Sprite(new THREE.SpriteMaterial({map:GT,color:C(c).multiplyScalar(k),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));o.position.set(...p);o.scale.setScalar(s);scene.add(o);return o}
export function beam(scene,a,b,r0,r1,c,k){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B);
  const g=new THREE.CylinderGeometry(r0,r1,L,48,1,true);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{c:{value:C(c).multiplyScalar(k)}},
   vertexShader:'varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec2 u;varying vec3 n,v;uniform vec3 c;void main(){float e=pow(clamp(abs(dot(normalize(n),normalize(v))),0.,1.),2.2);gl_FragColor=vec4(c*e*pow(clamp(u.y,0.,1.),1.6)*smoothstep(0.,.15,u.y),1.);}'});
  const o=new THREE.Mesh(g,m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),A.clone().sub(B).normalize());scene.add(o);return o}
export function stadium(scene,{cols,lum=1,zc=-6,n=5200}){
  const gs=[new THREE.CapsuleGeometry(.26,.42,3,8),new THREE.SphereGeometry(.2,10,8).translate(0,.62,0)];
  const body=new THREE.InstancedMesh(gs[0],new THREE.MeshStandardMaterial({roughness:.9}),n),head=new THREE.InstancedMesh(gs[1],new THREE.MeshStandardMaterial({roughness:.8}),n),d=new THREE.Object3D();
  const sk=['#e0a883','#b97c55','#7d4d33','#f0c5a2'];
  for(let i=0;i<n;i++){const row=Math.floor(rnd()*26),a=rr(Math.PI*1.02,Math.PI*1.98),up=row>12?2.6:0,R=25+row*.95+up,y=2.1+row*.66+up*1.2;
    d.position.set(Math.cos(a)*R*1.1,y+rr(0,.25),zc+Math.sin(a)*R);d.rotation.y=-a-Math.PI/2;d.updateMatrix();body.setMatrixAt(i,d.matrix);head.setMatrixAt(i,d.matrix);
    body.setColorAt(i,C(cols[Math.floor(rnd()*cols.length)]).multiplyScalar(lum*rr(.5,1.1)));head.setColorAt(i,C(sk[i%4]).multiplyScalar(lum*.8))}
  scene.add(body,head);const st=new THREE.MeshStandardMaterial({color:C('#1b2740').multiplyScalar(lum),roughness:.9,side:THREE.DoubleSide});
  for(let row=0;row<26;row++){const up=row>12?2.6:0,R=25+row*.95+up;const g=new THREE.CylinderGeometry(R,R,.7,64,1,true);g.scale(1.1,1,1);const o=new THREE.Mesh(g,st);o.position.set(0,1.6+row*.66+up*1.2,zc);scene.add(o);const r=new THREE.RingGeometry(R,R+1,64);r.rotateX(-Math.PI/2);r.scale(1.1,1,1);const q=new THREE.Mesh(r,st);q.position.set(0,1.9+row*.66+up*1.2,zc);scene.add(q)}
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(24.4,24.4,1.6,64,1,true).scale(1.1,1,1),new THREE.MeshStandardMaterial({color:C('#22406e').multiplyScalar(lum),side:THREE.DoubleSide}));wall.position.set(0,.8,zc);scene.add(wall)}
export function tower(scene,x,y,z,c,k,tilt=0){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(k),fog:false});
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){const o=new THREE.Mesh(new THREE.CircleGeometry(.34,20),m);o.position.set((i-2.5)*.92,(j-1.5)*.92,.1);g.add(o)}
  const p=new THREE.Mesh(new THREE.BoxGeometry(6,4.2,.15),new THREE.MeshStandardMaterial({color:'#0c1220'}));g.add(p);g.position.set(x,y,z);g.lookAt(0,1,4);scene.add(g);return g}
export function env(renderer,list,amb){const s=new THREE.Scene();s.background=C(amb);for(const[p,w,h,c,k]of list){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(k),side:THREE.DoubleSide}));o.position.set(...p);o.lookAt(0,0,0);s.add(o)}return new THREE.PMREMGenerator(renderer).fromScene(s,.06).texture}
export function sun(scene,p,t,c,k,r=5,sz=2048){const l=new THREE.DirectionalLight(c,k);l.position.set(...p);l.target.position.set(...t);l.castShadow=true;l.shadow.mapSize.set(sz,sz);Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.5,far:60});l.shadow.bias=-.0006;l.shadow.normalBias=.035;l.shadow.radius=5;scene.add(l,l.target);return l}
export function ball(scene,x,z,r=.21){const g=new THREE.IcosahedronGeometry(r,24);const m=mat('#f6f3ea',{roughness:.45,clearcoat:.3,bump:'.0',color:`{vec3 n=normalize(vOb);float a=0.,b=0.;vec3 P[6];P[0]=normalize(vec3(0,1,1.618));P[1]=normalize(vec3(0,-1,1.618));P[2]=normalize(vec3(1,1.618,0));P[3]=normalize(vec3(-1,1.618,0));P[4]=normalize(vec3(1.618,0,1));P[5]=normalize(vec3(1.618,0,-1));for(int i=0;i<6;i++)a=max(a,abs(dot(n,P[i])));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.03,.06),smoothstep(.925,.932,a));}`});
  const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.position.set(x,r,z);o.rotation.set(.4,.5,.2);scene.add(o);return o}
// ---------- camera finish: soft corner shadow, lens blur, glow, colour
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const FC={m:{}};
export function finish(R,scene,cam,W,H,o){
  const S=o.sub||1,opt={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};
  const rt=FC.rt||=new THREE.WebGLRenderTarget(W,H,{...opt,samples:4,depthTexture:new THREE.DepthTexture(W,H,THREE.FloatType)});
  const acc=FC.acc||=new THREE.WebGLRenderTarget(W,H,{...opt,type:THREE.FloatType}),a=FC.a||=new THREE.WebGLRenderTarget(W,H,opt),b=FC.b||=new THREE.WebGLRenderTarget(W,H,opt);
  const q=FC.q||=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),qs=FC.qs||=new THREE.Scene(),qc=FC.qc||=new THREE.Camera();qs.add(q);q.frustumCulled=false;
  const pass=(fs,uni,t,bl)=>{const u_=FC.m[fs]||=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 u;'+fs,uniforms:Object.fromEntries(Object.entries(uni).map(([k,v])=>[k,{value:v}])),depthTest:false,depthWrite:false,blending:bl?THREE.AdditiveBlending:THREE.NoBlending,transparent:!!bl});for(const[k,v]of Object.entries(uni))u_.uniforms[k].value=v;q.material=u_;R.setRenderTarget(t);R.render(qs,qc)};
  R.setRenderTarget(acc);R.setClearColor(0,0);R.clear();const ac=R.autoClear;R.autoClear=false;
  for(let i=0;i<S;i++){o.step&&o.step((i+.5)/S);cam.setViewOffset(W,H,((i*.618)%1)-.5,((i*.382)%1)-.5,W,H);R.setRenderTarget(rt);R.clear();R.render(scene,cam);pass('uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(30.))*k,1.);}',{t:rt.texture,k:1/S},acc,true)}
  const D=`uniform sampler2D d;uniform mat4 pi;uniform float n,f;uniform vec2 px;float lz(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*n*f/(f+n-z*(f-n));}vec3 vp(vec2 p){float z=lz(p);vec4 q=pi*vec4(p*2.-1.,0.,1.);return q.xyz/q.w*(z/(-q.z/q.w));}`;
  const du={d:rt.depthTexture,pi:cam.projectionMatrixInverse,n:cam.near,f:cam.far,px:new THREE.Vector2(1/W,1/H)};
  pass(D+`uniform sampler2D t;uniform float ak;void main(){if(lz(u)>24.){gl_FragColor=texture2D(t,u);return;}vec3 p=vp(u);vec3 N=normalize(cross(dFdx(p),dFdy(p)));float o=0.;float rd=.34/-p.z;float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;
    for(int i=0;i<20;i++){float r=(float(i)+.5)/20.;float a=float(i)*2.4+j;vec2 s=u+vec2(cos(a),sin(a)*px.y/px.x)*rd*r;vec3 v=vp(s)-p;float l=length(v);o+=max(dot(v/max(l,1e-4),N)-.12,0.)*smoothstep(.75,.1,l);}
    o=clamp(1.-o/20.*ak,0.,1.);vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*mix(vec3(o),pow(vec3(o),vec3(.75,1.,1.1)),.6),1.);}`,{t:acc.texture,ak:o.ao??2.1,...du},a);
  pass(D+`uniform sampler2D t;uniform float fd,ap,mx;float coc(float z){return clamp(ap*abs(z-fd)/z,0.,mx);}
    void main(){float z0=lz(u);float c0=coc(z0);vec3 s=texture2D(t,u).rgb;if(c0<.7){gl_FragColor=vec4(s,1.);return;}float w=1.;float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;
    for(int i=0;i<90;i++){float r=sqrt((float(i)+.5)/90.)*mx;float a=float(i)*2.39996+j*.15;vec2 q=u+vec2(cos(a),sin(a))*r*px;float z=lz(q);float c=coc(z);if(z>z0)c=min(c,c0*1.6);float k=smoothstep(r-1.5,r+1.5,c);vec3 x=texture2D(t,q).rgb;k*=1.+min(dot(x,vec3(.33)),6.)*.5*step(2.,c);s+=x*k;w+=k;}
    gl_FragColor=vec4(s/w,1.);}`,{t:a.texture,fd:o.focus,ap:o.aperture,mx:o.maxBlur||34,...du},b);
  // glow
  const w2=W>>2,h2=H>>2,g1=FC.g1||=new THREE.WebGLRenderTarget(w2,h2,opt),g2=FC.g2||=new THREE.WebGLRenderTarget(w2,h2,opt);
  pass('uniform sampler2D t;void main(){vec3 c=texture2D(t,u).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.75,1.8,l),1.);}',{t:b.texture},g1);
  const bl=dir=>`uniform sampler2D t;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-36;i<=36;i++){float x=float(i);float k=exp(-abs(x)/11.);s+=texture2D(t,u+${dir}*x*1.3).rgb*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`;
  pass(bl(`vec2(${1/w2},0.)`),{t:g1.texture},g2);pass(bl(`vec2(0.,${1/h2})`),{t:g2.texture},g1);
  pass(`uniform sampler2D t,g;uniform float bk,ex,vg,sat;uniform vec3 sh,hi;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec3 c=texture2D(t,u).rgb+texture2D(g,u).rgb*bk;c*=ex;vec2 q=u-vec2(.5,.54);c*=1.-vg*smoothstep(.22,.85,length(q*vec2(.95,.8)));c=aces(c*.82);
   c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c+=sh*(1.-smoothstep(0.,.55,l))+hi*smoothstep(.45,1.,l);c=mix(c,c*c*(3.-2.*c),.22);c+=(h(gl_FragCoord.xy)-.5)*.028;gl_FragColor=vec4(c,1.);}`,
   {t:b.texture,g:g1.texture,bk:o.bloom??.5,ex:o.exposure??1,vg:o.vig??.75,sat:o.sat??1.08,sh:new THREE.Vector3(...(o.shadow||[0,0,0])),hi:new THREE.Vector3(...(o.high||[0,0,0]))},null)}
