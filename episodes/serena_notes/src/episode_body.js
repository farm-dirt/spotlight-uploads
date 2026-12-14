/* ---------- episode: Why Serena Williams read notes to herself ---------- */
const SCENES=[
 {s:0,e:1.40,set:'court',v:'hook',desc:'CU: low tilted angle, Serena on the changeover chair reads a small paper note, calm'},
 {s:1.40,e:2.25,set:'court',v:'note',desc:'INS: the paper note fills the frame, handwritten lines draw on'},
 {s:2.25,e:3.50,set:'court',v:'match',desc:'WIDE: grass court, Serena swings her racket in the middle of a match'},
 {s:3.50,e:5.55,set:'court',v:'year',desc:'INS: empty grass court with net and white lines, a year counter to 2002'},
 {s:5.55,e:6.65,set:'court',v:'chair',desc:'MED: Serena sits on the bench between games, towel on her shoulder'},
 {s:6.65,e:8.35,set:'court',v:'unfold',desc:'ECU: her hands unfold a small folded paper'},
 {s:8.35,e:9.80,set:'studio',v:'most',desc:'MED: a fan smiles, hand on hip, sure of talent'},
 {s:9.80,e:11.25,set:'studio',v:'talent',desc:'INS: a big gold star glows, just talent'},
 {s:11.25,e:13.40,set:'court',v:'script',desc:'CU: Serena reads, gold lines float from the note to her head'},
 {s:13.40,e:14.55,set:'court',v:'cue',desc:'INS: the note close up, a line draws on'},
 {s:14.55,e:15.85,set:'court',v:'ball',desc:'POV: a tennis ball flies toward the camera over the net'},
 {s:15.85,e:17.95,set:'court',v:'focus',desc:'ECU: Serena eyes steady and focused, background soft'},
 {s:17.95,e:19.75,set:'desk',v:'interesting',desc:'IRIS: Iris leans in, here is where it gets interesting'},
 {s:19.75,e:21.90,set:'studio',v:'selftalk',desc:'INS: a big brain lights up with a speech bubble, self talk'},
 {s:21.90,e:23.20,set:'court',v:'loud',desc:'CU: Serena under pressure, messy scribbles swirl around her head'},
 {s:23.20,e:24.45,set:'court',v:'loud2',desc:'ECU: Serena face tense, scribbles spin faster'},
 {s:24.45,e:26.65,set:'studio',v:'better',desc:'INS: two panels, a loud messy voice versus a clear written line'},
 {s:26.65,e:28.75,set:'court',v:'win',desc:'WIDE: low angle, Serena raises her racket, confetti, the crowd cheers'},
 {s:28.75,e:30.45,set:'studio',v:'venus',desc:'INS: two portraits, Serena and her sister Venus, the final'},
 {s:30.45,e:32.15,set:'desk',v:'magic',desc:'IRIS: Iris shakes her head kindly, a note is not magic'},
 {s:32.15,e:33.90,set:'court',v:'hit',desc:'INS: the note lies on the bench while a ball bounces past it'},
 {s:33.90,e:35.95,set:'court',v:'next',desc:'MED: Serena in ready stance, a gold arrow points to the next point'},
 {s:35.95,e:37.95,set:'studio',v:'you',desc:'CU: a nervous viewer, sweat drops, before a big moment'},
 {s:37.95,e:39.30,set:'studio',v:'end',desc:'MED: the viewer writes one line and smiles'},
 {s:39.30,e:41,set:'court',v:'loop',desc:'CU: Serena reads her note on the bench, loops to the start'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=19.0;
SHAKES.push([28.22,2]);

/* ---------- cast ---------- */
// Serena Williams, Wimbledon 2002 (age 20): dark hair pulled back in a bun, all-white tennis dress, white wristbands, no logos
const SW={skin:'#6b4430',cheek:.3,hair:{style:'bun',col:'#1a1210'},browCol:'#1a1210',outfit:{type:'tee',col:'#f4f3ee',col2:'#d8d6cc',sleeve:'none'},seed:5};
// Venus Williams, 2002: hair pulled back, white dress (sister, opponent in the final)
const VW={skin:'#5e3a28',cheek:.3,hair:{style:'long',col:'#2a1a12'},browCol:'#1a1210',outfit:{type:'tee',col:'#f4f3ee',col2:'#d8d6cc',sleeve:'none'},seed:8};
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
  if(o.solid){C.fillStyle=o.solid;C.fill(p)}else{const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#1a2238');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#5a6a98');C.fillStyle=g;C.fill(p)}
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.28*s)}}
function backGlow(x,y,r,col='255,214,150',a=.55){if(r<=0)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function flare(x,y,a,t){ctx.save();ctx.globalCompositeOperation='screen';const p=.85+.15*Math.sin(t*3);const g=ctx.createRadialGradient(x,y,1,x,y,70*p);g.addColorStop(0,`rgba(255,240,210,${.5*a})`);g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);
 ctx.fillStyle=`rgba(255,235,200,${.25*a})`;ctx.fillRect(x-120*p,y-1.48,240*p,3);ctx.restore()}
function sparkles(t,x,y,w,h,n,col){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const px=x+((i*97)%w),py=y+((i*53)%h)-((t*20+i*7)%h)*.3,a=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillStyle=`rgba(${col||'255,240,200'},${a*.8})`;ctx.beginPath();ctx.arc(px,py,1.2+(i%3)*.6,0,TAU);ctx.fill()}ctx.restore()}
// a tennis ball (no logos)
function tball(x,y,r,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='#d8e84a';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(-r*.35,-r*.35,r*.3,0,TAU);ctx.fill();
 ctx.strokeStyle='#f8f8f0';ctx.lineWidth=Math.max(1,r*.12);ctx.beginPath();ctx.arc(-r*1.1,0,r*.9,-.9,.9);ctx.stroke();ctx.beginPath();ctx.arc(r*1.1,0,r*.9,Math.PI-.9,Math.PI+.9);ctx.stroke();ctx.restore()}
// a plain racket
function racket(x,y,ang,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.fillStyle='#2a2a34';ctx.beginPath();ctx.roundRect(-3,-4,6,34,3);ctx.fill();
 ctx.strokeStyle='#e8e4d8';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,-30,17,24,0,0,TAU);ctx.stroke();ctx.save();ctx.beginPath();ctx.ellipse(0,-30,15,22,0,0,TAU);ctx.clip();
 ctx.strokeStyle='rgba(240,240,230,.55)';ctx.lineWidth=.8;for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(i*3.5,-56);ctx.lineTo(i*3.5,-4);ctx.stroke();ctx.beginPath();ctx.moveTo(-18,-30+i*5);ctx.lineTo(18,-30+i*5);ctx.stroke()}ctx.restore();ctx.restore()}
// racket in the right hand of a person
function racketIn(t,o,ang){const [[ex,ey],[hx,hy]]=armJoints(1,o.arm||'down',o.armK??1,t),s=o.s||1;racket(o.x+hx*s,o.y+hy*s,ang??-.4,s*1.7)}
// the handwritten note: wavy lines that draw on (p 0..1)
function note(x,y,w,h,p=1,o={}){const c=ctx;c.save();c.translate(x,y);c.rotate(o.rot||-.04);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=10;c.fillStyle='#f6f1e2';c.fillRect(-w/2,-h/2,w,h);c.shadowColor='transparent';
 c.strokeStyle='rgba(120,150,200,.35)';c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(-w/2,-h/2+i*h/6);c.lineTo(w/2,-h/2+i*h/6);c.stroke()}
 c.strokeStyle='#2a3a6a';c.lineWidth=Math.max(1.2,w*.018);c.lineCap='round';for(let i=0;i<4;i++){const q=cl(p*4-i);if(q<=0)continue;const ly=-h/2+(i+1)*h/6-h*.03,lw=w*(.55+.2*Math.sin(i*2.3))*q;c.beginPath();for(let k=0;k<=24;k++){const xx=-w*.38+lw*k/24;c.lineTo(xx,ly+Math.sin(k*1.7+i)*h*.018)}c.stroke()}
 if(o.fold){c.strokeStyle='rgba(0,0,0,.15)';c.beginPath();c.moveTo(0,-h/2);c.lineTo(0,h/2);c.stroke()}c.restore()}
function towel(x,y,s){ctx.fillStyle='#ecece4';ctx.beginPath();ctx.roundRect(x-34*s,y,24*s,60*s,6*s);ctx.fill();ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(x-34*s,y+40*s,24*s,4*s)}
function scribbles(t,x,y,k){ctx.save();ctx.strokeStyle=`rgba(255,120,110,${.85*k})`;ctx.lineWidth=2.5;ctx.lineCap='round';for(let i=0;i<6;i++){const a=t*1.6+i*1.05,r=95+10*Math.sin(t*3+i),cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r*.6;ctx.beginPath();for(let j=0;j<14;j++){ctx.lineTo(cx+Math.cos(j*2.1+t*5)*12*k,cy+Math.sin(j*1.7+t*4)*9*k)}ctx.stroke()}ctx.restore()}
function sweat(t,x,y,s){ctx.save();for(let i=0;i<3;i++){const d=((t*1.1+i*.33)%1);ctx.globalAlpha=(1-d)*.9;ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.ellipse(x+(i-1)*34*s,y+d*30*s,2.57*s,3.75*s,0,0,TAU);ctx.fill()}ctx.restore()}
function crowdBand(c,y){for(let r=0;r<3;r++)for(let i=-12;i<22;i++){const x=i*20+(r%2)*10;c.fillStyle=['#5a4a6a','#7a5a4a','#4a5a7a','#8a7a5a'][(i+r*3+40)%4];c.beginPath();c.arc(x,y+r*16,7,0,TAU);c.fill();c.fillRect(x-7,y+r*16,14,10)}}

/* ---------- COURT set: grass court, net, dark green wall, crowd ---------- */
function courtBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,260);g.addColorStop(0,'#1a2a22');g.addColorStop(1,'#2c4434');c.fillStyle=g;c.fillRect(-300,-140,960,420);
 crowdBand(c,40);c.fillStyle='#1e4a32';c.fillRect(-300,150,960,120);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(-300,150,960,4);
 g=c.createLinearGradient(0,270,0,640);g.addColorStop(0,'#4e8a3a');g.addColorStop(1,'#6aa84a');c.fillStyle=g;c.fillRect(-300,270,960,420);
 for(let i=0;i<8;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';c.fillRect(-300,270+i*44,960,44)}
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.beginPath();c.moveTo(-20,300);c.lineTo(380,300);c.moveTo(40,300);c.lineTo(-60,640);c.moveTo(320,300);c.lineTo(420,640);c.moveTo(180,300);c.lineTo(180,380);c.stroke();
 c.fillStyle='#e8e8e0';c.fillRect(-40,330,440,4);c.strokeStyle='rgba(20,20,20,.55)';c.lineWidth=1;for(let i=-40;i<400;i+=6){c.beginPath();c.moveTo(i,334);c.lineTo(i,372);c.stroke()}for(let j=334;j<372;j+=6){c.beginPath();c.moveTo(-40,j);c.lineTo(400,j);c.stroke()}
 c.fillStyle='#2a2a2a';c.fillRect(-44,328,5,48);c.fillRect(396,328,5,48);
 c.save();c.globalCompositeOperation='screen';const lg=c.createRadialGradient(180,40,10,180,40,320);lg.addColorStop(0,'rgba(255,240,200,.3)');lg.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=lg;c.fillRect(-100,-100,560,600);c.restore()}
function bench(x,y){ctx.fillStyle='#2e5a3e';ctx.fillRect(x-80,y,160,14);ctx.fillStyle='#244a32';ctx.fillRect(x-74,y+14,8,40);ctx.fillRect(x+66,y+14,8,40);ctx.fillStyle='#2e5a3e';ctx.fillRect(x-80,y-70,160,12)}
function courtFrame(t,sc){const v=sc.v;farPass(c=>courtBG(c,t));C=ctx;const bk=blink(t,BL_P);
 const S=(m)=>{const o=Object.assign({},SW,{blink:bk},m);person(t,o);return o};
 if(v==='hook'||v==='loop'){backGlow(170,380,170,'255,214,150',.5);bench(175,470);const r=v==='loop'?1:t/1.4;S({x:170,y:400,s:1,look:[.2,.6],brow:lerp(.4,.7,r),smile:.25,lean:.04*Math.sin(t*2)});towel(170,462,1);
  note(205,505,62,76,v==='loop'?1:cl(.3+t/1.1),{rot:-.18});flare(240,270,.5,t)}
 else if(v==='cue'){ctx.fillStyle='rgba(10,20,14,.55)';ctx.fillRect(-100,-100,560,800);note(180,325,180,210,.25+cl((t-13.6)/.8)*.75,{rot:.03})}
 else if(v==='note'){ctx.fillStyle='rgba(10,20,14,.55)';ctx.fillRect(-100,-100,560,800);const k=E.spring(cl((t-1.40)/.35));note(180,350,lerp(170,230,k),lerp(210,290,k),cl((t-1.45)/.75),{rot:-.03});
  ctx.fillStyle='#6b4430';ctx.beginPath();ctx.roundRect(40,430,60,22,10);ctx.fill();ctx.beginPath();ctx.roundRect(262,430,60,22,10);ctx.fill()}
 else if(v==='match'){const x=150,y=360,s=.72,sw=Math.sin(cl((t-2.4)/.6)*Math.PI);groundShadow(x,y+238*s,26);C=ctx;legs(t,x,y,s,{solid:'#6b4430',shoe:'#f4f4f0',ph:t*6,amp:.3});
  const o=S({x,y,s,look:[.8,-.2],brow:.9,smile:.1,open:.2,arm:'point',armK:.4+.6*sw,lean:.06*sw});racketIn(t,o,lerp(-.4,1.2,sw));const p=cl((t-2.5)/.9);tball(lerp(x+40,330,p),lerp(y+60,300,p)-Math.sin(p*Math.PI)*60,6,t*8)}
 else if(v==='year'){sparkles(t,20,200,320,200,14);const x=lerp(120,200,cl((t-3.5)/2)),y=372,s=.55;groundShadow(x,y+238*s,20);C=ctx;legs(t,x,y,s,{solid:'#6b4430',shoe:'#f4f4f0',ph:t*6,amp:.7});const o=S({x,y,s,look:[.6,-.3],brow:.8,smile:.4});racketIn(t,o,.2)}
 else if(v==='chair'){bench(180,470);S({x:180,y:400,s:1,look:[-.2,.2],brow:.5,smile:.1,worry:.2,lean:-.04});towel(180,460,1);sweat(t,180,330,1)}
 else if(v==='unfold'){ctx.fillStyle='rgba(10,20,14,.45)';ctx.fillRect(-100,-100,560,800);const k=E.out(cl((t-6.75)/.6));ctx.save();ctx.translate(180,360);ctx.scale(lerp(.25,1,k),1);note(0,0,180,220,k>.9?cl((t-7.4)/.8):0,{fold:k<.95});ctx.restore();
  ctx.fillStyle='#6b4430';ctx.beginPath();ctx.ellipse(180-lerp(30,100,k),460,26,16,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(180+lerp(30,100,k),460,26,16,0,0,TAU);ctx.fill()}
 else if(v==='script'){bench(180,480);S({x:180,y:405,s:1,look:[.1,.6],brow:.8,smile:.35});note(215,515,60,74,1,{rot:-.15});const k=cl((t-11.9)/1.2);ctx.save();ctx.globalCompositeOperation='screen';
  for(let i=0;i<4;i++){const p=((t-11.9)*.8+i*.25)%1;if(k<=0)break;ctx.strokeStyle=`rgba(242,183,80,${(1-p)*.9})`;ctx.lineWidth=3;ctx.beginPath();const yy=lerp(470,330,p),xx=lerp(215,180,p)+Math.sin(p*6+i)*12;ctx.moveTo(xx-18,yy);ctx.lineTo(xx+18,yy);ctx.stroke()}ctx.restore();backGlow(180,330,90*k,'255,200,120',.5)}
 else if(v==='ball'){const p=cl((t-14.55)/1.3),r=lerp(6,70,p*p);backGlow(180,330,120,'230,255,140',.25);tball(lerp(220,180,p),lerp(300,350,p),r,t*6);ctx.save();ctx.globalAlpha=.4*p;ctx.strokeStyle='#f0ffc0';ctx.lineWidth=2;for(let i=0;i<6;i++){const a=i*1.05;ctx.beginPath();ctx.moveTo(180+Math.cos(a)*r*1.2,350+Math.sin(a)*r*1.2);ctx.lineTo(180+Math.cos(a)*r*1.8,350+Math.sin(a)*r*1.8);ctx.stroke()}ctx.restore()}
 else if(v==='focus'){ctx.fillStyle='rgba(10,20,14,.35)';ctx.fillRect(-100,-100,560,800);backGlow(180,400,140,'255,214,150',.4);S({x:180,y:400,s:1,look:[0,0],brow:lerp(.6,1,cl((t-16.9)/.4)),smile:.05,worry:0});if(t>17.35)react(t,17.35,17.95,240,330,'sparkle')}
 else if(v==='loud'||v==='loud2'){const k=E.out(cl((t-22.2)/.5))*(v==='loud2'?1.3:1);S({x:180,y:400,s:1,look:[-.3,.1],brow:.3,worry:.8,smile:-.25,open:.15});sweat(t,180,330,1);scribbles(t,180,370,k)}
 else if(v==='win'){const x=180,y=355,s=.7,f=E.spring(cl((t-28.22)/.35));backGlow(x,380,170,'255,200,120',.55);groundShadow(x,y+238*s,28);C=ctx;legs(t,x,y,s,{solid:'#6b4430',shoe:'#f4f4f0'});
  const o=S({x,y,s,look:[0,-.4],brow:1,smile:.9,happy:t>28.3?1:0,arm:'up',armK:f});racketIn(t,o,-.1);flare(x,y-60,.7*f,t);if(t>28.22)burst(t,28.22,x,y-40,{n:30});if(t>28.45)burst(t,28.45,x-60,y-80,{n:20});if(t>28.6)burst(t,28.6,x+60,y-70,{n:20});crowdFG(t,{jump:1.6});backGlow(180,560,220,'255,210,150',.35)}
 else if(v==='hit'){bench(180,440);note(150,432,70,84,1,{rot:-.05});const p=((t-32.2)*.9)%1;tball(lerp(-20,380,p),lerp(300,420,p)-Math.abs(Math.sin(p*Math.PI*2))*70,8,t*8);if(t>32.7)react(t,32.7,33.9,150,370,'?')}
 else{const x=170,y=360,s=.72,k=E.out(cl((t-35.0)/.5));groundShadow(x,y+238*s,26);C=ctx;legs(t,x,y,s,{solid:'#6b4430',shoe:'#f4f4f0'});const o=S({x,y,s,look:[.9,-.3],brow:.9,smile:.15,lean:.05,arm:'point',armK:.5});racketIn(t,o,.5);
  ctx.save();ctx.strokeStyle=KC.gold;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+40,y-10);ctx.lineTo(x+40+110*k,y-30*k);ctx.stroke();if(k>.8){ctx.fillStyle=KC.gold;ctx.beginPath();ctx.moveTo(x+160,y-34);ctx.lineTo(x+140,y-46);ctx.lineTo(x+144,y-20);ctx.fill()}ctx.restore();if(k>.8)tball(x+175,y-36,8,t*4)}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='selftalk'||v==='better'?'#3a2418':v==='venus'?'#1e3a2a':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,BL_P);
 if(v==='most'){const x=180,y=380,s=.82;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:.7,smile:.3,look:[-.4,-.3],arm:'hip',armK:E.spring(cl((t-9.0)/.35))}))}
 else if(v==='talent'){const k=E.spring(cl((t-9.85)/.4));backGlow(180,360,160*k,'255,200,120',.6);ctx.save();ctx.translate(180,360);ctx.scale(k*2.6,k*2.6);ctx.rotate(.1*Math.sin(t*2));icon('star',0,0,1,KC.gold);ctx.restore();sparkles(t,40,220,280,260,18)}
 else if(v==='selftalk'){const k=E.spring(cl((t-20.6)/.4));if(k>0){ctx.save();ctx.translate(255,430);ctx.scale(k,k);ctx.fillStyle=KC.cream;ctx.beginPath();ctx.roundRect(-60,-34,120,62,18);ctx.fill();ctx.beginPath();ctx.moveTo(-30,26);ctx.lineTo(-50,50);ctx.lineTo(-8,26);ctx.fill();ctx.fillStyle='#2a3a6a';for(let i=0;i<3;i++)ctx.fillRect(-42,-18+i*15,lerp(60,84,(i%2)),5);ctx.restore()}if(t>21.2)burst(t,21.2,255,430,{n:8})}
 else if(v==='better'){versus(t,{t0:24.45,t1:26.65,y:340,h:190,left:{title:'LOUD',col:'#5a2a3a',draw:(x,y)=>{portrait(t,x,y,46,Object.assign({},SW,{brow:.3,worry:.9,smile:-.2}));scribbles(t,x,y,.5)}},right:{title:'CLEAR',col:'#2a4a3a',draw:(x,y)=>note(x,y,70,86,cl((t-25.3)/.8))}})}
 else if(v==='venus'){versus(t,{t0:28.75,t1:30.45,y:340,h:190,left:{title:'SERENA',col:'#2a4a3a',draw:(x,y)=>{backGlow(x,y,80,'255,200,120',.6);portrait(t,x,y,46,Object.assign({},SW,{brow:1,smile:.8,happy:1}))}},right:{title:'VENUS',col:'#2a3358',draw:(x,y)=>portrait(t,x,y,46,Object.assign({},VW,{brow:.6,smile:.4}))}})}
 else if(v==='you'){person(t,Object.assign({},FOLK[1],{x:180,y:400,s:1,blink:bk,look:[.5,-.3],brow:.3,worry:.8,smile:-.15}));sweat(t,180,330,1);react(t,36.4,37.95,245,320,'sweat')}
 else{const k=E.spring(cl((t-38.0)/.4));person(t,Object.assign({},FOLK[1],{x:150,y:400,s:1,blink:bk,look:[.6,.5],brow:.8,worry:0,smile:lerp(0,.6,cl((t-39)/.4))}));note(250,470,lerp(10,70,k),lerp(12,86,k),cl((t-38.1)/.6),{rot:.1});if(t>38.8)react(t,38.8,39.3,230,320,'sparkle')}}

/* ---------- Iris's desk prop: a folded note and a tennis ball ---------- */
function deskProp(t,sc){ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(262,436,20,4,0,0,TAU);ctx.fill();ctx.restore();note(225,428,34,26,1,{rot:-.2});tball(262,422,13,.3)}
