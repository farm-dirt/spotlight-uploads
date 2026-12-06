/* ---------- episode: How Kobe Bryant Turned 4 Airballs Into Fuel ---------- */
const SCENES=[
 {s:0,e:1.4,set:'court',v:'shoot1',desc:'HOOK: Kobe, ball already flying short'},
 {s:1.4,e:2.95,set:'court',v:'hoop',desc:'Four airballs fall short'},
 {s:2.95,e:4.3,set:'court',v:'face',desc:'Close-up: he was 18'},
 {s:4.3,e:5.9,set:'court',v:'crowd',desc:'Wide: the arena mocks him'},
 {s:5.9,e:6.88,set:'desk',v:'secret',desc:'Iris: the secret?'},
 {s:6.88,e:8.04,set:'court',v:'nohide',desc:'Kobe lifts his head, determined'},
 {s:8.04,e:9.59,set:'court',v:'why',desc:'ECU: one question'},
 {s:9.59,e:10.85,set:'studio',v:'most',desc:'Most people replay it'},
 {s:10.85,e:12.47,set:'studio',v:'most2',desc:'Ashamed, then quit and walk off'},
 {s:12.47,e:13.73,set:'gym',v:'arrive',desc:'Flew home: walks into night gym'},
 {s:13.73,e:15.0,set:'gym',v:'shoot',desc:'Shooting until sunrise'},
 {s:15.0,e:16.25,set:'desk',v:'strange',desc:'Iris: the strange part?'},
 {s:16.25,e:17.9,set:'court',v:'replay',desc:'Replay: the shot was on line'},
 {s:17.9,e:19.1,set:'court',v:'short',desc:'Hoop: just short'},
 {s:19.1,e:21.23,set:'studio',v:'body',desc:'Body not ready: gauge drops'},
 {s:21.23,e:23.33,set:'studio',v:'hs',desc:'35 high school games, dribbling'},
 {s:23.33,e:25.3,set:'studio',v:'nba',desc:'Low angle: NBA 82+ bar towers'},
 {s:25.3,e:27.09,set:'weights',v:'lift',desc:'Lifting weights all year'},
 {s:27.09,e:28.0,set:'weights',v:'years',desc:'Three years later'},
 {s:28.0,e:29.65,set:'court',v:'title',desc:'2000: first title, trophy'},
 {s:29.65,e:30.83,set:'desk',v:'catch',desc:'Iris: but there is a catch'},
 {s:30.83,e:32.69,set:'court',v:'sting',desc:'Asking why did not stop the hurt'},
 {s:32.69,e:34.55,set:'studio',v:'vsA',desc:'Shame asks...'},
 {s:34.55,e:36.23,set:'studio',v:'vsB',desc:'Fuel asks...'},
 {s:36.23,e:37.67,set:'stage',v:'you1',desc:'You fail in public'},
 {s:37.67,e:38.89,set:'stage',v:'you2',desc:'Do not hide'},
 {s:38.89,e:40.0,set:'court',v:'end',desc:'Ask why: swish'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=15.3;
SHAKES.push([1.5,3],[5.08,2],[29.05,3]);

/* ---------- cast (Kobe: rookie 1996-97 look; researched: short close crop, clean-shaven, slim, #8) ---------- */
const KOBE={skin:'#7a4a32',hair:{style:'short',col:'#141010',coily:1},browCol:'#1a1210',outfit:{type:'jersey',col:'#552583',col2:'#fdb927',num:'8',numCol:'#fdb927',sleeve:'none'},seed:3};
const KOBE_HOME=Object.assign({},KOBE,{outfit:{type:'jersey',col:'#fdb927',col2:'#552583',num:'8',numCol:'#552583',sleeve:'none'}});
const KOBE_TRAIN=Object.assign({},KOBE,{outfit:{type:'tee',col:'#4a2a78',col2:'#fdb927'}});
const FOLK=[
 {skin:'#e8b894',hair:{style:'bun',col:'#3a2418'},browCol:'#3a2418',outfit:{type:'sweater',col:'#5a7fa0',col2:'#d8d0c0'},seed:7},
 {skin:'#c99070',hair:{style:'curls',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
];
const BL_K=[1.0,3.9,9.2,13.1,26.9,31.9];

/* ---------- props ---------- */
function ball(x,y,r,rot=0,a=1){C.save();C.globalAlpha*=a;C.translate(x,y);C.rotate(rot);
 const g=C.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);g.addColorStop(0,'#f6a25a');g.addColorStop(.6,'#de6d2a');g.addColorStop(1,'#9a3e16');C.fillStyle=g;C.beginPath();C.arc(0,0,r,0,TAU);C.fill();
 C.strokeStyle='rgba(30,12,6,.85)';C.lineWidth=Math.max(.8,r*.09);C.beginPath();C.moveTo(-r,0);C.lineTo(r,0);C.moveTo(0,-r);C.lineTo(0,r);C.stroke();
 C.beginPath();C.arc(-r*1.25,0,r*.85,-.75,.75);C.stroke();C.beginPath();C.arc(r*1.25,0,r*.85,Math.PI-.75,Math.PI+.75);C.stroke();C.restore()}
function fly(u,x0,y0,x1,y1,h){return [lerp(x0,x1,u),lerp(y0,y1,u)-h*4*u*(1-u)]}
// airball: flies to just short of the rim, then keeps falling
function airPos(d,x0,y0,rx,ry,dur=.8,h=110){const u=d/dur;if(u<=1)return fly(u,x0,y0,rx-34,ry+6,h);const e=(u-1)*dur;return [rx-34+e*30,ry+6+e*e*900+e*120]}
// make: flies into the rim and drops through the net
function makePos(d,x0,y0,rx,ry,dur=.8,h=110){const u=d/dur;if(u<=1)return fly(u,x0,y0,rx,ry-4,h);const e=(u-1)*dur;return [rx,ry-4+e*e*900+e*60]}
function hoop(x,y,s,part){C.save();C.translate(x,y);C.scale(s,s);
 if(part!=='front'){C.fillStyle='#2a2e3a';C.fillRect(36,-58,90,7);C.fillRect(118,-58,7,300);
  C.fillStyle='rgba(235,240,250,.9)';C.beginPath();C.roundRect(-46,-66,92,58,3);C.fill();C.strokeStyle='#3a3f50';C.lineWidth=2.5;C.stroke();
  C.strokeStyle='#d8542a';C.lineWidth=2;C.strokeRect(-14,-36,28,22);
  C.strokeStyle='rgba(255,255,255,.75)';C.lineWidth=1;for(let i=0;i<7;i++){const a=-18+i*6;C.beginPath();C.moveTo(a*1.15,2);C.lineTo(a*.7,28);C.stroke()}
  C.fillStyle='#b8401c';C.fillRect(-4,-8,8,6);C.strokeStyle='#e2572b';C.lineWidth=3;C.beginPath();C.ellipse(0,0,22,6,0,Math.PI,TAU);C.stroke()}
 if(part!=='back'){C.strokeStyle='rgba(255,255,255,.9)';C.lineWidth=1.1;for(let i=0;i<7;i++){const a=-18+i*6;C.beginPath();C.moveTo(a*1.15,4);C.quadraticCurveTo(a,16,a*.7,28);C.stroke()}
  C.beginPath();C.moveTo(-16,16);C.lineTo(16,16);C.moveTo(-13,26);C.lineTo(13,26);C.stroke();
  C.strokeStyle='#e2572b';C.lineWidth=3.2;C.beginPath();C.ellipse(0,0,22,6,0,0,Math.PI);C.stroke();C.strokeStyle='rgba(255,200,150,.6)';C.lineWidth=1;C.beginPath();C.ellipse(0,-1,22,6,0,.3,Math.PI-.3);C.stroke()}
 C.restore()}
function groundShadow(x,y,w){ctx.save();ctx.filter='blur(5px)';ctx.fillStyle='rgba(10,6,14,.45)';ctx.beginPath();ctx.ellipse(x,y,w,w*.16,0,0,TAU);ctx.fill();ctx.restore()}
// legs: o.shorts = basketball shorts over skin legs; otherwise trousers. y = head y
function legs(t,x,y,s,o={}){const ph=o.ph??t*7.5,amp=o.amp??0,hip=y+146*s,len=96*s,sc=o.shoe||'#f0f0f0';
 const L=[];for(const sd of [-1,1]){const a=sd<0?ph:ph+Math.PI,fx=x+sd*15*s+Math.sin(a)*22*s*amp,lift=Math.max(0,Math.cos(a))*11*s*amp+(o.hop||0)*26*s;L.push([sd,fx,hip+len-lift,lift])}
 L.sort((a,b)=>b[3]-a[3]);
 for(const [sd,fx,fy] of L){const p=new Path2D();cap(p,x+sd*15*s,hip,fx,fy,(o.shorts?15:19)*s,(o.shorts?12:15)*s);
  if(o.shorts){C.fillStyle=o.skin;C.fill(p);C.fillStyle='rgba(0,0,0,.18)';C.fill(p);
   const q=new Path2D();cap(q,x+sd*13*s,hip-6*s,lerp(x+sd*15*s,fx,.48)+sd*3*s,lerp(hip,fy,.48),30*s,24*s);C.fillStyle=o.shorts;C.fill(q);C.fillStyle=o.trim||'#fdb927';C.save();C.clip(q);C.fillRect(lerp(x+sd*15*s,fx,.48)-20*s,lerp(hip,fy,.48)-4*s,40*s,4*s);C.restore();
   C.fillStyle='#f4f4f4';C.fillRect(fx-6*s,fy-12*s,12*s,8*s)}
  else{const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#24365a');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#6a8ab8');C.fillStyle=g;C.fill(p)}
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.5*s);
  C.fillStyle='rgba(255,255,255,.35)';C.beginPath();C.ellipse(fx+6*s,fy+1*s,6*s,2.5*s,0,0,TAU);C.fill()}}
function trophy(x,y,s){C.save();C.translate(x,y);C.scale(s,s);
 const g=C.createLinearGradient(-30,0,30,0);g.addColorStop(0,'#b8862e');g.addColorStop(.45,'#ffe6a0');g.addColorStop(1,'#a8761e');
 C.fillStyle='#3a2a1e';C.fillRect(-26,-10,52,14);C.fillStyle=g;C.fillRect(-6,-46,12,38);C.beginPath();C.moveTo(-16,-50);C.lineTo(16,-50);C.lineTo(6,-40);C.lineTo(-6,-40);C.fill();
 C.beginPath();C.ellipse(0,-78,13,13,0,0,TAU);C.fill();C.fillStyle='rgba(120,70,20,.5)';C.beginPath();C.moveTo(-8,-88);C.lineTo(8,-70);C.lineWidth=1;C.stroke();C.restore()}

/* ---------- shared background pass (blurred far layer) ---------- */
function farPass(draw){draw(bgC.getContext('2d'));ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#05070f';ctx.fillRect(0,0,1080,1920);
 const close=cl((CAM.s-1)/1.5);ctx.filter=`blur(${(2+close*8).toFixed(1)}px)`;ctx.drawImage(bgC,0,0);ctx.filter='none';camT(ctx,1);C=ctx}

/* ---------- COURT set: big playoff arena at night (no logos) ---------- */
const RA=rng(57),fans=[];for(let j=0;j<9;j++)for(let i=0;i<26;i++)fans.push([-80+i*20+RA()*8+(j%2)*10,118+j*30+RA()*6,RA(),['#c9563c','#e8d8b0','#3a5a9a','#7a3a6a','#d8a040','#5a9a7a','#2a2a3a'][(RA()*7)|0]]);
function arenaBG(c,t,o={}){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,500);g.addColorStop(0,'#07060f');g.addColorStop(.5,'#1a1430');g.addColorStop(1,'#2a1e3a');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 for(let i=0;i<9;i++){const x=-60+i*60;c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(x,0,1,x,0,40);gg.addColorStop(0,'rgba(255,240,210,.9)');gg.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=gg;c.fillRect(x-40,-40,80,80);c.restore()}
  for(const [x,y,r,col] of fans){const j=o.jump?Math.abs(Math.sin(t*(7+r*3)+r*9))*o.jump:Math.sin(t*1.5+r*7)*.6;c.fillStyle=col;c.globalAlpha=.55+r*.3;c.beginPath();c.arc(x,y-j,5.5,0,TAU);c.fill();c.fillRect(x-6,y+4-j,12,10)}c.globalAlpha=1;
 c.fillStyle='#0c0a14';c.fillRect(-300,392,960,26);c.fillStyle='rgba(255,200,140,.4)';c.fillRect(-300,392,960,1.5);
 g=c.createLinearGradient(0,418,0,640);g.addColorStop(0,'#8a5a32');g.addColorStop(1,'#4a2e18');c.fillStyle=g;c.fillRect(-300,418,960,300)}
function courtFloor(){let g=ctx.createLinearGradient(0,470,0,700);g.addColorStop(0,'#c98a4a');g.addColorStop(1,'#7a4a24');ctx.fillStyle=g;ctx.fillRect(-300,470,960,300);
 ctx.strokeStyle='rgba(60,30,10,.25)';ctx.lineWidth=1;for(let x=-300;x<660;x+=14){ctx.beginPath();ctx.moveTo(x,470);ctx.lineTo(x+(x-180)*.3,700);ctx.stroke()}
 ctx.strokeStyle='rgba(255,250,240,.75)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-300,500);ctx.lineTo(660,500);ctx.stroke();ctx.beginPath();ctx.ellipse(250,560,150,34,0,Math.PI*.95,Math.PI*2.05);ctx.stroke();
 ctx.save();ctx.globalCompositeOperation='screen';g=ctx.createRadialGradient(180,560,10,180,560,240);g.addColorStop(0,'rgba(255,230,190,.25)');g.addColorStop(1,'rgba(255,230,190,0)');ctx.fillStyle=g;ctx.fillRect(-60,440,480,260);ctx.restore()}
// a jump shot: release at tr, ball path fn; o = look + overrides
function shooter(t,look,x,y,s,tr,o={}){const d=t-tr,hop=Math.max(0,Math.sin(cl((t-tr+.35)/.7)*Math.PI));
 groundShadow(x,614,52*s*(1-hop*.3));C=ctx;legs(t,x,y-hop*22*s,s,{shorts:look.outfit.col,trim:look.outfit.col2,skin:look.skin});
 person(t,Object.assign({},look,{x,y:y-hop*22*s,s,arm:'up',armK:d<.25?E.spring(cl((t-tr+.5)/.4)):1,armL:'up',armLK:d<0?.8:lerp(.8,.2,cl(d/.4)),blink:blink(t,BL_K),look:[.6,-.6],brow:.7,smile:.25},o));
 if(d<0){C=ctx;ball(x+40*s,y-hop*22*s-34*s,11*s,0)}}
function courtFrame(t,sc){const v=sc.v,R=[270,200];
 farPass(c=>arenaBG(c,t,{jump:(v==='crowd'||v==='title')?(v==='title'?6:5):0}));courtFloor();
 if(v==='shoot1'||v==='replay'||v==='end'){const tr={shoot1:-.35,replay:16.4,end:39.0}[v],x=110,y=380,d=t-tr;
  C=ctx;hoop(R[0],R[1],1,'back');
  if(v==='replay'&&d>-.1){ctx.save();ctx.setLineDash([4,5]);ctx.strokeStyle='rgba(255,236,170,.85)';ctx.lineWidth=2;ctx.beginPath();for(let u=0;u<=1.001;u+=.05){const [px,py]=fly(u,x+40,y-34,R[0],R[1]-4,110);u===0?ctx.moveTo(px,py):ctx.lineTo(px,py)}ctx.stroke();ctx.restore()}
  shooter(t,KOBE,x,y,1,tr,v==='end'?{smile:t>39.5?.8:.3,happy:t>39.55?1:0}:{});
  if(d>=0){const dur=v==='replay'?1.1:.8,p=v==='end'?makePos(d,x+40,y-34,R[0],R[1],dur):airPos(d,x+40,y-34,R[0],R[1],dur);C=ctx;ball(p[0],p[1],11,d*9)}
  C=ctx;hoop(R[0],R[1],1,'front')}
 else if(v==='hoop'||v==='short'){const H=[205,300],s=2.0;C=ctx;hoop(H[0],H[1],s,'back');
  const starts=v==='hoop'?[1.42,1.72,2.02,2.32]:[17.95];
  for(const st of starts){const d=t-st;if(d<0||d>1.2)continue;const dur=v==='short'?.75:.45,u=d/dur;let p;
   if(u<=1)p=fly(u,-10,640,H[0]-72,H[1]+22,v==='short'?260:180);else{const e=d-dur;p=[H[0]-72+e*30,H[1]+22+e*e*1400+e*200]}
   C=ctx;ball(p[0],p[1],11*s,d*8)}
  C=ctx;hoop(H[0],H[1],s,'front');
  if(v==='short'&&t>18.5){const k=E.spring(cl((t-18.5)/.3));ctx.save();ctx.strokeStyle=KC.gold;ctx.lineWidth=3;ctx.lineCap='round';const x=H[0]-60,y0=H[1]+6,y1=H[1]+6+40*k;ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y1);ctx.moveTo(x-6,y0+6);ctx.lineTo(x,y0);ctx.lineTo(x+6,y0+6);ctx.stroke();ctx.restore()}}
 else if(v==='face'||v==='sting'||v==='nohide'||v==='why'){const x=180,y=380;C=ctx;hoop(R[0]+20,R[1]-10,1,'back');hoop(R[0]+20,R[1]-10,1,'front');
  if(v==='sting'){const d=(t-30.9)%1.1;const p=airPos(d,60,330,300,190,.7,90);ctx.save();ctx.globalAlpha=.35;ctx.filter='blur(2px)';C=ctx;ball(p[0],p[1],11,d*8);ctx.restore()}
  groundShadow(x,614,52);C=ctx;legs(t,x,y,1,{shorts:KOBE.outfit.col,trim:KOBE.outfit.col2,skin:KOBE.skin});
  const m={blink:blink(t,BL_K),arm:'down',armK:0,armL:'down',armLK:0};
  if(v==='face'){Object.assign(m,t<3.45?{open:.35,brow:1,look:[.3,-.4],smile:-.1}:{worry:.8,brow:.9,look:[0,.2],smile:-.25})}
  if(v==='nohide'){const k=E.spring(cl((t-7.05)/.4));Object.assign(m,{look:[0,lerp(.7,-.1,k)],brow:lerp(.1,.95,k),worry:lerp(.7,0,k),smile:lerp(-.3,.1,k),lean:lerp(-.35,0,k)})}
  if(v==='why'){Object.assign(m,{arm:'chin',armK:E.spring(cl((t-8.2)/.35)),look:[.45,-.5],brow:.85,smile:0})}
  if(v==='sting'){Object.assign(m,{look:[-.2,.7],worry:.8,brow:.2,smile:-.3})}
  person(t,Object.assign({},KOBE,m,{x,y}))}
 else if(v==='crowd'){const x=180,y=400,s=.7;groundShadow(x,604,40);C=ctx;legs(t,x,y,s,{shorts:KOBE.outfit.col,trim:KOBE.outfit.col2,skin:KOBE.skin});
  person(t,Object.assign({},KOBE,{x,y,s,worry:1,brow:.2,look:[0,.7],smile:-.3,lean:-.2,blink:blink(t,BL_K)}));crowdFG(t,{jump:t>5.0?5:2})}
 else if(v==='title'){const x=170,y=390,k=E.spring(cl((t-28.1)/.35)),bob=Math.abs(Math.sin(t*6))*6*k;groundShadow(x,614,52);C=ctx;
  legs(t,x,y,1,{shorts:KOBE_HOME.outfit.col,trim:KOBE_HOME.outfit.col2,skin:KOBE.skin});
  person(t,Object.assign({},KOBE_HOME,{x,y:y-bob,arm:'up',armK:k,armL:'up',armLK:k,happy:t>28.2?1:0,smile:1,open:0,brow:.8,blink:0}));
  if(k>.05){C=ctx;trophy(x,y-bob-58,1.0*k)}crowdFG(t,{jump:3})}}

/* ---------- GYM set: empty school gym at night, windows go to sunrise ---------- */
function gymBG(c,t,sun){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,'#141a2e');g.addColorStop(1,'#1e2640');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 c.strokeStyle='rgba(255,255,255,.04)';c.lineWidth=1;for(let y=-120;y<420;y+=12){c.beginPath();c.moveTo(-300,y);c.lineTo(660,y);c.stroke()}
 for(let i=0;i<5;i++){const x=-80+i*110,top=30,h=150;const sk=c.createLinearGradient(0,top,0,top+h);
  sk.addColorStop(0,`rgb(${lerp(12,90,sun)|0},${lerp(16,110,sun)|0},${lerp(48,190,sun)|0})`);sk.addColorStop(.7,`rgb(${lerp(20,242,sun)|0},${lerp(24,160,sun)|0},${lerp(60,110,sun)|0})`);sk.addColorStop(1,`rgb(${lerp(26,255,sun)|0},${lerp(28,210,sun)|0},${lerp(64,150,sun)|0})`);
  c.fillStyle=sk;c.fillRect(x,top,80,h);if(sun>.05){c.save();c.beginPath();c.rect(x,top,80,h);c.clip();c.fillStyle=`rgba(255,230,160,${sun})`;c.beginPath();c.arc(150,top+h+30-sun*90,26,0,TAU);c.fill();c.restore()}
  c.strokeStyle='#0c1020';c.lineWidth=5;c.strokeRect(x,top,80,h);c.beginPath();c.moveTo(x+40,top);c.lineTo(x+40,top+h);c.moveTo(x,top+75);c.lineTo(x+80,top+75);c.stroke()}
 if(sun<1){c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<10;i++){c.globalAlpha=(1-sun)*.7;c.fillRect(-70+((i*97)%520),40+((i*41)%60),1.5,1.5)}c.globalAlpha=1}
 c.fillStyle='#2a2030';c.fillRect(-300,300,960,100);for(let r=0;r<4;r++){c.fillStyle=r%2?'#3a2c3e':'#33263a';c.fillRect(-300,300+r*25,960,22)}
 c.fillStyle='#ffe2b0';c.globalAlpha=.9;c.fillRect(-60,250,36,120);c.globalAlpha=1;
 g=c.createLinearGradient(0,400,0,640);g.addColorStop(0,'#6a4628');g.addColorStop(1,'#3a2414');c.fillStyle=g;c.fillRect(-300,400,960,300)}
function gymFrame(t,sc){const v=sc.v,sun=v==='shoot'?cl((t-13.73)/1.2):0,R=[270,200];
 farPass(c=>gymBG(c,t,sun));
 let g=ctx.createLinearGradient(0,470,0,700);g.addColorStop(0,'#a8743e');g.addColorStop(1,'#5a3a1e');ctx.fillStyle=g;ctx.fillRect(-300,470,960,300);
 ctx.strokeStyle='rgba(255,250,240,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-300,505);ctx.lineTo(660,505);ctx.stroke();
 C=ctx;hoop(R[0],R[1],1,'back');
 if(v==='arrive'){ctx.save();ctx.globalCompositeOperation='screen';const dg=ctx.createLinearGradient(0,0,200,0);dg.addColorStop(0,'rgba(255,214,150,.55)');dg.addColorStop(1,'rgba(255,214,150,0)');ctx.fillStyle=dg;ctx.beginPath();ctx.moveTo(-20,330);ctx.lineTo(30,330);ctx.lineTo(230,640);ctx.lineTo(-20,640);ctx.fill();ctx.restore();ctx.fillStyle='#ffe2b0';ctx.fillRect(-30,320,52,160);
  const u=cl((t-12.47)/1.15),x=lerp(0,160,E.out(u)),y=380,b=Math.abs(Math.sin(t*7.5))*3*(1-u);groundShadow(x,614,52);C=ctx;
  legs(t,x,y-b,1,{shorts:KOBE_TRAIN.outfit.col,trim:'#fdb927',skin:KOBE.skin,amp:1-u});person(t,Object.assign({},KOBE_TRAIN,{x,y:y-b,prop:'ball',arm:'down',armK:0,look:[.6,-.3],brow:.7,smile:.1,blink:blink(t,BL_K)}))}
 else{const x=110,y=380,per=.62,st=13.75+Math.floor(Math.max(0,t-13.75)/per)*per,d=t-st;C=ctx;
  shooter(t,KOBE_TRAIN,x,y,1,st+.2,{look:[.6,-.6],smile:.3+.5*sun,brow:.7});
  const dd=t-(st+.2);if(dd>=0){const p=makePos(dd,x+40,y-34,R[0],R[1],.42,90);C=ctx;ball(p[0],p[1],11,dd*9)}}
 C=ctx;hoop(R[0],R[1],1,'front');
 // night darkness that lifts with the sunrise, plus one hanging lamp pool
 ctx.save();ctx.setTransform(1,0,0,1,0,0);const dk=lerp(.55,.05,sun);const dg=ctx.createRadialGradient(540,1150,120,540,1150,1100);dg.addColorStop(0,`rgba(4,6,18,${dk*.3})`);dg.addColorStop(1,`rgba(4,6,18,${dk})`);ctx.fillStyle=dg;ctx.fillRect(0,0,1080,1920);
 if(sun>0){ctx.globalCompositeOperation='screen';const sg=ctx.createLinearGradient(0,0,1080,1400);sg.addColorStop(0,`rgba(255,170,90,${.35*sun})`);sg.addColorStop(1,'rgba(255,170,90,0)');ctx.fillStyle=sg;ctx.fillRect(0,0,1080,1920)}ctx.restore();camT(ctx,1)}

/* ---------- WEIGHTS set: weight room ---------- */
function weightBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,'#1c2232');g.addColorStop(1,'#2c3446');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 c.fillStyle='rgba(170,200,230,.16)';c.fillRect(-60,90,480,260);c.strokeStyle='rgba(200,220,240,.3)';c.lineWidth=3;c.strokeRect(-60,90,480,260);
 c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.moveTo(20,90);c.lineTo(70,90);c.lineTo(10,350);c.lineTo(-40,350);c.fill();
 for(let i=0;i<8;i++){const x=-40+i*55;c.fillStyle='#14161e';c.fillRect(x,330,46,8);c.fillStyle='#3a3e4c';c.beginPath();c.arc(x+8,326,9,0,TAU);c.arc(x+38,326,9,0,TAU);c.fill()}
 c.fillStyle='#4a2a78';c.fillRect(-300,60,960,10);
 g=c.createLinearGradient(0,400,0,640);g.addColorStop(0,'#24262e');g.addColorStop(1,'#121318');c.fillStyle=g;c.fillRect(-300,400,960,300);
 c.save();c.globalCompositeOperation='screen';g=c.createRadialGradient(180,80,10,180,200,300);g.addColorStop(0,'rgba(255,230,190,.3)');g.addColorStop(1,'rgba(255,230,190,0)');c.fillStyle=g;c.fillRect(-100,-60,560,560);c.restore()}
function weightsFrame(t,sc){farPass(c=>weightBG(c,t));ctx.fillStyle='#1a1b22';ctx.fillRect(-300,470,960,300);ctx.fillStyle='rgba(255,255,255,.06)';for(let x=-300;x<660;x+=40)ctx.fillRect(x,470,1,300);
 const x=180,y=380,k=.26+.26*Math.sin((t-25.3)*4.6),bk=blink(t,BL_K);groundShadow(x,614,56);C=ctx;
 legs(t,x,y,1,{shorts:'#2a2a34',trim:'#fdb927',skin:KOBE.skin});
 person(t,Object.assign({},KOBE_TRAIN,{x,y,arm:'up',armK:k,armL:'up',armLK:k,brow:.85,worry:.45,smile:k>.45?-.2:0,open:k>.45?.18:0,look:[0,-.2],blink:bk}));
 const hy=y+lerp(140,-14,k),hw=lerp(42,52,k);ctx.save();ctx.strokeStyle='#c8ccd6';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-hw-40,hy);ctx.lineTo(x+hw+40,hy);ctx.stroke();
 for(const sd of [-1,1]){for(let i=0;i<2;i++){ctx.fillStyle=i?'#1a1c24':'#2c2f3c';ctx.beginPath();ctx.roundRect(x+sd*(hw+20+i*9)-4,hy-22+i*4,8,44-i*8,3);ctx.fill()}ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x+sd*(hw+20)-3,hy-20,2,40)}ctx.restore()}

/* ---------- STUDIO (full-screen graphics) ---------- */
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,(v==='vsA'||v==='vsB')?'#2a1838':(v==='most'||v==='most2')?'#1e2440':'#14284a','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,BL_K);
 if(v==='most'||v==='most2'){const quit=t>11.88,ash=t>11.1&&!quit,w=quit?(t-11.88)*150:0,x=180+w,y=455,s=.8;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a',amp:quit?1:0});
  person(t,Object.assign({},FOLK[0],{x,y:y-(quit?Math.abs(Math.sin(t*7.5))*3:0),s,blink:bk,worry:.8,brow:.2,smile:-.3,look:quit?[.9,.3]:[0,.7],lean:quit?.2:0,arm:ash?'chin':'down',armK:ash?E.spring(cl((t-11.1)/.3)):0,armL:ash?'chin':'down',armLK:ash?E.spring(cl((t-11.1)/.3)):0}))}
 else if(v==='body'){const x=180,y=362,s=.85,dr=E.io(cl((t-20.2)/.7));groundShadow(x,y+238*s,44);C=ctx;legs(t,x,y,s,{shorts:KOBE.outfit.col,trim:KOBE.outfit.col2,skin:KOBE.skin});
  person(t,Object.assign({},KOBE,{x,y:y+dr*4,s,blink:bk,worry:.3+dr*.5,brow:.4,look:[0,.2+dr*.3],smile:-.1-dr*.2,lean:-dr*.15,open:.1}))}
 else if(v==='hs'){const x=245,y=400,s=.95,hy=y+140*s,fl=614,u=Math.abs(Math.sin((t-21.2)*5.5)),by=lerp(fl-12,hy+14,u);groundShadow(x,y+238*s,50);C=ctx;legs(t,x,y,s,{shorts:KOBE.outfit.col,trim:KOBE.outfit.col2,skin:KOBE.skin});
  person(t,Object.assign({},KOBE,{x,y,s,blink:bk,arm:'down',armK:0,look:[.5,.6],brow:.6,smile:.5}));groundShadow(x+44*s,fl+2,14*(1-u*.5));C=ctx;ball(x+44*s,by,11*s,t*4)}
 else if(v==='nba'){const x=110,y=440,s=.85,fill=E.out(cl((t-23.9)/.75)),hs=E.spring(cl((t-23.4)/.4));groundShadow(x,y+238*s,44);C=ctx;legs(t,x,y,s,{shorts:KOBE.outfit.col,trim:KOBE.outfit.col2,skin:KOBE.skin});
  for(const [bx,top,col,lab,k] of [[215,470,KC.teal,'35',hs],[285,175,KC.orange,'82+',fill]]){const base=640,h=(base-top)*k;ctx.fillStyle='rgba(10,14,30,.6)';ctx.fillRect(bx-26,top,52,base-top);ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(bx-24,base-h,48,h,[8,8,0,0]);ctx.fill();
   if(k>.6){ctx.globalAlpha=cl((k-.6)*3);ktext(lab,bx,base-h+(bx>250?30:-10),bx>250?18:22,{col:bx>250?KC.ink:KC.cream,stroke:bx>250?0:undefined});ctx.globalAlpha=1}}
  ktext('HIGH SCHOOL',215,630,10,{col:KC.cream,stroke:0});ktext('NBA',285,630,11,{col:KC.cream,stroke:0});
  person(t,Object.assign({},KOBE,{x,y,s,blink:bk,look:[.5,-.9],brow:.9,worry:.6,smile:-.2,open:.25}))}}

/* ---------- STAGE: "you", failing in public ---------- */
function stageFrame(t,sc){const v=sc.v;farPass(c=>stageBG(c,t,{wall:[60,60,140]}));
 ctx.fillStyle='#1a1222';ctx.fillRect(-300,470,960,300);spotOn(180,470,.9);
 const x=180,y=390,s=.9,up=v==='you2'?E.spring(cl((t-37.95)/.4)):0;groundShadow(x,y+238*s,46);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a'});
 person(t,Object.assign({},FOLK[1],{x,y:y-up*4,s,blink:blink(t,[36.9,38.6]),worry:lerp(1,0,up),brow:lerp(.2,.8,up),look:[lerp(0,0,up),lerp(.7,-.1,up)],smile:lerp(-.35,.45,up),lean:lerp(-.25,0,up)}));
 crowdFG(t,{jump:v==='you1'?2:.4})}

/* ---------- Iris's desk prop: a basketball ---------- */
function deskProp(t,sc){const x=250,y=436;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+15,22,4,0,0,TAU);ctx.fill();ctx.restore();C=ctx;ball(x,y,16,.4)}
