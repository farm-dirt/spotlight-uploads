/* ---------- episode: Why Beyonce created Sasha Fierce ---------- */
const SCENES=[
 {s:0,e:1.26,set:'stage',v:'twin',desc:'WIDE: Beyonce and a glowing gold twin of her stand side by side on a big stage'},
 {s:1.26,e:2.12,set:'stage',v:'hook',desc:'MED: Beyonce in a gold sparkle dress, low tilted camera, light flare behind her, mic up'},
 {s:2.12,e:3.52,set:'stage',v:'sasha',desc:'CU: the glowing gold twin smiles boldly, hand on hip, her name pops'},
 {s:3.52,e:5.63,set:'studio',v:'same',desc:'INS: two round portraits slide in, Beyonce and Sasha, the same face, Sasha glows gold'},
 {s:5.63,e:7.70,set:'back',v:'shy',desc:'CU: backstage in a plain sweater, Beyonce looks down shyly by a mirror with bulbs',flash:'l'},
 {s:7.70,e:8.65,set:'studio',v:'most',desc:'MED: a woman thinks, hand on chin'},
 {s:8.65,e:10.20,set:'studio',v:'born',desc:'WIDE: a spotlight on a small stage, a big gold star rises'},
 {s:10.20,e:12.06,set:'desk',v:'but',desc:'IRIS: Iris raises a finger, but'},
 {s:12.06,e:13.14,set:'back',v:'nerves',desc:'ECU: backstage, Beyonce holds the mic, worried, hands shaking, a nerves meter rises'},
 {s:13.14,e:14.34,set:'back',v:'takeover',desc:'MED: a gold light sweeps over her and the sweater turns into the sparkle dress',flash:'r'},
 {s:14.34,e:15.38,set:'back',v:'heels',desc:'INS: a pair of gold high heels pops onto the floor with sparkles'},
 {s:15.38,e:16.57,set:'stage',v:'music',desc:'WIDE: stage lights blast on, the crowd jumps, Beyonce center stage',flash:'l'},
 {s:16.57,e:18.08,set:'stage',v:'posture',desc:'MED: Beyonce stands up tall from a small slump, hand to hip'},
 {s:18.08,e:19.35,set:'stage',v:'voice',desc:'ECU: Beyonce sings into the mic, sound rings fly out'},
 {s:19.35,e:21.08,set:'desk',v:'interesting',desc:'IRIS: Iris leans in close, here is where it gets interesting'},
 {s:21.08,e:23.18,set:'studio',v:'distance',desc:'INS: a little person steps back from a mirror copy of herself, the front of a brain glows'},
 {s:23.18,e:24.73,set:'studio',v:'kid',desc:'WIDE: a small kid in a plain red cape stands proud, hands on hips, cape waves'},
 {s:24.73,e:26.00,set:'studio',v:'longer',desc:'INS: two bars for time on task grow, the pretend hero bar grows much longer'},
 {s:26.00,e:27.20,set:'studio',v:'shrink',desc:'WIDE: a big cloud named stress looms over a worried person'},
 {s:27.20,e:28.51,set:'studio',v:'shrink2',desc:'MED: the person steps back and the stress cloud shrinks small'},
 {s:28.51,e:29.82,set:'desk',v:'magic',desc:'IRIS: Iris shakes her head kindly, it is not magic'},
 {s:29.82,e:31.57,set:'studio',v:'wheels',desc:'INS: a little bike with training wheels rolls in'},
 {s:31.57,e:33.26,set:'stage',v:'merge',desc:'MED: around 2010, the gold twin glow flows into Beyonce on stage, low angle',flash:'r'},
 {s:33.26,e:35.15,set:'stage',v:'nomore',desc:'WIDE: Beyonce alone on the big stage, crowd cheering, sparkles, all the glow inside her'},
 {s:35.15,e:36.48,set:'studio',v:'freeze',desc:'MED: a viewer freezes, ice blue frost, sweat drop'},
 {s:36.48,e:38.69,set:'studio',v:'braver',desc:'WIDE: a gold braver copy of the viewer appears, the viewer stands taller and smiles'},
 {s:38.69,e:41,set:'stage',v:'end',desc:'CU: Beyonce with the mic under the spotlight, sparkles, loops to the start'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=20.28;
SHAKES.push([2.47,2],[13.45,2],[15.38,2]);

/* ---------- cast ---------- */
// Beyonce, 2008: long honey-blonde waves, gold sparkle stage dress, gold hoops
const BEY={skin:'#b9774f',cheek:.35,hair:{style:'waves',col:'#5a3418',col2:'#c98b45',col3:'#ecc27a'},outfit:{type:'sparkle',col:'#d4a63a',sleeve:'none'},earrings:'#e8c15a',browCol:'#3a2010',lip:'#8a3a30',seed:3};
const BEY_OFF=Object.assign({},BEY,{outfit:{type:'sweater',col:'#6a5a72',col2:'#4e4256'}});
const FOLK=[
 {skin:'#e8b894',hair:{style:'long',col:'#4a2a18'},browCol:'#3a2418',outfit:{type:'sweater',col:'#a0584a',col2:'#f0d8c8'},seed:7},
 {skin:'#c99070',hair:{style:'short',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
 {skin:'#8a5a3e',hair:{style:'curls',col:'#1a1210'},browCol:'#1a1210',outfit:{type:'tee',col:'#c9a24a',col2:'#f0e0b0'},seed:11},
];
const KID={skin:'#d9a07a',hair:{style:'short',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'tee',col:'#3a5a9a',col2:'#e0e8f8'},seed:13};
const BL_P=[0.7,2.9,5.2,7.6,12.0,15.2,19.1,24.2,27.4,32.4,35.6,39.4];
/* ---------- helpers ---------- */
function farPass(draw){draw(bgC.getContext('2d'));ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#05070f';ctx.fillRect(0,0,1080,1920);
 const close=cl((CAM.s-1)/1.5);ctx.filter=`blur(${(2+close*8).toFixed(1)}px)`;ctx.drawImage(bgC,0,0);ctx.filter='none';camT(ctx,1);C=ctx}
function groundShadow(x,y,w){ctx.save();ctx.filter='blur(5px)';ctx.fillStyle='rgba(10,6,14,.45)';ctx.beginPath();ctx.ellipse(x,y,w,w*.16,0,0,TAU);ctx.fill();ctx.restore()}
function legs(t,x,y,s,o={}){const ph=o.ph??t*7.30,amp=o.amp??0,hip=y+146*s,len=96*s,sc=o.shoe||'#f0f0f0';
 const L=[];for(const sd of [-1,1]){const a=sd<0?ph:ph+Math.PI,fx=x+sd*15*s+Math.sin(a)*22*s*amp,lift=Math.max(0,Math.cos(a))*11*s*amp;L.push([sd,fx,hip+len-lift,lift])}
 L.sort((a,b)=>b[3]-a[3]);
 for(const [sd,fx,fy] of L){const p=new Path2D();cap(p,x+sd*15*s,hip,fx,fy,19*s,15*s);
  const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#1a2238');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#5a6a98');C.fillStyle=g;C.fill(p);
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.32*s)}}
function backGlow(x,y,r,col='255,214,150',a=.55){if(r<=0)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function flare(x,y,a,t){ctx.save();ctx.globalCompositeOperation='screen';const p=.85+.15*Math.sin(t*3);const g=ctx.createRadialGradient(x,y,1,x,y,70*p);g.addColorStop(0,`rgba(255,240,210,${.5*a})`);g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);
 ctx.fillStyle=`rgba(255,235,200,${.25*a})`;ctx.fillRect(x-120*p,y-1.5,240*p,3);ctx.restore()}
function sparkles(t,x,y,w,h,n,col){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const px=x+((i*97)%w),py=y+((i*53)%h)-((t*20+i*7)%h)*.3,a=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillStyle=`rgba(${col||'255,240,200'},${a*.8})`;ctx.beginPath();ctx.arc(px,py,1.2+(i%3)*.6,0,TAU);ctx.fill()}ctx.restore()}
// the glowing gold "braver self": same person, see-through, gold glow
function ghost(t,P,x,y,s,a,m){if(a<=0)return;backGlow(x,y-10,160*s,'255,200,90',.55*a);ctx.save();ctx.globalAlpha=.72*a;person(t,Object.assign({},P,{x,y,s,blink:blink(t,BL_P)},m));ctx.restore();
 ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.25*a;const g=ctx.createRadialGradient(x,y,10,x,y,120*s);g.addColorStop(0,'rgba(255,210,110,1)');g.addColorStop(1,'rgba(255,210,110,0)');ctx.fillStyle=g;ctx.fillRect(x-130*s,y-140*s,260*s,300*s);ctx.restore()}
function rings(t,x,y,t0){ctx.save();ctx.strokeStyle=KC.gold;ctx.lineWidth=3;for(let i=0;i<3;i++){const d=((t-t0)*1.4+i/3)%1;ctx.globalAlpha=1-d;ctx.beginPath();ctx.arc(x,y,14+d*70,-.7,.7);ctx.stroke()}ctx.restore()}

/* ---------- STAGE set: concert stage ---------- */
function stageFrame(t,sc){const v=sc.v,bold=v!=='posture'||t>17.0;farPass(c=>stageBG(c,t,{wall:v==='merge'||v==='nomore'?[230,150,60]:bold?[200,90,150]:[70,40,140]}));C=ctx;
 const B=(m)=>person(t,Object.assign({},BEY,{blink:blink(t,BL_P),arm:'mic',armK:1,prop:'mic'},m));
 if(v==='hook'){backGlow(180,360,170,'255,190,120',.5);spotOn(180,380,1);B({x:180,y:395,s:1,look:[.1,-.2],brow:.9,smile:.7,lean:Math.sin(t*2)*.04,armK:E.spring(cl((t-1.3)/.4))});flare(180,300,.8,t);crowdFG(t,{jump:1})}
 else if(v==='twin'){spotOn(110,380,.8);spotOn(250,380,.8);B({x:110,y:400,s:.8,look:[.6,0],brow:.7,smile:.5});
  ghost(t,BEY,250,400,.8,E.out(cl((t+.2)/.4)),{look:[-.6,0],brow:1,smile:.9,arm:'hip',armK:1});crowdFG(t,{jump:.6})}
 else if(v==='sasha'){spotOn(225,380,1);ghost(t,BEY,225,395,1,1,{look:[-.2,-.1],brow:1,smile:.9,happy:t>2.9?1:0,arm:'hip',armK:E.spring(cl((t-2.2)/.35))});if(t>2.47)burst(t,2.47,225,300,{n:12})}
 else if(v==='music'){const on=E.out(cl((t-15.4)/.25));spotOn(180,380,on);spotOn(60,380,on*.6);spotOn(300,380,on*.6);backGlow(180,380,170*on,'255,180,120',.5);
  B({x:180,y:400,s:.75,look:[0,-.2],brow:.9,smile:.8,arm:'up',armK:on,prop:'mic'});crowdFG(t,{jump:1.6})}
 else if(v==='posture'){const up=E.spring(cl((t-16.84)/.45));spotOn(180,380,.6+.4*up);
  B({x:180,y:398-8*up,s:1,lean:lerp(.25,0,up),look:[lerp(.1,0,up),lerp(.5,-.1,up)],brow:lerp(.3,.9,up),worry:lerp(.6,0,up),smile:lerp(0,.8,up),arm:up>.5?'hip':'mic',armK:1});crowdFG(t,{jump:up})}
 else if(v==='voice'){spotOn(180,380,1);B({x:180,y:395,s:1,look:[0,-.3],brow:.9,smile:.4,open:.6+.2*Math.sin(t*9)});if(t>18.69)rings(t,215,352,18.69)}
 else if(v==='merge'){const m=E.io(cl((t-31.9)/1.1));backGlow(180,360,180,'255,200,110',.6);spotOn(180,380,1);
  ghost(t,BEY,lerp(290,180,m),395,1,1-m*.85,{look:[-.5,0],brow:1,smile:.9});B({x:180,y:395,s:1,look:[.4*(1-m),-.1],brow:.8,smile:.5+.4*m});if(t>33.0)burst(t,33.0,180,330,{n:10});crowdFG(t,{jump:.8})}
 else if(v==='nomore'){backGlow(180,350,170,'255,200,110',.7);spotOn(180,380,1);B({x:180,y:395,s:1,look:[0,-.1],brow:.8,smile:.9,happy:t>34.2?1:0,s:.75,y:400,arm:'up',armK:1});sparkles(t,40,220,280,240,26);crowdFG(t,{jump:1.5})}
 else{backGlow(180,360,170,'255,190,120',.6);spotOn(180,380,1);B({x:180,y:395,s:1,look:[.1,-.1],brow:.9,smile:.9,happy:t>39.1?1:0,lean:Math.sin(t*3)*.04});flare(180,300,.6,t);sparkles(t,0,200,360,300,24)}}

/* ---------- BACK set: backstage dressing room ---------- */
function backBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#2a2030');g.addColorStop(1,'#4a3436');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 const mx=200,my=110,mw=150,mh=190;c.fillStyle='#3a4458';c.fillRect(mx,my,mw,mh);c.fillStyle='rgba(200,220,240,.12)';c.beginPath();c.moveTo(mx+20,my);c.lineTo(mx+60,my);c.lineTo(mx+10,my+mh);c.lineTo(mx-30+30,my+mh);c.fill();
 c.strokeStyle='#8a6a3a';c.lineWidth=6;c.strokeRect(mx,my,mw,mh);
 for(let i=0;i<12;i++){const p=i<4?[mx+i*mw/3,my-8]:i<8?[mx-8,my+(i-4)*mh/3]:[mx+mw+8,my+(i-8)*mh/3];c.fillStyle='#fff2c8';c.beginPath();c.arc(p[0],p[1],6,0,TAU);c.fill();
  c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(p[0],p[1],2,p[0],p[1],30);gg.addColorStop(0,'rgba(255,220,150,.6)');gg.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=gg;c.fillRect(p[0]-30,p[1]-30,60,60);c.restore()}
 c.strokeStyle='#8a8a90';c.lineWidth=4;c.beginPath();c.moveTo(-110,60);c.lineTo(60,60);c.stroke();['#c94a6a','#d4a63a','#3a6a9a','#e8e0d0'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(-95+i*40,62);c.lineTo(-75+i*40,62);c.lineTo(-68+i*40,200);c.lineTo(-102+i*40,200);c.fill()})}
function heels(x,y,k){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);for(const dx of [-30,30]){ctx.save();ctx.translate(dx,0);ctx.fillStyle='#d9a838';
 ctx.beginPath();ctx.moveTo(-34,-24);ctx.lineTo(-16,-30);ctx.quadraticCurveTo(8,8,38,16);ctx.lineTo(40,26);ctx.lineTo(8,26);ctx.quadraticCurveTo(-10,8,-27,-8);ctx.closePath();ctx.fill();ctx.fillRect(-34,-24,7,50);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(-12,-24,14,3);ctx.restore()}ctx.restore()}
function backFrame(t,sc){const v=sc.v;farPass(c=>backBG(c,t));C=ctx;
 if(v==='shy'){person(t,Object.assign({},BEY_OFF,{x:175,y:400,s:1,blink:blink(t,BL_P),look:[-.3,.6],brow:.4,worry:.7,smile:.1,lean:-.06,arm:'chin',armK:E.spring(cl((t-5.75)/.4))*.6}));react(t,7.18,7.70,240,330,'sweat')}
 else if(v==='nerves'){const j=Math.sin(t*40)*1.6;person(t,Object.assign({},BEY_OFF,{x:180+j,y:398,s:1,blink:blink(t,BL_P),look:[0,.3],brow:.3,worry:1,smile:-.2,arm:'mic',armK:1,prop:'mic'}))}
 else if(v==='takeover'){const w=E.io(cl((t-13.2)/.5));backGlow(180,380,200*w,'255,200,110',.6);
  person(t,Object.assign({},w>.5?BEY:BEY_OFF,{x:180,y:398,s:1,blink:blink(t,BL_P),look:[0,-.1],brow:lerp(.4,1,w),worry:lerp(.8,0,w),smile:lerp(0,.8,w),arm:'mic',armK:1,prop:'mic'}));
  ctx.save();ctx.globalCompositeOperation='screen';const yy=lerp(250,600,w),g=ctx.createLinearGradient(0,yy-60,0,yy+20);g.addColorStop(0,'rgba(255,210,110,0)');g.addColorStop(.8,'rgba(255,210,110,.55)');g.addColorStop(1,'rgba(255,210,110,0)');ctx.fillStyle=g;ctx.fillRect(40,yy-60,280,80);ctx.restore();if(t>13.45)burst(t,13.45,180,380,{n:12})}
 else{ctx.fillStyle='#3a2a26';ctx.fillRect(-60,480,480,200);const k=E.spring(cl((t-14.37)/.35));backGlow(180,465,100*k,'255,210,120',.5);heels(180,478,k*.9);if(t>14.45)burst(t,14.45,180,450,{n:10});sparkles(t,90,400,180,90,14)}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function fearCloud(x,y,r,t){ctx.save();ctx.fillStyle='#6a4a8a';ctx.strokeStyle='#b89ad8';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,rr=r*(1+.12*Math.sin(a*5+t*3));i?ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.8):ctx.moveTo(x+rr,y)}ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#f5f3ee';ctx.beginPath();ctx.arc(x-r*.3,y-r*.1,r*.1,0,TAU);ctx.arc(x+r*.3,y-r*.1,r*.1,0,TAU);ctx.fill();ktext('STRESS',x,y+r*.42,Math.max(12,r*.32),{col:KC.cream,stroke:0});ctx.restore()}
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='freeze'?'#123a5a':v==='braver'||v==='born'?'#3a2a18':v==='shrink'||v==='shrink2'?'#2a1830':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,[4.8,8.1,24.0,27.2,35.6,37.6]);
 if(v==='same'){const k1=E.spring(cl((t-3.6)/.4)),k2=E.spring(cl((t-3.95)/.4));
  if(k1>0){ctx.save();ctx.translate(lerp(-60,105,k1),430);portrait(t,0,0,62,Object.assign({},BEY_OFF,{brow:.4,smile:.3}));ctx.restore();ktext('BEYONCE',lerp(-60,105,k1),520,15,{col:KC.cream})}
  if(k2>0){ctx.save();ctx.translate(lerp(420,255,k2),430);backGlow(0,0,110,'255,200,90',.6);portrait(t,0,0,62,Object.assign({},BEY,{brow:1,smile:.9}));ctx.restore();ktext('SASHA',lerp(420,255,k2),520,15,{col:KC.gold})}
  if(t>4.14){const kk=E.spring(cl((t-4.14)/.3));ctx.save();ctx.translate(180,430);ctx.scale(kk,kk);ktext('=',0,10,40,{col:KC.gold});ctx.restore()}}
 else if(v==='most'){const x=180,y=430,s=.85;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:.8,smile:.3,look:[.4,-.6],arm:'chin',armK:E.spring(cl((t-7.8)/.35))}));react(t,8.3,8.65,250,330,'?')}
 else if(v==='born'){ctx.fillStyle='#2a1a14';ctx.fillRect(-40,500,440,40);spotOn(180,330,1);const k=.25+.75*E.out(cl((t-8.65)/.8));backGlow(180,lerp(520,400,k),110,'255,210,120',.6);
  ctx.save();ctx.translate(180,lerp(520,400,k));ctx.rotate(Math.sin(t*2)*.08);icon('star',0,0,4.2*k+.01,KC.gold);ctx.restore();if(t>9.46)burst(t,9.46,180,400,{n:10})}
 else if(v==='distance'){const st=E.io(cl((t-21.4)/1.2));ctx.fillStyle='#14182c';ctx.fillRect(195,330,130,180);ctx.strokeStyle=KC.gold;ctx.lineWidth=6;ctx.strokeRect(195,330,130,180);
  ctx.save();ctx.beginPath();ctx.rect(195,330,130,180);ctx.clip();ghost(t,FOLK[0],260,410,.7,1,{look:[-.6,0],brow:.9,smile:.6});ctx.restore();
  const x=lerp(150,95,st),s=.7;groundShadow(x,410+238*s,30);C=ctx;legs(t,x,410,s,{jeans:'#3d4a6a',ph:t*7,amp:st>0&&st<1?1:0});person(t,Object.assign({},FOLK[0],{x,y:410,s,blink:bk,look:[.7,0],brow:.8,smile:.4*st}))}
 else if(v==='kid'){const x=180,y=430,s=.8,k=E.spring(cl((t-23.3)/.4));groundShadow(x,y+238*s,40);C=ctx;
  ctx.save();ctx.fillStyle='#c0303a';const sw=Math.sin(t*5)*10;ctx.beginPath();ctx.moveTo(x-24*s,y+52*s);ctx.lineTo(x+24*s,y+52*s);ctx.quadraticCurveTo(x+60*s+sw,y+150*s,x+70*s+sw,y+230*s);ctx.lineTo(x-70*s+sw*.6,y+230*s);ctx.quadraticCurveTo(x-60*s,y+150*s,x-24*s,y+52*s);ctx.fill();ctx.restore();
  legs(t,x,y,s,{jeans:'#2a3a6a',shoe:'#c0303a'});person(t,Object.assign({},KID,{x,y,s,blink:bk,brow:1,smile:.9,happy:t>24.5?1:0,arm:'hip',armK:k,look:[.1,-.2]}));if(t>24.36)burst(t,24.36,180,330,{n:10})}
 else if(v==='longer'){ctx.fillStyle='rgba(245,243,238,.5)';ctx.fillRect(40,500,280,3);ktext('TIME ON TASK',180,548,15,{col:KC.gold});[[110,.42,'#7a8aa8','AS ME'],[250,.95,KC.gold,'AS BATMAN']].forEach(([x,h,col,l],i)=>{const k=E.spring(cl((t-24.8-i*.25)/.6)),H=170*h*k;
   ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x-36,500-H,72,H,8);ctx.fill();ktext(l,x,522,14,{col:KC.cream})});
  const x=250,y=500-170*.95*E.spring(cl((t-25.05)/.6))-120*.42,s=.42;person(t,Object.assign({},KID,{x,y,s,blink:bk,brow:1,smile:.9,happy:1,arm:'fist',armK:1}));if(t>25.36)burst(t,25.36,250,320,{n:8})}
 else if(v==='shrink'||v==='shrink2'){const k=E.io(cl((t-26.4)/1.3)),x=lerp(230,150,k);fearCloud(lerp(140,95,k),lerp(450,420,k),lerp(110,34,k),t);
  const px=lerp(235,275,k);groundShadow(px,445+238*.65,30);C=ctx;legs(t,px,445,.65,{jeans:'#3d4a6a',ph:t*7,amp:k>0&&k<1?1:0});person(t,Object.assign({},FOLK[1],{x:px,y:445,s:.65,blink:bk,look:[-.8,-.2],brow:lerp(.3,.9,k),worry:lerp(.9,0,k),smile:lerp(-.2,.6,k)}))}
 else if(v==='wheels'){const k=E.out(cl((t-29.85)/.6)),x=lerp(-120,180,k),y=440,rot=-(t*4);ctx.fillStyle='#2a2238';ctx.fillRect(-40,500,440,4);
  const wh=(cx,cy,r)=>{ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.strokeStyle=KC.cream;ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke();ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(i*Math.PI/2)*r,Math.sin(i*Math.PI/2)*r);ctx.stroke()}ctx.restore()};
  wh(x-50,y+28,30);wh(x+50,y+28,30);const ws=E.spring(cl((t-30.53)/.35));ctx.save();ctx.strokeStyle=KC.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-50,y+28);ctx.lineTo(x-78,y+42);ctx.stroke();ctx.restore();if(ws>0){ctx.save();ctx.translate(x-78,y+46);ctx.scale(ws,ws);ctx.strokeStyle=KC.gold;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,12,0,TAU);ctx.stroke();ctx.restore()}
  ctx.strokeStyle='#c0303a';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-50,y+28);ctx.lineTo(x-10,y-14);ctx.lineTo(x+40,y-14);ctx.lineTo(x+50,y+28);ctx.moveTo(x-10,y-14);ctx.lineTo(x,y+28);ctx.lineTo(x+50,y+28);ctx.moveTo(x+40,y-14);ctx.lineTo(x+44,y-34);ctx.stroke();
  ctx.fillStyle='#2a2238';ctx.beginPath();ctx.ellipse(x-14,y-22,14,5,0,0,TAU);ctx.fill();ctx.strokeStyle=KC.cream;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+34,y-36);ctx.lineTo(x+56,y-36);ctx.stroke();if(t>30.53)burst(t,30.53,x-78,y+46,{n:8})}
 else if(v==='freeze'){const x=180,y=430,s=.85;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a',amp:0});
  person(t,Object.assign({},FOLK[2],{x:x+Math.sin(t*30)*1,y,s,blink:bk,brow:.3,worry:1,smile:-.3,open:.2,look:[0,.2]}));sparkles(t,40,280,280,320,30,'190,230,255');react(t,35.6,36.48,250,340,'sweat')}
 else{const g=E.out(cl((t-37.25)/.5));ghost(t,FOLK[2],255,420,.82,g,{look:[-.6,0],brow:1,smile:.9,arm:'hip',armK:1});
  const x=120,y=420,s=.82;groundShadow(x,y+238*s,36);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a'});person(t,Object.assign({},FOLK[2],{x,y:y-6*g,s,blink:bk,brow:lerp(.4,.9,g),worry:lerp(.6,0,g),smile:lerp(0,.8,g),look:[.7,-.1]}));if(t>37.25)burst(t,37.25,255,340,{n:10})}}

/* ---------- Iris's desk prop: a tiny gold vintage mic ---------- */
function deskProp(t,sc){const x=255,y=395;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+42,22,4,0,0,TAU);ctx.fill();
 ctx.fillStyle='#3a3030';ctx.fillRect(x-14,y+36,28,5);ctx.fillRect(x-2,y+6,4,32);ctx.fillStyle=KC.gold;ctx.beginPath();ctx.roundRect(x-10,y-18,20,28,9);ctx.fill();
 ctx.strokeStyle='rgba(80,50,10,.6)';ctx.lineWidth=1.2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x-9,y-12+i*6);ctx.lineTo(x+9,y-12+i*6);ctx.stroke()}ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(x-6,y-14,3,16);ctx.restore()}
