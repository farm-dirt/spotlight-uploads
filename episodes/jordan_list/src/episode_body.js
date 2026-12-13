/* ---------- episode: How Michael Jordan used the list ---------- */
const SCENES=[
 {s:0,e:1.46,set:'hall',v:'hook',desc:'CU: low tilted angle, teen Michael Jordan in jersey 23 reads a paper list pinned on a school board, worried'},
 {s:1.46,e:2.48,set:'hall',v:'list',desc:'POV: the paper list fills the frame, names in rows, one empty gap with a question mark'},
 {s:2.48,e:3.40,set:'hall',v:'face',desc:'ECU: Jordan face, brows up, his name is missing'},
 {s:3.40,e:4.67,set:'gym',v:'year',desc:'WIDE: an old school gym in 1978, wood floor, hoop, a year counter'},
 {s:4.67,e:6.40,set:'studio',v:'map',desc:'INS: a gold pin drops onto a green state shape, North Carolina'},
 {s:6.40,e:8.34,set:'hall',v:'friend',desc:'MED: a tall friend jumps happy by the list, Jordan looks up at him'},
 {s:8.34,e:10.23,set:'studio',v:'jv',desc:'INS: two panels, varsity for the tall friend, junior varsity for Jordan'},
 {s:10.23,e:11.78,set:'room',v:'cry',desc:'CU: night bedroom, Jordan sits on his bed, tears fall'},
 {s:11.78,e:14.07,set:'studio',v:'most',desc:'MED: a person shrugs, two cards pop, quit and blame the coach'},
 {s:14.07,e:15.67,set:'gym',v:'keep',desc:'CU: low angle, Jordan squeezes a fist, a warm glow at his chest'},
 {s:15.67,e:17.90,set:'desk',v:'interesting',desc:'IRIS: Iris leans in, here is where it gets interesting'},
 {s:17.90,e:19.32,set:'gym',v:'drill',desc:'WIDE: Jordan runs sprints across the gym, sweating, tired'},
 {s:19.32,e:20.84,set:'gym',v:'pictures',desc:'CU: Jordan shuts his eyes, a thought bubble shows the list'},
 {s:20.84,e:22.64,set:'gym',v:'fuel',desc:'MED: the list in his thought turns into fire, Jordan dribbles faster'},
 {s:22.64,e:24.66,set:'studio',v:'reframe',desc:'ECU: the list up close tilts in a gold frame as the brain front lights up'},
 {s:24.66,e:26.33,set:'studio',v:'meaning',desc:'INS: two panels, same pain on the left, new meaning on the right'},
 {s:26.33,e:28.26,set:'gym',v:'varsity',desc:'WIDE: low angle, a year later Jordan plays varsity, crowd cheers'},
 {s:28.26,e:30.25,set:'desk',v:'turns',desc:'IRIS: Iris raises a finger, turns out he was never really cut'},
 {s:30.25,e:32.52,set:'gym',v:'playing',desc:'MED: Jordan dribbles on court while an empty bench sits in front'},
 {s:32.52,e:34.54,set:'desk',v:'magic',desc:'IRIS: Iris shakes her head kindly, hurt is not magic'},
 {s:34.54,e:36.22,set:'gym',v:'practice',desc:'WIDE: Jordan shoots again and again, balls drop through the net'},
 {s:36.22,e:38.13,set:'hall',v:'you',desc:'MED: a viewer stands by a list, name missing, a little worried'},
 {s:38.13,e:40.10,set:'gym',v:'end',desc:'CU: Jordan holds the ball, calm and ready, loops to the start'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=17.27;
SHAKES.push([2.71,2],[22.10,2],[27.56,2]);

/* ---------- cast ---------- */
// Michael Jordan, 1978 (age 15): slim teen, short close-cropped dark hair, plain white school jersey number 23, no logos
const MJ={skin:'#7a4a32',cheek:.3,hair:{style:'short',col:'#1a1210',coily:1},browCol:'#1a1210',outfit:{type:'jersey',col:'#f2f1ec',col2:'#2f4a8a',num:'23',numCol:'#2f4a8a',sleeve:'none'},seed:5};
const MJ_TEE=Object.assign({},MJ,{outfit:{type:'tee',col:'#5a6a8e',col2:'#e8ecf4'}});
const FRIEND={skin:'#5e3a28',cheek:.3,hair:{style:'short',col:'#141010',coily:1},browCol:'#141010',outfit:{type:'jersey',col:'#f2f1ec',col2:'#2f4a8a',num:'',sleeve:'none'},seed:8};
const FOLK=[
 {skin:'#e8b894',hair:{style:'long',col:'#4a2a18'},browCol:'#3a2418',outfit:{type:'sweater',col:'#a0584a',col2:'#f0d8c8'},seed:7},
 {skin:'#c99070',hair:{style:'short',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
];
const BL_P=[0.9,2.97,5.92,9.48,12.83,15.00,18.68,23.81,27.17,31.11,35.06,37.43,39.60];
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
  const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#1a2238');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#5a6a98');C.fillStyle=g;C.fill(p);
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.28*s)}}
function backGlow(x,y,r,col='255,214,150',a=.55){if(r<=0)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function flare(x,y,a,t){ctx.save();ctx.globalCompositeOperation='screen';const p=.85+.15*Math.sin(t*3);const g=ctx.createRadialGradient(x,y,1,x,y,70*p);g.addColorStop(0,`rgba(255,240,210,${.5*a})`);g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);
 ctx.fillStyle=`rgba(255,235,200,${.25*a})`;ctx.fillRect(x-120*p,y-1.48,240*p,3);ctx.restore()}
function sparkles(t,x,y,w,h,n,col){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const px=x+((i*97)%w),py=y+((i*53)%h)-((t*20+i*7)%h)*.3,a=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillStyle=`rgba(${col||'255,240,200'},${a*.8})`;ctx.beginPath();ctx.arc(px,py,1.2+(i%3)*.6,0,TAU);ctx.fill()}ctx.restore()}
// a plain basketball (no logos)
function ball(x,y,r,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='#e0782a';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(-r*.35,-r*.35,r*.3,0,TAU);ctx.fill();
 ctx.strokeStyle='#3a1a08';ctx.lineWidth=Math.max(1,r*.1);ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r);ctx.lineTo(0,r);ctx.stroke();ctx.beginPath();ctx.arc(-r*1.3,0,r*.95,-.8,.8);ctx.stroke();ctx.beginPath();ctx.arc(r*1.3,0,r*.95,Math.PI-.8,Math.PI+.8);ctx.stroke();ctx.restore()}
// the posted list: rows of names (grey bars) and one empty gap
function paperList(x,y,w,h,o={}){const c=ctx;c.save();c.translate(x,y);c.rotate(o.rot||-.03);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=10;c.fillStyle='#f4efe2';c.fillRect(-w/2,-h/2,w,h);c.shadowColor='transparent';
 c.fillStyle='#c0303a';c.beginPath();c.arc(0,-h/2+6,Math.max(3,w*.03),0,TAU);c.fill();
 ktext(o.title||'VARSITY',0,-h/2+h*.14,Math.max(8,w*.13),{col:'#2a2a34',stroke:0});const n=7,gap=o.gap??4;
 for(let i=0;i<n;i++){const ry=-h/2+h*.24+i*h*.1;if(i===gap){if(o.q){c.strokeStyle='#c0303a';c.lineWidth=Math.max(1.48,w*.012);c.setLineDash([w*.03,w*.02]);c.strokeRect(-w*.36,ry-h*.035,w*.72,h*.07);c.setLineDash([]);ktext('?',0,ry+h*.03,Math.max(8,w*.1),{col:'#c0303a',stroke:0})}continue}
  c.fillStyle='rgba(42,42,52,.55)';c.fillRect(-w*.34,ry-h*.012,w*(.5+.18*Math.sin(i*2.27)),h*.024)}
 c.restore()}
function tears(t,x,y,s){ctx.save();for(const sd of [-1,1])for(let i=0;i<2;i++){const d=((t*1.3+i*.5+(sd>0?.25:0))%1);ctx.globalAlpha=1-d;ctx.fillStyle='#9fd8ff';ctx.beginPath();ctx.ellipse(x+sd*20*s,y+d*45*s,3*s,4.44*s,0,0,TAU);ctx.fill()}ctx.restore()}
function sweat(t,x,y,s){ctx.save();for(let i=0;i<3;i++){const d=((t*1.1+i*.33)%1);ctx.globalAlpha=(1-d)*.9;ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.ellipse(x+(i-1)*34*s,y+d*30*s,2.57*s,3.75*s,0,0,TAU);ctx.fill()}ctx.restore()}

/* ---------- HALL set: school hallway with lockers and the list board ---------- */
function hallBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#2a3040');g.addColorStop(1,'#46505e');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 for(let i=-4;i<5;i++){const x=i*46-20;c.fillStyle=i%2?'#3a5a7a':'#36547a';c.fillRect(x,120,42,300);c.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<4;k++)c.fillRect(x+10,140+k*7,22,3);c.fillStyle='#c8c8c0';c.fillRect(x+33,250,4,16)}
 c.fillStyle='#5a4a3a';c.fillRect(-300,420,960,300);c.fillStyle='rgba(255,255,255,.06)';c.fillRect(-300,420,960,6);
 c.fillStyle='#8a6a40';c.fillRect(200,150,150,180);c.fillStyle='#b8925a';c.fillRect(206,156,138,168);
 paperList(275,240,84,112,{gap:4});
 c.save();c.globalCompositeOperation='screen';const lg=c.createRadialGradient(275,60,10,275,60,260);lg.addColorStop(0,'rgba(255,240,200,.35)');lg.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=lg;c.fillRect(0,-100,560,500);c.restore()}
function hallFrame(t,sc){const v=sc.v;farPass(c=>hallBG(c,t));C=ctx;const bk=blink(t,BL_P);
 if(v==='hook'){backGlow(170,360,170,'255,210,150',.45);person(t,Object.assign({},MJ,{x:165,y:400,s:1,blink:bk,look:[.7,-.4],brow:lerp(.6,.2,cl(t/1.2)),worry:lerp(.2,.9,cl(t/1.2)),smile:lerp(.2,-.2,cl(t/1.2)),lean:.06*Math.sin(t*2)}));flare(270,250,.5,t)}
 else if(v==='list'){ctx.fillStyle='#b8925a';ctx.fillRect(20,120,320,420);const k=E.spring(cl((t-1.48)/.35));paperList(180,330,lerp(200,260,k),lerp(260,340,k),{gap:4,q:t>2.17,rot:-.02});
  const fy=lerp(250,380,cl((t-1.53)/.7));ctx.fillStyle='#7a4a32';ctx.beginPath();ctx.roundRect(260,fy-8,60,16,8);ctx.fill();ctx.beginPath();ctx.arc(258,fy,9,0,TAU);ctx.fill()}
 else if(v==='face'){person(t,Object.assign({},MJ,{x:180,y:400,s:1,blink:bk,look:[0,.1],brow:.2,worry:1,smile:-.3,open:.15}));react(t,2.71,3.40,232,330,'!')}
 else if(v==='friend'){const j=Math.abs(Math.sin((t-6.51)*6))*E.out(cl((t-7.10)/.3))*14;
  person(t,Object.assign({},FRIEND,{x:240,y:368-j,s:1.2,blink:bk,look:[.4,-.3],brow:1,smile:.9,happy:t>7.30?1:0,arm:'up',armK:E.spring(cl((t-7.30)/.35))}));
  person(t,Object.assign({},MJ,{x:105,y:425,s:.88,blink:bk,look:[.8,-.5],brow:.3,worry:.6,smile:0}));if(t>7.63)burst(t,7.63,240,320,{n:10})}
 else{person(t,Object.assign({},FOLK[1],{x:150,y:405,s:1,blink:bk,look:[.8,-.4],brow:.3,worry:.7,smile:0,arm:t>37.92?'fist':'down',armK:E.spring(cl((t-37.92)/.3))}));react(t,36.94,37.92,215,320,'?')}}

/* ---------- GYM set: old school gym ---------- */
function gymBG(c,t,o={}){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,430);g.addColorStop(0,'#3a2c26');g.addColorStop(1,'#6a4e3a');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 for(let i=0;i<4;i++){c.fillStyle='rgba(200,220,240,.18)';c.fillRect(-60+i*130,-20,70,60)}
 c.fillStyle='#4a3a32';for(let r=0;r<4;r++)c.fillRect(-300,250+r*30,960,14);
 c.fillStyle='#f4f2ea';c.fillRect(140,90,80,56);c.strokeStyle='#c0303a';c.lineWidth=3;c.strokeRect(162,112,36,26);c.fillStyle='#555';c.fillRect(176,146,8,14);
 c.strokeStyle='#e0702a';c.lineWidth=4;c.beginPath();c.ellipse(180,162,20,5,0,0,TAU);c.stroke();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.48;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(180+i*6,164);c.lineTo(180+i*4,190);c.stroke()}
 g=c.createLinearGradient(0,380,0,620);g.addColorStop(0,'#b07a44');g.addColorStop(1,'#d89a58');c.fillStyle=g;c.fillRect(-300,380,960,400);
 c.strokeStyle='rgba(90,50,20,.25)';c.lineWidth=1;for(let i=-10;i<14;i++){c.beginPath();c.moveTo(180+i*30,380);c.lineTo(180+i*60,700);c.stroke()}
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.beginPath();c.ellipse(180,470,120,24,0,0,TAU);c.stroke();
 c.save();c.globalCompositeOperation='screen';for(let i=0;i<3;i++){const lg=c.createLinearGradient(-30+i*130,0,60+i*130,420);lg.addColorStop(0,'rgba(255,230,190,.22)');lg.addColorStop(1,'rgba(255,230,190,0)');c.fillStyle=lg;c.beginPath();c.moveTo(-60+i*130,40);c.lineTo(10+i*130,40);c.lineTo(110+i*130,430);c.lineTo(10+i*130,430);c.fill()}c.restore()}
function gymFrame(t,sc){const v=sc.v;farPass(c=>gymBG(c,t));C=ctx;const bk=blink(t,BL_P);
 const M=(m)=>person(t,Object.assign({},MJ,{blink:bk},m));
 if(v==='year'){const x=180,y=360,s=.62;groundShadow(x,y+238*s,26);C=ctx;legs(t,x,y,s,{jeans:'#e8e6de'});M({x,y,s,look:[0,-.4],brow:.6,smile:.3});ball(x+34,y+96*s+Math.abs(Math.sin(t*5))*-40*s+40*s,8,t*3)}
 else if(v==='keep'){const f=E.spring(cl((t-14.41)/.35));backGlow(180,420,150*f,'255,190,110',.6);M({x:180,y:400,s:1,look:[0,-.2],brow:lerp(.4,1,f),worry:lerp(.5,0,f),smile:lerp(-.1,.2,f),arm:'fist',armK:f});flare(180,300,.6*f,t);const e=E.spring(cl((t-14.65)/.35));backGlow(180,490,90*e,'255,150,60',.9);if(e>0){ctx.save();ctx.translate(180,490);ctx.scale(e,e);icon('fire',0,0,1.3,'#f08a2a');ctx.restore()}if(t>15.13)burst(t,15.13,180,490,{n:8})}
 else if(v==='drill'){const x=lerp(90,255,cl((t-17.90)/1.42)),y=360,s=.8;groundShadow(x,y+238*s,26);C=ctx;legs(t,x,y,s,{jeans:'#e8e6de',ph:t*11,amp:1});M({x,y:y-Math.abs(Math.sin(t*11))*8,s,look:[.8,0],brow:.4,worry:.8,smile:-.2,open:.4+.2*Math.sin(t*9),lean:.15});sweat(t,x,y-40*s,s);ctx.save();ctx.strokeStyle='rgba(255,240,210,.5)';ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<4;i++){const ly=y+i*30-10,ll=40+20*Math.sin(t*8+i);ctx.beginPath();ctx.moveTo(x-50-i*6,ly);ctx.lineTo(x-50-i*6-ll,ly);ctx.stroke()}ctx.restore()}
 else if(v==='pictures'){M({x:180,y:405,s:1,blink:1,look:[0,0],brow:.5,worry:.4,smile:-.1});sweat(t,180,330,1)}
 else if(v==='fuel'){const x=180,y=380,s=.82,fk=E.out(cl((t-21.94)/.4));backGlow(x,420,180+80*fk,'255,150,60',.5+.4*fk);if(fk>0){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.32,fl=1+.15*Math.sin(t*14+i);ctx.save();ctx.translate(x+Math.cos(a)*70,y+60+Math.sin(a)*90);ctx.scale(fk*fl,fk*fl);icon('fire',0,0,1.1,'#f07a2a');ctx.restore()}ctx.restore()}groundShadow(x,y+238*s,32);C=ctx;legs(t,x,y,s,{jeans:'#e8e6de',ph:t*9,amp:.6});
  M({x,y,s,look:[.3,.3],brow:1,smile:.2,lean:.08});const by=y+150*s+Math.abs(Math.sin(t*12))*60*s;ball(x+62*s,by,11,t*8);sparkles(t,40,250,280,250,20,'255,190,120')}
 else if(v==='varsity'){const x=180,y=355,s=.7;backGlow(x,380,170,'255,200,120',.55);groundShadow(x,y+238*s,28);C=ctx;legs(t,x,y,s,{jeans:'#e8e6de'});
  M({x,y,s,look:[0,-.4],brow:1,smile:.9,happy:t>27.66?1:0,arm:'up',armK:E.spring(cl((t-27.56)/.35)),prop:'ball'});flare(x,y-60,.7,t);if(t>27.56)burst(t,27.56,x,y-40,{n:12});crowdFG(t,{jump:1.2})}
 else if(v==='playing'){const x=200,y=370,s=.8;groundShadow(x,y+238*s,32);C=ctx;legs(t,x,y,s,{jeans:'#e8e6de',ph:t*7,amp:.4});M({x,y,s,look:[-.3,-.2],brow:.9,smile:.6});ball(x-60*s,y+150*s+Math.abs(Math.sin(t*10))*60*s,10,t*6);
  softDraw(4,()=>{ctx.fillStyle='#7a5030';ctx.fillRect(-20,470,150,16);ctx.fillRect(-10,486,10,30);ctx.fillRect(110,486,10,30)})}
 else if(v==='practice'){const x=115,y=365,s=.8;groundShadow(x,y+238*s,26);C=ctx;legs(t,x,y,s,{jeans:'#e8e6de'});const sh=(t*1.38)%1;
  M({x,y,s,look:[.7,-.8],brow:.8,smile:.3,arm:'up',armK:sh<.4?1:.3});for(let i=0;i<3;i++){const p=((t-34.54)*1.1+i*.33)%1;ball(lerp(x+20,180,p),lerp(y-40,160,p)-Math.sin(p*Math.PI)*90,7,t*5)}sweat(t,x,y-40*s,s)}
 else{backGlow(180,400,160,'255,200,120',.45);M({x:180,y:400,s:1,look:[0,-.1],brow:.9,smile:.5,arm:'up',armK:1,prop:'ball'});flare(180,300,.5,t)}}

/* ---------- ROOM set: bedroom at night ---------- */
function roomBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#141a30');g.addColorStop(1,'#26304a');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 c.fillStyle='#0c1022';c.fillRect(220,110,110,130);c.fillStyle='#eef0d8';c.beginPath();c.arc(290,150,16,0,TAU);c.fill();c.strokeStyle='#3a4258';c.lineWidth=5;c.strokeRect(220,110,110,130);c.beginPath();c.moveTo(275,110);c.lineTo(275,240);c.stroke();
 c.fillStyle='#4a5a8a';c.fillRect(30,130,70,90);c.fillStyle='#e0782a';c.beginPath();c.arc(65,175,18,0,TAU);c.fill();
 c.fillStyle='#3a3050';c.fillRect(-60,430,480,120);c.fillStyle='#6a7ab0';c.fillRect(-60,420,480,30)}
function roomFrame(t,sc){farPass(c=>roomBG(c,t));C=ctx;ctx.save();ctx.globalCompositeOperation='screen';backGlow(290,180,160,'150,180,255',.35);ctx.restore();
 person(t,Object.assign({},MJ_TEE,{x:170,y:395,s:1,blink:blink(t,BL_P),look:[0,.5],brow:.2,worry:1,smile:-.4,lean:-.08+.02*Math.sin(t*3)}));tears(t,170,350,1)}

/* ---------- STUDIO (full-screen graphics) ---------- */
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='map'?'#16304a':v==='meaning'||v==='reframe'?'#3a2418':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,BL_P);
 if(v==='map'){const k=E.out(cl((t-4.69)/.5));ctx.save();ctx.translate(180,430);ctx.scale(.9+.1*k,.9+.1*k);ctx.fillStyle='#3a7a4a';ctx.strokeStyle=KC.cream;ctx.lineWidth=3;ctx.beginPath();
   const P=[[-150,-20],[-60,-40],[40,-45],[150,-50],[140,-10],[110,20],[60,45],[-10,40],[-70,45],[-150,30]];P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  const pk=E.spring(cl((t-5.13)/.4));if(pk>0){const py=lerp(280,425,cl(pk));ctx.fillStyle=KC.gold;ctx.beginPath();ctx.arc(230,py-24,14,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(218,py-18);ctx.lineTo(242,py-18);ctx.lineTo(230,py);ctx.fill();ctx.fillStyle=KC.ink;ctx.beginPath();ctx.arc(230,py-24,5,0,TAU);ctx.fill()}
  if(t>5.52)burst(t,5.52,230,425,{n:10})}
 else if(v==='jv'){versus(t,{t0:8.34,t1:10.23,y:340,h:190,left:{title:'VARSITY',col:'#2a3358',draw:(x,y)=>portrait(t,x,y,46,Object.assign({},FRIEND,{brow:1,smile:.9}))},right:{title:'JV',col:'#5a2a3a',draw:(x,y)=>portrait(t,x,y,46,Object.assign({},MJ,{brow:.3,worry:.8,smile:-.1}))}})}
 else if(v==='most'){const x=180,y=380,s=.82;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:.5,worry:.5,smile:-.2,look:[-.4,.3],arm:'hip',armK:E.spring(cl((t-12.05)/.35))}))}
 else if(v==='reframe'){const k=E.spring(cl((t-22.68)/.4));ctx.save();ctx.translate(180,440);ctx.scale(k,k);ctx.strokeStyle=KC.gold;ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(-110,-70,220,140,10);ctx.stroke();
   paperList(0,0,90,110,{gap:4,q:1,rot:lerp(-.03,.15,cl((t-23.61)/.6))});ctx.restore();if(t>24.07)burst(t,24.07,180,440,{n:10})}
 else if(v==='meaning'){versus(t,{t0:24.66,t1:26.33,y:340,h:190,left:{title:'HURT',col:'#2a3358',draw:(x,y)=>portrait(t,x,y,46,Object.assign({},MJ_TEE,{brow:.2,worry:1,smile:-.3}))},right:{title:'FUEL',col:'#7a3a1a',draw:(x,y)=>{backGlow(x,y,80,'255,170,80',.6);portrait(t,x,y,46,Object.assign({},MJ,{brow:1,smile:.4}))}}})}}

/* ---------- Iris's desk prop: a small basketball ---------- */
function deskProp(t,sc){const x=255,y=420;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+16,20,4,0,0,TAU);ctx.fill();ctx.restore();ball(x,y,15,.3)}
