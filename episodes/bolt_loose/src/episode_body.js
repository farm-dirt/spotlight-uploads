/* ---------- episode: Why Usain Bolt danced before his races ---------- */
const SCENES=[
 {s:0,e:1.47,set:'track',v:'hook',desc:'CU: low tilted angle, Bolt dances and grins under the stadium lights'},
 {s:1.47,e:2.15,set:'track',v:'lane',desc:'WIDE: full body, Bolt dances behind his lane'},
 {s:2.15,e:3.29,set:'track',v:'blocks',desc:'INS: starting blocks on the lane, the line glows, the final waits'},
 {s:3.29,e:5.24,set:'track',v:'year',desc:'WIDE: the huge night stadium, a year counter to 2008'},
 {s:5.24,e:6.18,set:'track',v:'face',desc:'ECU: Bolt pulls a funny face, brows jump'},
 {s:6.18,e:7.04,set:'track',v:'cam',desc:'POV: through the camera viewfinder, Bolt points and laughs'},
 {s:7.04,e:8.22,set:'studio',v:'most',desc:'MED: a fan with hand on hip, not impressed'},
 {s:8.22,e:9.30,set:'studio',v:'show',desc:'INS: a big spinning gold star, just showing off'},
 {s:9.30,e:10.95,set:'track',v:'think',desc:'MED: Bolt alone, a thought bubble shows the race lanes'},
 {s:10.95,e:12.38,set:'track',v:'nerv',desc:'ECU: Bolt face turns worried, sweat drops'},
 {s:12.38,e:14.04,set:'kingston',v:'teen',desc:'WIDE: Bolt at fifteen, small in front of a huge home crowd at sunset'},
 {s:14.04,e:15.22,set:'kingston',v:'hands',desc:'INS: two hands shake'},
 {s:15.22,e:16.00,set:'kingston',v:'down',desc:'CU: young Bolt looks down, puzzled'},
 {s:16.00,e:17.42,set:'kingston',v:'shoes',desc:'INS: two running shoes on the wrong feet, left and right swapped'},
 {s:17.42,e:19.21,set:'desk',v:'interesting',desc:'IRIS: Iris leans in, here is where it gets interesting'},
 {s:19.21,e:20.56,set:'studio',v:'psy',desc:'INS: a big brain lights up at the front'},
 {s:20.56,e:22.21,set:'studio',v:'para',desc:'MED: a person stands frozen while thoughts spin around the head'},
 {s:22.21,e:23.89,set:'studio',v:'skill',desc:'INS: a neat tower of blocks stands steady, a skill you know'},
 {s:23.89,e:25.18,set:'studio',v:'fall',desc:'CU: the tower of blocks breaks and falls apart'},
 {s:25.18,e:27.02,set:'studio',v:'hum',desc:'MED: the same person hums, music notes float up, shoulders relax'},
 {s:27.02,e:28.20,set:'track',v:'dance2',desc:'CU: Bolt dances again, tilted the other way'},
 {s:28.20,e:29.32,set:'track',v:'run',desc:'WIDE: side tracking, Bolt sprints with speed lines'},
 {s:29.32,e:30.81,set:'studio',v:'time',desc:'INS: the race clock runs up to 9.69'},
 {s:30.81,e:32.07,set:'track',v:'record',desc:'MED: low angle, Bolt arms up, confetti, the crowd jumps'},
 {s:32.07,e:33.80,set:'desk',v:'magic',desc:'IRIS: Iris shakes her head kindly, dancing is not magic'},
 {s:33.80,e:34.84,set:'studio',v:'months',desc:'INS: calendar pages flip month after month'},
 {s:34.84,e:35.86,set:'kingston',v:'train',desc:'WIDE: Bolt trains alone at sunrise on an empty track'},
 {s:35.86,e:36.89,set:'studio',v:'you',desc:'MED: a viewer waits for a big moment'},
 {s:36.89,e:37.84,set:'studio',v:'you2',desc:'ECU: the viewer is nervous, sweat drops'},
 {s:37.84,e:38.75,set:'studio',v:'end',desc:'WIDE: the viewer does a small dance and smiles'},
 {s:38.75,e:41,set:'track',v:'loop',desc:'CU: Bolt dances under the lights, loops to the start'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=18.5;
SHAKES.push([30.97,2]);

/* ---------- cast ---------- */
// Usain Bolt, Beijing 2008 (age 21): very short black hair, plain yellow sleeveless top, green shorts, gold shoes, no logos
const UB={skin:'#6a4230',cheek:.25,hair:{style:'short',col:'#15100e'},browCol:'#15100e',outfit:{type:'tee',col:'#f2c52e',col2:'#2e8a4e',sleeve:'none'},seed:5};
// Usain Bolt, Kingston 2002 (age 15): same short hair, plain green top
const UT=Object.assign({},UB,{outfit:{type:'tee',col:'#2e8a4e',col2:'#f2c52e',sleeve:'none'},cheek:.4});
const FOLK=[
 {skin:'#e8b894',hair:{style:'long',col:'#4a2a18'},browCol:'#3a2418',outfit:{type:'sweater',col:'#a0584a',col2:'#f0d8c8'},seed:7},
 {skin:'#c99070',hair:{style:'short',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
];
const BL_P=[0.95,2.97,5.10,7.60,10.2,11.9,13.40,15.5,21.6,25.6,27.7,31.8,36.5,39.2];
/* ---------- helpers ---------- */
// stand-ins for motion-layer helpers that this build does not include
if(typeof window.blurImg!=='function')window.blurImg=function(img,px,extra){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.filter=`blur(${px}px)`+(extra?' '+extra:'');ctx.drawImage(img,0,0);ctx.restore()};
function softShadow(x,y,w,a=.45,col='6,10,6'){ctx.save();ctx.translate(x,y);ctx.scale(1,.16);const g=ctx.createRadialGradient(0,0,w*.2,0,0,w);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,w,0,TAU);ctx.fill();ctx.restore()}
if(typeof window.softDraw!=='function')window.softDraw=function(px,fn){ctx.save();ctx.globalAlpha*=.85;fn();ctx.restore()};
function farPass(draw){draw(bgC.getContext('2d'));ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#05070f';ctx.fillRect(0,0,1080,1920);
 const close=cl((CAM.s-1)/1.48);ctx.filter=`blur(${(2+close*8).toFixed(1)}px)`;ctx.drawImage(bgC,0,0);ctx.filter='none';camT(ctx,1);C=ctx}
function groundShadow(x,y,w){ctx.save();ctx.filter='blur(5px)';ctx.fillStyle='rgba(10,6,14,.45)';ctx.beginPath();ctx.ellipse(x,y,w,w*.16,0,0,TAU);ctx.fill();ctx.restore()}
function legs(t,x,y,s,o={}){const ph=o.ph??t*7.20,amp=o.amp??0,hip=y+146*s,len=96*s,sc=o.shoe||'#f0f0f0';
 const L=[];for(const sd of [-1,1]){const a=sd<0?ph:ph+Math.PI,fx=x+sd*15*s+Math.sin(a)*22*s*amp,lift=Math.max(0,Math.cos(a))*11*s*amp;L.push([sd,fx,hip+len-lift,lift])}
 L.sort((a,b)=>b[3]-a[3]);
 for(const [sd,fx,fy] of L){const p=new Path2D();cap(p,x+sd*15*s,hip,fx,fy,19*s,15*s);
  if(o.solid){C.fillStyle=o.solid;C.fill(p)}else{const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#1a2238');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#5a6a98');C.fillStyle=g;C.fill(p)}
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.28*s)}}
function backGlow(x,y,r,col='255,214,150',a=.55){if(r<=0)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function flare(x,y,a,t){ctx.save();ctx.globalCompositeOperation='screen';const p=.85+.15*Math.sin(t*3);const g=ctx.createRadialGradient(x,y,1,x,y,70*p);g.addColorStop(0,`rgba(255,240,210,${.5*a})`);g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);
 ctx.fillStyle=`rgba(255,235,200,${.25*a})`;ctx.fillRect(x-120*p,y-1.48,240*p,3);ctx.restore()}
function sparkles(t,x,y,w,h,n,col){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const px=x+((i*97)%w),py=y+((i*53)%h)-((t*20+i*7)%h)*.3,a=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillStyle=`rgba(${col||'255,240,200'},${a*.8})`;ctx.beginPath();ctx.arc(px,py,1.2+(i%3)*.6,0,TAU);ctx.fill()}ctx.restore()}
function scribbles(t,x,y,k){ctx.save();ctx.strokeStyle=`rgba(255,120,110,${.85*k})`;ctx.lineWidth=2.5;ctx.lineCap='round';for(let i=0;i<6;i++){const a=t*1.6+i*1.05,r=95+10*Math.sin(t*3+i),cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r*.6;ctx.beginPath();for(let j=0;j<14;j++){ctx.lineTo(cx+Math.cos(j*2.1+t*5)*12*k,cy+Math.sin(j*1.7+t*4)*9*k)}ctx.stroke()}ctx.restore()}
function sweat(t,x,y,s){ctx.save();for(let i=0;i<3;i++){const d=((t*1.1+i*.33)%1);ctx.globalAlpha=(1-d)*.9;ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.ellipse(x+(i-1)*34*s,y+d*30*s,2.57*s,3.75*s,0,0,TAU);ctx.fill()}ctx.restore()}
function crowdBand(c,y){for(let r=0;r<3;r++)for(let i=-12;i<22;i++){const x=i*20+(r%2)*10;c.fillStyle=['#5a4a6a','#7a5a4a','#4a5a7a','#8a7a5a'][(i+r*3+40)%4];c.beginPath();c.arc(x,y+r*16,7,0,TAU);c.fill();c.fillRect(x-7,y+r*16,14,10)}}


// smooth little dance: bob, sway, arms taking turns. k = how big
function groove(t,k=1){const w=t*7.4;return{dy:-Math.abs(Math.sin(w))*9*k,lean:.11*Math.sin(w)*k,arm:'up',armK:.5+.42*Math.sin(w),armL:'up',armLK:.5-.42*Math.sin(w),dx:7*Math.sin(w)*k}}
function shorts(x,y,s,col){C.fillStyle=col;C.beginPath();C.roundRect(x-31*s,y+120*s,62*s,44*s,10*s);C.fill();C.beginPath();C.roundRect(x-31*s,y+140*s,29*s,44*s,7*s);C.fill();C.beginPath();C.roundRect(x+2*s,y+140*s,29*s,44*s,7*s);C.fill()}
function note8(x,y,s,a,col){ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col||KC.gold;ctx.beginPath();ctx.ellipse(-7,10,6,4.5,-.3,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(9,7,6,4.5,-.3,0,TAU);ctx.fill();ctx.fillRect(-3,-14,2.5,24);ctx.fillRect(13,-17,2.5,24);ctx.beginPath();ctx.moveTo(-3,-14);ctx.lineTo(15.5,-17);ctx.lineTo(15.5,-11);ctx.lineTo(-3,-8);ctx.fill();ctx.restore()}
function notes(t,x,y,n=5){for(let i=0;i<n;i++){const p=(t*.7+i/n)%1;note8(x+Math.sin(p*5+i*2)*22+(i-n/2)*16,y-p*90,1,Math.sin(p*Math.PI),i%2?KC.gold:'#9fd8ff')}}
function shoe(x,y,s,flip){ctx.save();ctx.translate(x,y);ctx.scale(flip?-s:s,s);const g=ctx.createLinearGradient(0,-30,0,70);g.addColorStop(0,'#ffe08a');g.addColorStop(1,'#d99a28');ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(6,62,46,12,0,0,TAU);ctx.fill();
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-24,50);ctx.bezierCurveTo(-34,0,-22,-60,6,-66);ctx.bezierCurveTo(44,-66,40,-10,28,10);ctx.bezierCurveTo(24,26,28,50,20,58);ctx.bezierCurveTo(0,68,-18,64,-24,50);ctx.fill();
 ctx.fillStyle='#3a2418';ctx.beginPath();ctx.ellipse(0,38,15,17,0,0,TAU);ctx.fill();ctx.strokeStyle='#fff8e8';ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-10,12-i*12);ctx.lineTo(14,8-i*12);ctx.stroke()}ctx.restore()}
function hand(x,y,s,flip,r){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(flip?-s:s,s);ctx.strokeStyle='#6a4230';ctx.lineCap='round';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(6,120);ctx.lineTo(0,40);ctx.stroke();ctx.fillStyle='#6a4230';ctx.beginPath();ctx.roundRect(-26,-12,52,60,20);ctx.fill();
 ctx.lineWidth=13;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-18+i*12,0);ctx.lineTo(-22+i*15,-36-(i%3?6:0));ctx.stroke()}ctx.beginPath();ctx.moveTo(22,26);ctx.lineTo(42,6);ctx.stroke();
 ctx.fillStyle='rgba(255,190,150,.18)';ctx.beginPath();ctx.ellipse(0,18,17,20,0,0,TAU);ctx.fill();ctx.restore()}

/* ---------- TRACK set: big stadium, red lanes (night = final, warm = Kingston) ---------- */
function trackBG(c,t,warm,pan=0){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-140,0,280);if(warm){g.addColorStop(0,'#5a3a5a');g.addColorStop(.55,'#d9764a');g.addColorStop(1,'#f2b060')}else{g.addColorStop(0,'#0a1030');g.addColorStop(1,'#26346a')}c.fillStyle=g;c.fillRect(-300,-160,960,460);
 c.fillStyle=warm?'#6a3a40':'#141c40';c.beginPath();c.moveTo(-300,70);c.quadraticCurveTo(180,120,660,70);c.lineTo(660,280);c.lineTo(-300,280);c.fill();
 c.save();c.translate(-((pan%80)+80)%80,0);crowdBand(c,120);crowdBand(c,168);c.restore();
 if(!warm)for(let i=0;i<26;i++){const a=Math.max(0,Math.sin(t*3+i*2.4));c.fillStyle=`rgba(255,255,240,${.7*a*a})`;c.beginPath();c.arc(-60+(i*61)%480,118+(i*37)%90,1.8,0,TAU);c.fill()}
 c.fillStyle=warm?'#7a4a3a':'#22307a';c.fillRect(-300,222,960,40);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-300,222,960,3);
 g=c.createLinearGradient(0,262,0,640);g.addColorStop(0,warm?'#a8503a':'#8a3038');g.addColorStop(1,warm?'#d0724a':'#c0483e');c.fillStyle=g;c.fillRect(-300,262,960,1000);
 c.strokeStyle='rgba(255,255,255,.8)';for(let i=-5;i<=5;i++){c.lineWidth=2.5;c.beginPath();c.moveTo(180+i*38,262);c.lineTo(180+i*186,1010);c.stroke()}
 c.save();c.globalCompositeOperation='screen';for(const x of warm?[300]:[20,340]){const l=c.createRadialGradient(x,warm?150:20,4,x,warm?150:20,warm?220:170);l.addColorStop(0,warm?'rgba(255,220,150,.75)':'rgba(220,235,255,.8)');l.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=l;c.fillRect(-200,-160,800,560)}
 if(!warm)for(const [x,d] of [[20,1],[340,-1]]){const l=c.createLinearGradient(x,20,x+d*170,520);l.addColorStop(0,'rgba(200,220,255,.22)');l.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=l;c.beginPath();c.moveTo(x-6,20);c.lineTo(x+d*70,560);c.lineTo(x+d*280,560);c.lineTo(x+6,20);c.fill()}c.restore()}
function body(t,o,who,m={}){const {x,y,s}=o;groundShadow(x,y+238*s,30*s/.72);C=ctx;legs(t,x,y,s,{solid:'#6a4230',shoe:m.shoe||'#f2c040',ph:m.ph??t*7.4,amp:m.amp??0});shorts(x,y,s,m.short||'#2e8a4e');person(t,Object.assign({},who,{blink:blink(t,BL_P)},o))}
function trackFrame(t,sc){const v=sc.v;farPass(c=>trackBG(c,t,false,v==='run'?t*700:0));C=ctx;const bk=blink(t,BL_P);
 const S=m=>person(t,Object.assign({},UB,{blink:bk},m));
 if(v==='hook'||v==='loop'||v==='dance2'){const q=groove(t,1);backGlow(180,370,180,'255,214,150',.55);flare(v==='dance2'?100:265,250,.6,t);S({x:180+q.dx,y:400+q.dy,s:1,look:[.2*Math.sin(t*3),-.1],brow:.9,smile:.95,happy:v==='dance2'?1:(t%1.6>1?1:0),lean:q.lean,arm:q.arm,armK:q.armK,armL:q.armL,armLK:q.armLK});sparkles(t,30,220,300,260,12)}
 else if(v==='lane'){const q=groove(t,1);backGlow(180,390,150,'255,214,150',.4);body(t,{x:180+q.dx,y:360+q.dy,s:.72,lean:q.lean,arm:q.arm,armK:q.armK,armL:q.armL,armLK:q.armLK,brow:.9,smile:.9,happy:1},UB,{amp:.35})}
 else if(v==='blocks'){const k=cl((t-2.15)/.5);ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=`rgba(255,220,140,${.35+.25*Math.sin(t*6)})`;ctx.fillRect(20,398,320,10);ctx.restore();ctx.fillStyle='#fff';ctx.fillRect(20,400,320,6);
  ctx.save();ctx.translate(180,440);ctx.scale(lerp(.85,1,E.out(k)),lerp(.85,1,E.out(k)));softShadow(0,62,110);ctx.fillStyle='#8a94a8';ctx.beginPath();ctx.roundRect(-9,-28,18,96,5);ctx.fill();
  for(const [sd,yy] of [[-1,-6],[1,26]]){ctx.fillStyle='#39415a';ctx.beginPath();ctx.moveTo(sd*12,yy-14);ctx.lineTo(sd*66,yy-22);ctx.lineTo(sd*70,yy+24);ctx.lineTo(sd*12,yy+26);ctx.fill();ctx.strokeStyle='#f2c040';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(sd*18,yy-6+i*10);ctx.lineTo(sd*62,yy-12+i*12);ctx.stroke()}}ctx.restore()}
 else if(v==='year'){sparkles(t,20,180,320,200,16);body(t,{x:lerp(130,215,cl((t-3.29)/1.95)),y:388,s:.5,look:[.7,-.3],smile:.6,brow:.8},UB,{amp:.6})}
 else if(v==='face'){const q=Math.sin(t*13);S({x:180,y:400,s:1,look:[.6*Math.sin(t*6),-.2],brow:.6+.4*q,smile:.4,open:.45+.25*q,lean:.08*Math.sin(t*6)});if(t>5.75)react(t,5.75,6.18,245,310,'sparkle')}
 else if(v==='cam'){S({x:180,y:400,s:1,look:[0,0],brow:1,smile:1,happy:1,lean:-.06+.05*Math.sin(t*8),arm:'point',armK:E.spring(cl((t-6.2)/.3)),armL:'wave',armLK:1})}
 else if(v==='think'){S({x:150,y:415,s:1,look:[.6,-.6],brow:.5,smile:.05,worry:.35});thought(t,{t0:9.75,t1:10.95,fx:195,fy:330,x:262,y:300,w:104,h:74,draw:()=>{ctx.save();ctx.fillStyle='#c0483e';ctx.beginPath();ctx.roundRect(-40,-24,80,48,8);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*8,-24);ctx.lineTo(i*18,24);ctx.stroke()}ctx.restore()}})}
 else if(v==='nerv'){const k=E.out(cl((t-11.2)/.4));ctx.fillStyle=`rgba(8,10,30,${.45*k})`;ctx.fillRect(-200,-200,800,1000);S({x:180+Math.sin(t*38)*.8*k,y:400,s:1,look:[-.3,.2],brow:lerp(.5,.2,k),worry:k,smile:lerp(.1,-.3,k),open:.12*k});sweat(t,180,330,1)}
 else if(v==='run'){const p=cl((t-28.2)/1.12);ctx.save();ctx.strokeStyle='rgba(255,240,200,.5)';ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<14;i++){const yy=270+(i*47)%240,xx=360-((t*900+i*83)%460);ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+60+(i%3)*20,yy);ctx.stroke()}ctx.restore();
  const w=t*20;body(t,{x:lerp(140,195,p),y:352-Math.abs(Math.sin(w))*7,s:.72,look:[.9,0],brow:.8,smile:.35,open:.15,lean:.2,arm:'fist',armK:.6+.4*Math.sin(w),armL:'fist',armLK:.6-.4*Math.sin(w)},UB,{ph:w,amp:1.5})}
 else{const f=E.spring(cl((t-30.97)/.35));backGlow(180,370,190,'255,200,120',.6);S({x:180,y:405,s:1,look:[0,-.4],brow:1,smile:1,open:.35,happy:t>31.05?1:0,arm:'up',armK:f,armL:'up',armLK:f});flare(180,285,.6*f,t);if(t>30.97){burst(t,30.97,180,330,{n:30});if(t>31.2)burst(t,31.2,110,290,{n:20});if(t>31.35)burst(t,31.35,255,290,{n:20})}crowdFG(t,{jump:1.6})}}
function kingstonFrame(t,sc){const v=sc.v;farPass(c=>trackBG(c,t,true,v==='train'?t*260:0));C=ctx;const bk=blink(t,BL_P);
 if(v==='teen'){body(t,{x:180+Math.sin(t*30)*.7,y:388,s:.5,look:[0,-.7],brow:.3,worry:.9,smile:-.2},UT,{short:'#1e1e28'});crowdFG(t,{jump:1.1});ctx.save();ctx.setTransform(PX,0,0,PX,0,0);ctx.fillStyle='#0d090d';ctx.fillRect(0,522,360,130);ctx.restore()}
 else if(v==='hands'){backGlow(180,380,220,'255,226,170',.95);backGlow(180,380,160,'255,236,200',.7);hand(120+Math.sin(t*46)*3.2,385+Math.cos(t*41)*2.4,1,false,-.12+.04*Math.sin(t*43));hand(240+Math.sin(t*44+2)*3.2,385+Math.cos(t*47+1)*2.4,1,true,.12+.04*Math.sin(t*45+1));ctx.save();ctx.strokeStyle='rgba(255,230,180,.8)';ctx.lineWidth=3;ctx.lineCap='round';for(const x of [62,298])for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x,370+i*24,8,x<180?2.2:-.9,x<180?4.1:.9);ctx.stroke()}ctx.restore()}
 else if(v==='down'){person(t,Object.assign({},UT,{x:180,y:400,s:1,blink:bk,look:[.1,.9],brow:.9,worry:.5,smile:-.1,open:.2,lean:.05}));react(t,15.45,16.0,245,315,'?')}
 else if(v==='shoes'){ctx.fillStyle='rgba(30,10,16,.4)';ctx.fillRect(-200,-200,800,1000);const k=E.spring(cl((t-16.0)/.35)),w=t>16.61?Math.sin((t-16.61)*22)*Math.exp(-(t-16.61)*4)*.12:0;ctx.save();ctx.translate(180,390);ctx.scale(lerp(.8,1,k),lerp(.8,1,k));ctx.rotate(w);shoe(-58,0,1.15,true);shoe(58,0,1.15,false);ctx.restore();
  if(t>16.61){const q=E.spring(cl((t-16.61)/.3));for(const [x,l] of [[122,'RIGHT'],[238,'LEFT']]){ctx.save();ctx.translate(x,488);ctx.scale(q,q);ctx.fillStyle='#d8483e';ctx.beginPath();ctx.roundRect(-34,-13,68,26,8);ctx.fill();ctx.fillStyle='#fff';ctx.font='15px P';ctx.textAlign='center';ctx.fillText(l,0,5.5);ctx.restore()}}}
 else{const w=t*13;body(t,{x:lerp(150,200,cl(t-34.84)),y:355-Math.abs(Math.sin(w))*5,s:.72,look:[.8,0],brow:.4,smile:.05,lean:.14,arm:'fist',armK:.6+.35*Math.sin(w),armL:'fist',armLK:.6-.35*Math.sin(w)},Object.assign({},UB,{outfit:{type:'tee',col:'#8a94a8',col2:'#5a6478',sleeve:'none'}}),{ph:w,amp:1.2,short:'#22283a'});sweat(t,lerp(150,200,cl(t-34.84)),300,.7)}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function block(x,y,w,h,r,col){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.roundRect(-w/2+3,-h/2+4,w,h,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.roundRect(-w/2+4,-h/2+4,w-8,6,3);ctx.fill();ctx.restore()}
const BCOL=['#f2a33a','#3e9c9a','#d8685a','#6a7ad8','#f2c52e','#58a868'];
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,['psy','para'].includes(v)?'#3a2418':['skill','fall'].includes(v)?'#2a1e44':v==='time'?'#143a2c':v==='hum'||v==='end'?'#1e3a3a':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,BL_P);
 const full=(who,o,amp=0)=>{groundShadow(o.x,o.y+238*o.s,40);C=ctx;legs(t,o.x,o.y,o.s,{jeans:'#3d4a6a',ph:t*7.4,amp});person(t,Object.assign({},who,{blink:bk},o))};
 if(v==='most')full(FOLK[0],{x:180,y:380,s:.82,brow:.2,smile:-.1,look:[-.5,-.2],lean:.03*Math.sin(t*3),arm:'hip',armK:E.spring(cl((t-7.28)/.35))});
 else if(v==='show'){const k=E.spring(cl((t-8.25)/.4));backGlow(180,360,160*k,'255,200,120',.6);ctx.save();ctx.translate(180,360);ctx.rotate(.18*Math.sin(t*5));ctx.scale(k*4.6,k*4.6);icon('star',0,0,1,KC.gold);ctx.restore();sparkles(t,40,220,280,260,18)}
 else if(v==='para'){const k=E.out(cl((t-20.8)/.5));person(t,Object.assign({},FOLK[1],{x:180,y:400,s:1,blink:bk,look:[.5*Math.sin(t*5),-.4],brow:.3,worry:.9,smile:-.25}));scribbles(t,180,355,k)}
 else if(v==='skill'||v==='fall'){softShadow(180,498,90);const f=v==='fall'?t-24.2:-1;for(let i=0;i<6;i++){const y=480-i*36,sw=Math.sin(t*(f>-.4&&v==='fall'?16:2))*i*(v==='fall'?1.6:.35);if(f>0&&i>0){const dir=i%2?1:-1,vx=dir*(50+i*22),yy=Math.min(482-(i%2)*6,y-40*f*i*.6+420*f*f);block(180+vx*Math.min(f,.62)*1.35,yy,74,32,dir*Math.min(f,.62)*(2+i*.5),BCOL[i])}else{const q=v==='skill'?E.spring(cl((t-22.21-i*.09)/.3)):1;block(180+sw,y-(1-q)*60,74,32*q,0,BCOL[i])}}
  if(v==='skill'&&t>23.1){const q=E.spring(cl((t-23.1)/.3));ctx.save();ctx.translate(262,330);ctx.scale(q*1.1,q*1.1);icon('check',0,0,1,'#7ee08a');ctx.restore()}}
 else if(v==='hum'){const k=E.out(cl((t-25.6)/.5)),w=t*5;backGlow(180,350,150*k,'160,230,220',.35);person(t,Object.assign({},FOLK[1],{x:180+3*Math.sin(w)*k,y:400,s:1,blink:bk,look:[.3,-.4],brow:.8,worry:lerp(.7,0,k),smile:lerp(-.1,.6,k),open:.15*k,lean:.05*Math.sin(w)*k}));if(k>0){ctx.save();ctx.globalAlpha=k;notes(t,270,390,4);notes(t+.4,82,390,3);ctx.restore()}}
 else if(v==='time'){backGlow(180,350,170,'160,255,190',.3)}
 else if(v==='months'){const M=['MAR','APR','MAY','JUN','JUL'];const n=(t-33.8)/.2,i=Math.min(4,Math.floor(n)),p=cl(n-i);softShadow(180,478,100);ctx.save();ctx.translate(180,370);const page=(m,r,a)=>{ctx.save();ctx.globalAlpha=a;ctx.translate(0,-90);ctx.scale(1,Math.max(.02,r));ctx.fillStyle='#f6f1e2';ctx.beginPath();ctx.roundRect(-85,0,170,185,12);ctx.fill();ctx.fillStyle='#d8483e';ctx.beginPath();ctx.roundRect(-85,0,170,46,12);ctx.fill();ctx.fillStyle='#fff';ctx.font='26px P';ctx.textAlign='center';ctx.fillText(m,0,33);ctx.fillStyle='#c9bfa8';for(let a=0;a<4;a++)for(let b=0;b<6;b++){ctx.beginPath();ctx.roundRect(-72+b*25,60+a*29,19,21,4);ctx.fill()}ctx.restore()};
  page(M[Math.min(4,i+1)],1,1);if(i<4)page(M[i],1-p,1);ctx.restore()}
 else if(v==='you'){full(FOLK[1],{x:180,y:372,s:.82,look:[.6,-.2],brow:.4,worry:.5,smile:0,lean:.02*Math.sin(t*4)})}
 else if(v==='you2'){person(t,Object.assign({},FOLK[1],{x:180+Math.sin(t*36)*.7,y:400,s:1,blink:bk,look:[-.3,.1],brow:.2,worry:1,smile:-.3}));sweat(t,180,330,1)}
 else if(v==='end'){const q=groove(t,.8);backGlow(180,360,160,'255,214,150',.4);full(FOLK[1],{x:180+q.dx,y:360+q.dy,s:.72,lean:q.lean,arm:q.arm,armK:q.armK,armL:q.armL,armLK:q.armLK,brow:.9,smile:.9,happy:t>38.1?1:0},.4);notes(t,275,390,3)}}

/* ---------- Iris desk prop: a gold running shoe ---------- */
function deskProp(t,sc){ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(190,448,26,4,0,0,TAU);ctx.fill();ctx.translate(250,424);ctx.rotate(1.35);ctx.restore();ctx.save();ctx.translate(190,446);ctx.fillStyle='#f2c040';ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(-24,-20);ctx.quadraticCurveTo(-14,-14,-6,-19);ctx.quadraticCurveTo(6,-8,22,-8);ctx.quadraticCurveTo(28,-4,26,0);ctx.fill();ctx.fillStyle='#fff8e8';ctx.fillRect(-24,-2,50,4);ctx.restore()}
