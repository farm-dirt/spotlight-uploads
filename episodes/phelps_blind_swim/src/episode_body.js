/* ---------- episode: How Michael Phelps won a final he could not see ---------- */
const SCENES=[
 {s:0,e:1.61,set:'pool',v:'hook',desc:'HOOK: Phelps bursts up mid butterfly, goggles filling'},
 {s:1.61,e:3.07,set:'pool',v:'eyes',desc:'ECU: goggles full of water'},
 {s:3.07,e:4.09,set:'desk',v:'secret',desc:'Iris: the secret?'},
 {s:4.09,e:5.92,set:'deck',v:'head',desc:'Headphones, eyes closed, race in his head'},
 {s:5.92,e:7.88,set:'studio',v:'most',desc:'Most people think practice'},
 {s:7.88,e:9.68,set:'studio',v:'most2',desc:'Pool, clock, coach cards'},
 {s:9.68,e:11.6,set:'deck',v:'homework',desc:'Coach gives him homework'},
 {s:11.6,e:12.89,set:'room',v:'night',desc:'Every night and morning'},
 {s:12.89,e:15.35,set:'room',v:'picture',desc:'Picture the perfect race in slow motion'},
 {s:15.35,e:17.53,set:'room',v:'wrong',desc:'He pictured what could go wrong'},
 {s:17.53,e:19.33,set:'pool',v:'blocks',desc:'Beijing 2008: on the blocks, dive'},
 {s:19.33,e:21.11,set:'pool',v:'fill',desc:'ECU: goggles fill with water'},
 {s:21.11,e:23.2,set:'pool',v:'pov',desc:'POV: last lap, cannot see'},
 {s:23.2,e:24.44,set:'pool',v:'calm',desc:'Close: he does not panic'},
 {s:24.44,e:25.88,set:'pool',v:'count',desc:'Counting strokes'},
 {s:25.88,e:26.79,set:'pool',v:'touch',desc:'Touches the wall: gold'},
 {s:26.79,e:27.97,set:'studio',v:'board',desc:'Scoreboard: world record'},
 {s:27.97,e:28.96,set:'desk',v:'turns',desc:'Iris: turns out'},
 {s:28.96,e:30.3,set:'studio',v:'brain',desc:'Practice in your head works'},
 {s:30.3,e:31.53,set:'desk',v:'catch',desc:'Iris: but there is a catch'},
 {s:31.53,e:32.78,set:'studio',v:'boost',desc:'A small boost'},
 {s:32.78,e:34.83,set:'pool',v:'laps',desc:'Training laps, coach on deck'},
 {s:34.83,e:36.53,set:'stage',v:'you1',desc:'Something scares you'},
 {s:36.53,e:38.24,set:'stage',v:'you2',desc:'Play it in your head first'},
 {s:38.24,e:40.0,set:'deck',v:'bad',desc:'Even the bad parts'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=28.3;
SHAKES.push([0.05,2],[25.9,3],[16.75,2]);

/* ---------- cast (Phelps, 2008, age 23: short dark-brown hair; plain black cap + dark goggles in the pool; NO flag, name or brand) ---------- */
const PSKIN='#f2cbaa';
const PH={skin:PSKIN,hair:{style:'short',col:'#3b2a1e'},browCol:'#3b2a1e',outfit:{type:'tee',col:'#1d2a4c',col2:'#e8e8ee'},seed:4};
const PH_SWIM={skin:PSKIN,hair:{style:'short',col:'#15161c'},browCol:'#3b2a1e',outfit:{type:'tee',col:PSKIN,col2:PSKIN},seed:4};
const PH_BED=Object.assign({},PH,{outfit:{type:'tee',col:'#8a93a6',col2:'#d8dce6'}});
const COACH={skin:'#eec3a4',hair:{style:'receding',col:'#4a3a30'},browCol:'#4a3a30',stubble:1,outfit:{type:'tee',col:'#c9ced8',col2:'#8a93a6'},seed:8};
const FOLK=[
 {skin:'#e8b894',hair:{style:'bun',col:'#3a2418'},browCol:'#3a2418',outfit:{type:'sweater',col:'#5a7fa0',col2:'#d8d0c0'},seed:7},
 {skin:'#c99070',hair:{style:'curls',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
];
const OTHERS=[{skin:'#d9a982',hair:{style:'short',col:'#141418'},browCol:'#2a1a12',outfit:{type:'tee',col:'#d9a982',col2:'#d9a982'},seed:11},
 {skin:'#f0d0b4',hair:{style:'short',col:'#141418'},browCol:'#6a4a2a',outfit:{type:'tee',col:'#f0d0b4',col2:'#f0d0b4'},seed:13}];
const BL_P=[1.1,4.6,10.3,23.9,33.4,35.6];

/* ---------- helpers ---------- */
function farPass(draw){draw(bgC.getContext('2d'));ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#05070f';ctx.fillRect(0,0,1080,1920);
 const close=cl((CAM.s-1)/1.5);ctx.filter=`blur(${(2+close*8).toFixed(1)}px)`;ctx.drawImage(bgC,0,0);ctx.filter='none';camT(ctx,1);C=ctx}
function groundShadow(x,y,w){ctx.save();ctx.filter='blur(5px)';ctx.fillStyle='rgba(10,6,14,.45)';ctx.beginPath();ctx.ellipse(x,y,w,w*.16,0,0,TAU);ctx.fill();ctx.restore()}
// legs: o.shorts = knee-length suit over skin legs; otherwise trousers. y = head y
function legs(t,x,y,s,o={}){const ph=o.ph??t*7.5,amp=o.amp??0,hip=y+146*s,len=96*s,sc=o.shoe||'#f0f0f0';
 const L=[];for(const sd of [-1,1]){const a=sd<0?ph:ph+Math.PI,fx=x+sd*15*s+Math.sin(a)*22*s*amp,lift=Math.max(0,Math.cos(a))*11*s*amp;L.push([sd,fx,hip+len-lift,lift])}
 L.sort((a,b)=>b[3]-a[3]);
 for(const [sd,fx,fy] of L){const p=new Path2D();cap(p,x+sd*15*s,hip,fx,fy,(o.shorts?15:19)*s,(o.shorts?12:15)*s);
  if(o.shorts){C.fillStyle=o.skin;C.fill(p);C.fillStyle='rgba(0,0,0,.15)';C.fill(p);
   const q=new Path2D();cap(q,x+sd*13*s,hip-6*s,lerp(x+sd*15*s,fx,.55)+sd*2*s,lerp(hip,fy,.55),24*s,19*s);C.fillStyle=o.shorts;C.fill(q);
   if(o.barefoot){C.fillStyle=o.skin;C.beginPath();C.ellipse(fx+3*s,fy+5*s,13*s,6*s,0,0,TAU);C.fill();continue}}
  else{const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#1a2238');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#5a6a98');C.fillStyle=g;C.fill(p)}
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.5*s)}}
// world -> screen (UI space) for the current camera
function w2s(x,y){return [180+(x-CAM.fx-CAM.dx)*CAM.s,320+(y-CAM.fy-CAM.dy)*CAM.s]}
// swim goggles on a person drawn at (x,y,s): dark rims, smoky lenses, water level fill 0..1
function goggles(t,x,y,s,fill=0){C=ctx;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.strokeStyle='#121318';ctx.lineWidth=5.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-HR-1,0);ctx.quadraticCurveTo(-36,3,-29,3);ctx.moveTo(33,3);ctx.quadraticCurveTo(40,3,HR+1,0);ctx.stroke();
 ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-5,4);ctx.quadraticCurveTo(2,0,9,4);ctx.stroke();
 for(const sd of [-1,1]){const gx=sd*16+2,gy=4;const L=new Path2D();L.ellipse(gx,gy,12,8.5,0,0,TAU);
  ctx.fillStyle=fill>0?'rgba(18,28,50,.6)':'rgba(70,140,210,.55)';ctx.fill(L);
  if(fill>0){ctx.save();ctx.clip(L);const lv=gy+8.5-17*fill;ctx.fillStyle='rgba(110,215,255,.95)';ctx.beginPath();ctx.moveTo(gx-13,gy+10);ctx.lineTo(gx-13,lv);for(let i=0;i<=13;i++){const xx=gx-13+i*2;ctx.lineTo(xx,lv+Math.sin(xx*.8+t*14)*.9)}ctx.lineTo(gx+13,gy+10);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=1.3;ctx.beginPath();for(let i=0;i<=13;i++){const xx=gx-13+i*2,yy=lv+Math.sin(xx*.8+t*14)*.9;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke();
   ctx.fillStyle='rgba(235,250,255,.8)';for(let i=0;i<3;i++){const ph=((t*1.3+i*.37+sd*.2)%1),bx=gx-6+i*6,by=gy+8-ph*17*fill;if(by>lv)ctx.beginPath(),ctx.arc(bx,by,1.1,0,TAU),ctx.fill()}ctx.restore()}
  ctx.strokeStyle='#121318';ctx.lineWidth=4;ctx.stroke(L);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(gx-3,gy-2,5,Math.PI*1.1,Math.PI*1.5);ctx.stroke()}
 ctx.restore()}
// over-ear headphones (plain, no brand)
function headphones(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#202230';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,-2,HR+5,Math.PI*1.08,Math.PI*1.92);ctx.stroke();
 for(const sd of [-1,1]){ctx.fillStyle='#202230';ctx.beginPath();ctx.roundRect(sd*(HR+3)-7,-8,14,26,6);ctx.fill();ctx.fillStyle='#3a6ab0';ctx.beginPath();ctx.roundRect(sd*(HR+3)-3,-4,6,18,3);ctx.fill()}ctx.restore()}
// pool water surface from yTop down (world coords, ctx)
function water(t,yTop,o={}){const g=ctx.createLinearGradient(0,yTop,0,yTop+240);g.addColorStop(0,o.c1||'#3fb0e0');g.addColorStop(1,o.c2||'#0b4374');
 const P=new Path2D();P.moveTo(-300,900);P.lineTo(-300,yTop);for(let x=-300;x<=660;x+=8)P.lineTo(x,yTop+Math.sin(x*.05+t*5)*2.2+Math.sin(x*.13-t*3)*1.2);P.lineTo(660,900);P.closePath();
 ctx.fillStyle=g;ctx.fill(P);ctx.save();ctx.clip(P);ctx.globalCompositeOperation='screen';ctx.strokeStyle='rgba(200,240,255,.3)';ctx.lineWidth=1.2;
 for(let i=0;i<12;i++){const yy=yTop+10+i*i*2.4,xo=(t*22+i*37)%80;ctx.beginPath();for(let x=-300+xo-80;x<660;x+=80){ctx.moveTo(x,yy);ctx.quadraticCurveTo(x+12,yy-2.5,x+26,yy)}ctx.stroke()}ctx.restore();
 ctx.strokeStyle='rgba(235,250,255,.75)';ctx.lineWidth=1.6;ctx.beginPath();for(let x=-300;x<=660;x+=8){const yy=yTop+Math.sin(x*.05+t*5)*2.2+Math.sin(x*.13-t*3)*1.2;x===-300?ctx.moveTo(x,yy):ctx.lineTo(x,yy)}ctx.stroke()}
function rope(y,t,s=1){for(let x=-300;x<660;x+=9*s){const i=Math.round(x/(9*s));ctx.fillStyle=i%6<3?'#e8c23a':'#2f6fd0';ctx.beginPath();ctx.ellipse(x,y+Math.sin(x*.05+t*4)*1.5,4.2*s,3.2*s,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(x-1.2*s,y-1.2*s+Math.sin(x*.05+t*4)*1.5,1.2*s,0,TAU);ctx.fill()}}
function splash(t,t0,x,y,s=1,n=14){const d=t-t0;if(d<0||d>.6)return;const r=rng(Math.abs(Math.floor(t0*100))+7);ctx.save();for(let i=0;i<n;i++){const a=-Math.PI*(.1+r()*.8),sp=(60+r()*90)*s,px=x+Math.cos(a)*sp*d,py=y+Math.sin(a)*sp*d+260*d*d*s;
 ctx.globalAlpha=1-d/.6;ctx.fillStyle=i%3?'rgba(235,250,255,.95)':'rgba(150,215,245,.9)';ctx.beginPath();ctx.arc(px,py,(1.6+r()*2.2)*s,0,TAU);ctx.fill()}ctx.restore()}
// butterfly swimmer, head-on: head lifts to breathe as both arms sweep over; water hides the body
function flyer(t,look,x,y,s,o={}){const P=o.P||.66,t0=o.t0||0,ph=((((t-t0)/P)%1)+1)%1,lift=Math.sin(ph*Math.PI),wl=y+(o.wl??58)*s,hy=y+(1-lift)*14*s;
 C=ctx;person(t,Object.assign({},look,{x,y:hy,s,arm:'up',armK:.15+.85*lift,armL:'up',armLK:.15+.85*lift,blink:o.blink??blink(t,BL_P),lean:0},o.face||{}));
 goggles(t,x,hy,s,o.fill??0);
 water(t,wl,o.wcol||{});
 ctx.save();ctx.fillStyle='rgba(240,252,255,.7)';ctx.beginPath();ctx.ellipse(x,wl+2*s,(58+lift*16)*s,(5+lift*3)*s,0,0,TAU);ctx.fill();ctx.restore();
 const cyc=Math.floor((t-t0)/P);for(let k=cyc-1;k<=cyc;k++){const te=t0+k*P+P*.92;for(const sd of [-1,1])splash(t,te,x+sd*55*s,wl,s,9)}
 return {ph,lift,hy,wl}}

/* ---------- POOL set: big Olympic arena at night (no logos) ---------- */
const RA=rng(57),fans=[];for(let j=0;j<8;j++)for(let i=0;i<28;i++)fans.push([-100+i*20+RA()*8+(j%2)*10,70+j*26+RA()*6,RA(),['#3a5a9a','#e8d8b0','#c9563c','#5a9a7a','#d8a040','#2a2a3a','#7a8ab0'][(RA()*7)|0]]);
function poolBG(c,t,o={}){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,420);g.addColorStop(0,o.day?'#3a5a7a':'#060a18');g.addColorStop(.6,o.day?'#6a8aa8':'#132042');g.addColorStop(1,o.day?'#8aa6c0':'#1c2c52');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 for(let i=0;i<10;i++){const x=-80+i*56;c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(x,-10,1,x,-10,44);gg.addColorStop(0,'rgba(230,245,255,.95)');gg.addColorStop(1,'rgba(230,245,255,0)');c.fillStyle=gg;c.fillRect(x-44,-54,88,88);c.restore()}
 if(!o.day){for(const [x,y,r,col] of fans){const j=o.jump?Math.abs(Math.sin(t*(7+r*3)+r*9))*o.jump:Math.sin(t*1.5+r*7)*.6;c.fillStyle=col;c.globalAlpha=.5+r*.3;c.beginPath();c.arc(x,y-j,5,0,TAU);c.fill();c.fillRect(x-5.5,y+4-j,11,9)}c.globalAlpha=1}
 else{c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<6;i++)c.fillRect(-120+i*110,40,80,150)}
 c.fillStyle=o.day?'#c8d4de':'#101830';c.fillRect(-300,282,960,30);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-300,282,960,1.5);
 g=c.createLinearGradient(0,312,0,470);g.addColorStop(0,'#2a8ac0');g.addColorStop(1,'#1a6aa0');c.fillStyle=g;c.fillRect(-300,312,960,300);
 c.strokeStyle='rgba(20,30,60,.35)';c.lineWidth=3;for(let i=-4;i<10;i++){c.beginPath();c.moveTo(-40+i*60,312);c.lineTo(-40+i*60+(i*60-220)*1.6,640);c.stroke()}
 for(let i=-4;i<10;i++){c.strokeStyle=i%2?'#e8c23a':'#2f6fd0';c.lineWidth=2;c.setLineDash([3,3]);c.beginPath();c.moveTo(-10+i*60,312);c.lineTo(-10+i*60+(i*60-190)*1.6,640);c.stroke();c.setLineDash([])}}
function poolFrame(t,sc){const v=sc.v;
 farPass(c=>poolBG(c,t,{day:v==='laps',jump:(v==='touch')?6:(v==='blocks'?1.5:0)}));C=ctx;
 if(v==='hook'){flyer(t,PH_SWIM,180,380,1.15,{t0:-.22,P:.7,fill:.62,face:{brow:1,worry:.6,smile:-.15,open:.2}});splash(t,-.05,180,380+58*1.15,1.2,20)}
 else if(v==='eyes'||v==='fill'||v==='calm'){const x=180,y=330,s=1;water(t-.3,y+70,{});
  const fill=v==='eyes'?lerp(.45,.95,E.io(cl((t-2.0)/.7))):v==='fill'?lerp(.08,.92,E.io(cl((t-19.5)/1.4))):1,bob=Math.sin(t*4.5)*3;
  const m=v==='calm'?{brow:.35,worry:0,smile:.05,look:[0,0]}:v==='fill'?{brow:lerp(.4,1,cl((t-20.3)/.4)),worry:lerp(0,.5,cl((t-20.3)/.4)),smile:-.1,open:0}:{brow:.8,worry:.3,smile:-.05};
  person(t,Object.assign({},PH_SWIM,m,{x,y:y+bob,s,blink:blink(t,BL_P),arm:'down',armK:0}));goggles(t,x,y+bob,s,fill);water(t,y+52,{c1:'#46b8e6'});
  if(v==='calm'){for(const sd of [-1,1])splash(t,23.35,x+sd*40,y+52,1,8)}}
 else if(v==='blocks'){water(t,470,{});rope(468,t,1);
  const r=rng(3);[[70,OTHERS[0]],[290,OTHERS[1]],[180,PH_SWIM]].forEach(([x,look],i)=>{const st=18.7+i*.03-(i===2?.04:0),d=Math.max(0,t-st),y=360+d*d*520-(d>0?Math.sin(cl(d/.3)*Math.PI)*24:0),s=.62;
   {const by=360+238*s;ctx.fillStyle='#d8dde6';ctx.fillRect(x-24,by,48,10);ctx.fillStyle='#9aa4b6';ctx.fillRect(x-20,by+10,40,40)}
   if(d<.42){ctx.save();ctx.globalAlpha=(1-cl((d-.3)/.12))*(i===2?1:.6);C=ctx;legs(t,x,y,s,{shorts:'#16171d',skin:look.skin,barefoot:1});person(t,Object.assign({},look,{x,y,s,arm:d>0?'up':'down',armK:d>0?1:.2,armL:d>0?'up':'down',armLK:d>0?1:.2,brow:.8,smile:0,look:[0,.1],blink:blink(t,[18.0]),lean:d>0?.5:0}));goggles(t,x,y,s,0);ctx.restore()}
   splash(t,st+.36,x,472,1,16)})}
 else if(v==='pov'){ctx.save();ctx.setTransform(PX,0,0,PX,0,0);const u=cl((t-21.11)/2.0),g=ctx.createLinearGradient(0,0,0,640);g.addColorStop(0,'#5ac0ec');g.addColorStop(1,'#0d4a7c');ctx.fillStyle=g;ctx.fillRect(0,0,360,640);
  ctx.filter=`blur(${(2+u*10).toFixed(1)}px)`;ctx.fillStyle='#0a1a30';ctx.beginPath();ctx.moveTo(170,640);ctx.lineTo(190,640);ctx.lineTo(183,300);ctx.lineTo(177,300);ctx.fill();ctx.fillRect(150,290,60,10);
  ctx.fillStyle='rgba(240,252,255,.5)';for(let i=0;i<16;i++){const r=rng(40+i),bx=r()*360,by=(640-((t*90+r()*640)%700));ctx.beginPath();ctx.arc(bx,by,2+r()*5,0,TAU);ctx.fill()}
  ctx.filter='none';const vg=ctx.createRadialGradient(180,330,lerp(170,40,u),180,330,lerp(330,190,u));vg.addColorStop(0,'rgba(5,20,40,0)');vg.addColorStop(1,`rgba(5,20,40,${lerp(.5,.96,u)})`);ctx.fillStyle=vg;ctx.fillRect(0,0,360,640);
  ctx.fillStyle=`rgba(90,180,235,${.25+u*.45})`;ctx.fillRect(0,0,360,640);
  {const M=new Path2D();M.rect(0,0,360,640);M.moveTo(176,330);M.ellipse(92,330,84,112,0,0,TAU);M.moveTo(352,330);M.ellipse(268,330,84,112,0,0,TAU);ctx.fillStyle='rgba(6,10,18,.92)';ctx.fill(M,'evenodd')}
  ctx.restore();camT(ctx,1)}
 else if(v==='count'){const r=flyer(t,PH_SWIM,180,370,1.0,{t0:24.44-.2,P:.55,fill:1,face:{brow:.45,worry:0,smile:0}})}
 else if(v==='touch'){ctx.fillStyle='#d8dde6';ctx.fillRect(-300,452,960,18);ctx.fillStyle='#e8c23a';ctx.fillRect(-300,452,960,3);
  const k=E.spring(cl((t-25.95)/.35)),x=180,y=372,s=1.05;person(t,Object.assign({},PH_SWIM,{x,y:y-k*10,s,arm:'up',armK:k,armL:'up',armLK:k,happy:t>26.0?1:0,smile:1,open:t>26.0?.5:0,brow:.9,blink:0}));goggles(t,x,y-k*10,s,1);
  water(t,y+58,{});splash(t,25.9,x,y+58,1.3,22);burst(t,26.0,180,260,{n:40,speed:180,seed:9})}
 else if(v==='laps'){const u=cl((t-32.78)/2.05);water(t,462,{c1:'#5cc4ec',c2:'#1a6aa0'});rope(470,t,1);
  // coach on the deck (left), stopwatch up
  ctx.fillStyle='#e8ecf2';ctx.fillRect(-300,432,960,30);
  ctx.save();ctx.translate(0,0);C=ctx;const cx=52,cy=345,cs=.5;legs(t,cx,cy,cs,{jeans:'#2a3142'});person(t,Object.assign({},COACH,{x:cx,y:cy,s:cs,arm:'point',armK:.6,look:[.8,.2],brow:.6,smile:.2,blink:blink(t,[33.9])}));ctx.fillStyle='#e6e6ea';ctx.beginPath();ctx.arc(cx+30,cy+40,6,0,TAU);ctx.fill();ctx.strokeStyle='#202230';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  flyer(t,PH_SWIM,lerp(150,250,u),430,.72,{t0:32.6,P:.6,wl:62,fill:0,face:{brow:.7,smile:0}})}}

/* ---------- DECK set: pool deck / warm-up area ---------- */
function deckBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,420);g.addColorStop(0,'#0c1430');g.addColorStop(1,'#203060');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 for(let i=0;i<10;i++){const x=-80+i*56;c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(x,0,1,x,0,40);gg.addColorStop(0,'rgba(230,245,255,.8)');gg.addColorStop(1,'rgba(230,245,255,0)');c.fillStyle=gg;c.fillRect(x-40,-40,80,80);c.restore()}
 for(const [x,y,r,col] of fans){c.fillStyle=col;c.globalAlpha=.35+r*.2;c.beginPath();c.arc(x,y+20,5,0,TAU);c.fill()}c.globalAlpha=1;
 g=c.createLinearGradient(0,300,0,420);g.addColorStop(0,'#2a8ac0');g.addColorStop(1,'#1d6c9e');c.fillStyle=g;c.fillRect(-300,300,960,120);
 for(let i=0;i<8;i++){c.fillStyle=i%2?'#e8c23a':'#2f6fd0';c.fillRect(-300,318+i*12,960,2)}
 c.fillStyle='#d8dee8';c.fillRect(-300,420,960,300)}
function deckFrame(t,sc){const v=sc.v;farPass(c=>deckBG(c,t));ctx.fillStyle='#cfd6e2';ctx.fillRect(-300,470,960,300);ctx.fillStyle='rgba(0,0,0,.06)';for(let x=-300;x<660;x+=30)ctx.fillRect(x,470,1.2,300);C=ctx;
 if(v==='head'||v==='bad'){const x=180,y=380,nod=v==='bad'?Math.max(0,Math.sin(cl((t-39.3)/.5)*Math.PI))*.4:0;groundShadow(x,614,52);C=ctx;legs(t,x,y,1,{jeans:'#1d2a4c'});
  person(t,Object.assign({},PH,{x,y:y+nod*6,blink:1,brow:v==='bad'?lerp(.3,.6,cl((t-38.6)/.4)):.5,worry:v==='bad'&&t<39.3?.5:0,smile:v==='bad'&&t>39.4?.5:.25,arm:'down',armK:0}));headphones(x,y+nod*6,1)}
 else if(v==='homework'){const px=255,py=400,s=.88,cx=80,cy=392;groundShadow(px,614,46);groundShadow(cx,614,46);C=ctx;
  legs(t,cx,cy-30,1.0,{jeans:'#2a3142'});const pk=E.spring(cl((t-10.0)/.35));person(t,Object.assign({},COACH,{x:cx,y:cy-30,s:1.0,arm:'point',armK:pk,armL:'up',armLK:.45,look:[.8,0],brow:.7,smile:.4,blink:blink(t,[10.6])}));ctx.fillStyle='#e6e6ea';ctx.beginPath();ctx.arc(cx-50,cy-40,9,0,TAU);ctx.fill();ctx.strokeStyle='#202230';ctx.lineWidth=2.5;ctx.stroke();ctx.beginPath();ctx.moveTo(cx-50,cy-40);ctx.lineTo(cx-50,cy-46);ctx.stroke();
  C=ctx;legs(t,px,py,s,{jeans:'#1d2a4c'});person(t,Object.assign({},PH,{x:px,y:py,s,look:[-.7,0],brow:t>10.9?.9:.5,smile:t>10.9?.6:.2,blink:blink(t,BL_P),arm:'down',armK:0,armL:t>11.0?'up':'down',armLK:t>11.0?.35:0}));
  const d=t-10.75;if(d>0){const u=E.out(cl(d/.45)),nx=lerp(cx+70,px-40,u),ny=lerp(cy+80,cy+40,u)-Math.sin(u*Math.PI)*40;ctx.save();ctx.translate(nx,ny);ctx.rotate((1-u)*3);ctx.fillStyle='#fbf6e8';ctx.fillRect(-14,-18,28,36);ctx.strokeStyle='rgba(60,90,140,.7)';ctx.lineWidth=1.2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-9,-10+i*7);ctx.lineTo(9,-10+i*7);ctx.stroke()}ctx.fillStyle='#3fb0e0';ctx.fillRect(-9,9,18,5);ctx.restore()}}}

/* ---------- ROOM set: his bedroom, night turns to morning ---------- */
function roomBG(c,t,sun){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,480);g.addColorStop(0,`rgb(${lerp(22,70,sun)|0},${lerp(28,62,sun)|0},${lerp(58,80,sun)|0})`);g.addColorStop(1,`rgb(${lerp(30,96,sun)|0},${lerp(36,80,sun)|0},${lerp(70,96,sun)|0})`);c.fillStyle=g;c.fillRect(-300,-140,960,900);
 const wx=200,wy=120,ww=110,wh=130,sk=c.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,`rgb(${lerp(10,120,sun)|0},${lerp(16,150,sun)|0},${lerp(50,210,sun)|0})`);sk.addColorStop(1,`rgb(${lerp(26,255,sun)|0},${lerp(30,200,sun)|0},${lerp(70,140,sun)|0})`);c.fillStyle=sk;c.fillRect(wx,wy,ww,wh);
 c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();if(sun<1){c.globalAlpha=1-sun;c.fillStyle='#f4f0dc';c.beginPath();c.arc(wx+80,wy+40,15,0,TAU);c.fill();c.fillStyle=`rgb(10,16,50)`;c.beginPath();c.arc(wx+86,wy+35,13,0,TAU);c.fill();c.fillStyle='#fff';for(let i=0;i<8;i++)c.fillRect(wx+((i*37)%110),wy+((i*53)%120),1.6,1.6);c.globalAlpha=1}
 if(sun>0){c.fillStyle=`rgba(255,225,150,${sun})`;c.beginPath();c.arc(wx+50,wy+wh+20-sun*70,22,0,TAU);c.fill()}c.restore();
 c.strokeStyle='#e8e0d0';c.lineWidth=6;c.strokeRect(wx,wy,ww,wh);c.lineWidth=4;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
 c.fillStyle='#3a2a24';c.fillRect(-60,250,140,14);c.fillStyle='#d9a032';c.beginPath();c.arc(-20,236,10,0,TAU);c.fill();c.fillStyle='#c0c8d4';c.fillRect(10,222,16,28);
 g=c.createLinearGradient(0,400,0,640);g.addColorStop(0,'#3a2a22');g.addColorStop(1,'#1e1612');c.fillStyle=g;c.fillRect(-300,400,960,300)}
function bedFront(t,x,y){ // blanket over his lap + bed edge (world, ctx)
 ctx.fillStyle='#5a3a2a';ctx.fillRect(-300,y+190,960,200);
 const p=new Path2D();p.moveTo(-300,y+118);p.quadraticCurveTo(x-40,y+96,x+10,y+112);p.quadraticCurveTo(x+80,y+124,660,y+110);p.lineTo(660,y+260);p.lineTo(-300,y+260);p.closePath();C=ctx;shadeK(p,'#3d5a8a',[x+60,y+90],[x-80,y+240],{hi:.3,sh:.45});
 ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-300,y+140+i*28);ctx.quadraticCurveTo(x,y+128+i*30,660,y+136+i*28);ctx.stroke()}}
function roomFrame(t,sc){const v=sc.v,sun=v==='night'?E.io(cl((t-12.4)/.3)):1;farPass(c=>roomBG(c,t,sun));C=ctx;
 const x=170,y=372;ctx.fillStyle='#e8e4dc';ctx.beginPath();ctx.roundRect(x-80,y+20,160,90,30);ctx.fill();ctx.fillStyle='#4a3428';ctx.fillRect(x-110,y-40,220,24);
 const m=v==='wrong'?{brow:lerp(.4,.2,cl((t-16.2)/.4)),worry:cl((t-16.2)/.4)*.8,smile:-.15}:{brow:.5,worry:0,smile:.3};
 person(t,Object.assign({},PH_BED,m,{x,y,blink:1,arm:'down',armK:0}));bedFront(t,x,y);
 if(sun>0&&sun<1){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=`rgba(255,190,110,${.25*Math.sin(sun*Math.PI)})`;ctx.fillRect(-300,-140,960,900);ctx.restore()}
 if(sun<.6){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(4,6,20,${.35*(1-sun)})`;ctx.fillRect(0,0,1080,1920);ctx.restore();camT(ctx,1)}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='board'?'#123a5a':v==='brain'?'#2a1838':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,[6.6,9.1]);
 if(v==='most'||v==='most2'){const x=180,y=450,s=.82,sh=v==='most'&&t>6.9?E.spring(cl((t-6.9)/.35)):0;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:.7,smile:.5,look:v==='most2'?[0,-.8]:[.2,0],arm:sh?'hip':'down',armK:sh,armL:sh?'hip':'down',armLK:sh}))}
 else if(v==='boost'){const x=180,y=420,s=.85;groundShadow(x,y+238*s,42);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  person(t,Object.assign({},FOLK[1],{x,y,s,blink:1,brow:.6,smile:.4,arm:'chin',armK:E.spring(cl((t-31.6)/.3))}));
  const k=E.spring(cl((t-32.38)/.35));if(k>0){ctx.save();ctx.translate(234,420);ctx.scale(k,k);ctx.fillStyle=KC.green;ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(14,-4);ctx.lineTo(5,-4);ctx.lineTo(5,12);ctx.lineTo(-5,12);ctx.lineTo(-5,-4);ctx.lineTo(-14,-4);ctx.closePath();ctx.fill();ctx.restore()}}}

/* ---------- STAGE: you, nervous before something big ---------- */
function stageFrame(t,sc){const v=sc.v;farPass(c=>stageBG(c,t,{wall:[60,60,140]}));
 ctx.fillStyle='#1a1222';ctx.fillRect(-300,470,960,300);spotOn(180,470,.9);
 const x=180,y=390,s=.9,cl2=v==='you2'?E.io(cl((t-36.6)/.35)):0;groundShadow(x,y+238*s,46);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a'});
 person(t,Object.assign({},FOLK[1],{x,y,s,blink:cl2>.5?1:blink(t,[35.9]),worry:v==='you1'?1:lerp(.6,0,cl((t-37.2)/.5)),brow:v==='you1'?.2:.6,look:v==='you1'?[0,.6]:[0,0],smile:v==='you1'?-.35:lerp(-.1,.45,cl((t-37.3)/.5)),lean:v==='you1'?-.2:0}));
 crowdFG(t,{jump:v==='you1'?2:.4})}

/* ---------- Iris's desk prop: a pair of swim goggles ---------- */
function deskProp(t,sc){const x=250,y=438;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+9,26,4,0,0,TAU);ctx.fill();ctx.restore();goggles(t,x-2,y-2,.62,.0)}
