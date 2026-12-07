/* ---------- episode: Why Barack Obama only wore gray or blue suits ---------- */
const SCENES=[
 {s:0,e:1.78,set:'closet',v:'hook',desc:'MED: Obama reaches for a gray suit on the rail, smiling'},
 {s:1.78,e:3.37,set:'closet',v:'rail',desc:'WIDE: the closet rail, only gray and blue suits slide past'},
 {s:3.37,e:4.55,set:'studio',v:'gb',desc:'INS: a gray suit then a blue suit pop in'},
 {s:4.55,e:5.53,set:'studio',v:'week',desc:'WIDE: a week of days, each one gray or blue'},
 {s:5.53,e:6.54,set:'desk',v:'secret',desc:'CU: Iris at her desk asks the reason'},
 {s:6.54,e:7.9,set:'closet',v:'nothing',desc:'MED: Obama shakes his head at a loud plaid jacket'},
 {s:7.9,e:9.29,set:'studio',v:'most2',desc:'WIDE: cards for bold ties, new looks, big closets'},
 {s:9.29,e:11.42,set:'office',v:'lewis',desc:'MED: Obama talks to a writer with a notebook'},
 {s:11.42,e:13.1,set:'studio',v:'cut',desc:'ECU: scissors snip a long row of choices'},
 {s:13.1,e:14.49,set:'closet',v:'wear',desc:'POV: a closet full of colorful options, question mark'},
 {s:14.49,e:15.53,set:'studio',v:'eat',desc:'INS: a lunch plate with a question mark'},
 {s:15.53,e:17.46,set:'office',v:'bigger',desc:'WIDE: Obama at his desk as a paper stack grows'},
 {s:17.46,e:19.2,set:'desk',v:'interesting',desc:'MED: Iris leans in, here is where it gets interesting'},
 {s:19.2,e:21.39,set:'studio',v:'fatigue',desc:'INS: a tired brain dims, decision fatigue'},
 {s:21.39,e:23.53,set:'studio',v:'drain',desc:'MED: a woman makes tiny choices as her focus battery drops'},
 {s:23.53,e:25.62,set:'closet',v:'once',desc:'WIDE: Obama hangs one suit ready, decided once'},
 {s:25.62,e:27.49,set:'closet',v:'picked',desc:'ECU: the picked suit on its hanger gets a check'},
 {s:27.49,e:28.79,set:'office',v:'calls',desc:'CU: Obama at his desk, focused, pen moving'},
 {s:28.79,e:29.97,set:'office',v:'calls2',desc:'WIDE: the desk with a tall stack of hard calls'},
 {s:29.97,e:31.16,set:'desk',v:'catch',desc:'MED: Iris raises a finger, but there is a catch'},
 {s:31.16,e:33.26,set:'studio',v:'lab',desc:'INS: bars, hoped effect big, found effect small'},
 {s:33.26,e:34.72,set:'office',v:'magic',desc:'MED: Obama shrugs with a small smile, not magic'},
 {s:34.72,e:37.08,set:'studio',v:'noise',desc:'WIDE: many choice bubbles around a man shrink to two'},
 {s:37.08,e:38.53,set:'room',v:'tonight',desc:'MED: a viewer lays tomorrows clothes on a chair at night'},
 {s:38.53,e:40.4,set:'closet',v:'loop',desc:'CU: Obama by his rail of gray and blue suits, smiling'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=17.9;
SHAKES.push([0.05,2],[25.02,2],[34.05,2]);

/* ---------- cast (Obama, 2012: short close-cropped black hair graying at the temples, medium-brown skin, clean shaven, navy or charcoal suit, white shirt, blue tie; NO seal, flag or logo) ---------- */
const GRAY='#5d6470',NAVY='#25355a',BLUE='#34558c';
const OB={skin:'#a8714f',hair:{style:'short',col:'#24201e'},browCol:'#1c1a1a',outfit:{type:'suit',col:NAVY,col2:'#3f6fb8'},seed:5};
const OB_G=Object.assign({},OB,{outfit:{type:'suit',col:GRAY,col2:'#3f6fb8'}});
const WRITER={skin:'#efc8a8',hair:{style:'short',col:'#7a6a5a'},browCol:'#6a5a4a',glasses:1,outfit:{type:'sweater',col:'#6a7a5a',col2:'#e0dccc'},seed:8};
const FOLK=[
 {skin:'#e8b894',hair:{style:'bun',col:'#3a2418'},browCol:'#3a2418',outfit:{type:'sweater',col:'#5a7fa0',col2:'#d8d0c0'},seed:7},
 {skin:'#c99070',hair:{style:'curls',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
];
const BL_P=[1.2,7.2,10.4,16.3,24.3,28.2,34.0,39.6];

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
// a suit jacket on a hanger (world, ctx). o.plaid = loud pattern, o.rot = swing
function hangSuit(x,y,s,col,tie,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(s,s);
 ctx.strokeStyle='#c4c4cc';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-4);ctx.stroke();ctx.beginPath();ctx.arc(0,-8,4,0,TAU);ctx.stroke();
 const j=new Path2D();j.moveTo(-28,8);j.quadraticCurveTo(0,0,28,8);j.lineTo(34,92);j.quadraticCurveTo(0,98,-34,92);j.closePath();
 const g=ctx.createLinearGradient(-34,0,34,0);g.addColorStop(0,col);g.addColorStop(1,shade(col,-.25));ctx.fillStyle=g;ctx.fill(j);
 if(o.plaid){ctx.save();ctx.clip(j);ctx.strokeStyle='rgba(255,214,60,.75)';ctx.lineWidth=3;for(let i=-40;i<44;i+=11){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,100);ctx.stroke()}ctx.strokeStyle='rgba(60,200,120,.7)';for(let k=12;k<100;k+=11){ctx.beginPath();ctx.moveTo(-40,k);ctx.lineTo(40,k);ctx.stroke()}ctx.restore()}
 ctx.fillStyle='#f2f2f4';ctx.beginPath();ctx.moveTo(-10,8);ctx.lineTo(10,8);ctx.lineTo(0,48);ctx.closePath();ctx.fill();
 if(tie){ctx.fillStyle=tie;ctx.beginPath();ctx.moveTo(-3,10);ctx.lineTo(3,10);ctx.lineTo(5,40);ctx.lineTo(0,47);ctx.lineTo(-5,40);ctx.closePath();ctx.fill()}
 ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-11,8);ctx.lineTo(-2,58);ctx.moveTo(11,8);ctx.lineTo(2,58);ctx.moveTo(0,58);ctx.lineTo(0,94);ctx.stroke();
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(-4,66,2,0,TAU);ctx.arc(-4,78,2,0,TAU);ctx.fill();ctx.restore()}
function shade(hex,k){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*(1+k))));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function railRow(t,y,off,cols,s=1,gap=64){ctx.fillStyle='#b8a888';ctx.fillRect(-300,y-14,960,5);for(let i=-8;i<16;i++){const x=((i*gap+off)%(gap*24)+gap*24)%(gap*24)-gap*6,c=cols[((i%cols.length)+cols.length)%cols.length];hangSuit(x,y-6,s,c[0],c[1],{rot:Math.sin(t*2+i)*.03,plaid:c[2]})}}

/* ---------- CLOSET set: a warm walk-in closet ---------- */
function closetBG(c,t,o={}){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,o.night?'#1c1e30':'#4a3a30');g.addColorStop(1,o.night?'#2a2a40':'#6a5444');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 c.fillStyle='rgba(0,0,0,.12)';for(let x=-300;x<660;x+=44)c.fillRect(x,-140,2,900);
 c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(180,40,10,180,40,260);gg.addColorStop(0,'rgba(255,214,150,.45)');gg.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=gg;c.fillRect(-100,-200,560,520);c.restore();
 c.fillStyle='#3a2a22';c.fillRect(-300,520,960,300)}
function closetFrame(t,sc){const v=sc.v;farPass(c=>closetBG(c,t));C=ctx;
 const STD=[[GRAY,'#3f6fb8'],[NAVY,'#8a2a3a'],[BLUE,'#d8d8e0'],[GRAY,'#2a2a34'],[NAVY,'#3f6fb8']];
 if(v==='hook'||v==='loop'){railRow(t,150,-t*8,STD,1);const x=215,y=400,k=E.spring(cl((t-.25)/.4));groundShadow(x,650,50);C=ctx;
  person(t,Object.assign({},OB,{x,y,s:1,arm:'down',armK:0,armL:'point',armLK:k,look:[-.6,-.2],brow:.7,smile:.8,blink:blink(t,BL_P)}));
  hangSuit(118,255+Math.sin(t*3)*2,1.15,GRAY,'#3f6fb8',{rot:Math.sin(t*2.4)*.05})}
 else if(v==='rail'){const off=-(t-1.79)*90;railRow(t,230,off,[[GRAY,'#3f6fb8'],[BLUE,'#d8d8e0'],[GRAY,'#8a2a3a'],[NAVY,'#3f6fb8']],1.5,100)}
 else if(v==='nothing'){const x=230,y=380,shake=Math.sin(cl((t-6.6)/.8)*Math.PI*4)*.6;hangSuit(85,250,1.2,'#c0503a',null,{plaid:1,rot:Math.sin(t*3)*.04});
  if(t>7.5){const k=E.spring(cl((t-7.5)/.3));ctx.save();ctx.translate(85,310);ctx.scale(k,k);ctx.strokeStyle=KC.red;ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-34,-34);ctx.lineTo(34,34);ctx.moveTo(34,-34);ctx.lineTo(-34,34);ctx.stroke();ctx.restore()}
  person(t,Object.assign({},OB,{x,y,s:1,look:[shake,0],brow:.45,smile:.35,blink:blink(t,BL_P),arm:'down',armK:0}))}
 else if(v==='wear'){const cols=[['#c0503a',null,1],['#e8a83a',null],['#3e9c9a',null],['#8a4ab0',null],['#e86a8a',null,1],['#5aa04a',null],['#f0e0c0',null]];railRow(t,200,-(t-13.3)*30,cols,1.2,82);railRow(t,430,(t-13.3)*24,cols.slice().reverse(),1.2,82)}
 else if(v==='once'){railRow(t,150,0,STD,.8,60);const x=230,y=390,s=.82,k=E.spring(cl((t-23.9)/.45));groundShadow(x,y+238*s,44);C=ctx;legs(t,x,y,s,{jeans:'#20283e',shoe:'#1a1a1e'});
  person(t,Object.assign({},OB_G,{x,y,s,arm:'up',armK:.3+.5*k,look:[-.7,-.3],brow:.6,smile:.6,blink:blink(t,BL_P)}));
  ctx.fillStyle='#8a6a4a';ctx.fillRect(98,262,10,10);hangSuit(103,lerp(330,272,k),1.0,NAVY,'#3f6fb8',{rot:(1-k)*.3})}
 else if(v==='picked'){railRow(t,150,0,STD,.7,58);ctx.save();ctx.globalAlpha=.55;ctx.fillStyle='#120c0a';ctx.fillRect(-300,-140,960,900);ctx.restore();
  hangSuit(180,250,2.1,NAVY,'#3f6fb8',{rot:Math.sin(t*2)*.02});
  if(t>26.88){const k=E.spring(cl((t-26.88)/.3));ctx.save();ctx.translate(250,440);ctx.scale(k,k);ctx.fillStyle=KC.green;ctx.beginPath();ctx.arc(0,0,24,0,TAU);ctx.fill();icon('check',0,0,1.3,KC.ink);ctx.restore()}}}

/* ---------- OFFICE set: a calm generic office (no seal, no flag, no logos) ---------- */
function officeBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#24304a');g.addColorStop(1,'#3a4a68');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 const wx=210,wy=20,ww=140,wh=250,sk=c.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#7aa8d8');sk.addColorStop(1,'#e8d0a8');c.fillStyle=sk;c.fillRect(wx,wy,ww,wh);
 c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(wx+40+Math.sin(t*.3)*6,wy+60,24,8,0,0,TAU);c.fill();
 c.strokeStyle='#f0ead8';c.lineWidth=6;c.strokeRect(wx,wy,ww,wh);c.lineWidth=3;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
 for(const sd of [-1,1]){const cx=sd<0?wx-12:wx+ww+12;c.fillStyle='#c9a24a';c.beginPath();c.moveTo(cx-20,wy-14);c.quadraticCurveTo(cx,wy+120,cx-14,wy+wh+20);c.lineTo(cx+14,wy+wh+20);c.quadraticCurveTo(cx+4,wy+120,cx+20,wy-14);c.closePath();c.fill()}
 c.fillStyle='#4a3428';c.fillRect(-120,40,180,240);const bc=['#8a3a3a','#3a5a8a','#c9a24a','#4a7a5a','#e8dcc0'];for(let r=0;r<4;r++){c.fillStyle='#2e2018';c.fillRect(-120,98+r*58,180,6);for(let i=0;i<9;i++){c.fillStyle=bc[(i*3+r)%5];c.fillRect(-110+i*18,58+r*58,13,40)}}
 c.fillStyle='#5a4a3e';c.fillRect(-300,520,960,300)}
function deskFront(y){ctx.fillStyle='#5a3a26';ctx.beginPath();ctx.roundRect(-40,y,440,200,8);ctx.fill();ctx.fillStyle='#7a5236';ctx.fillRect(-40,y,440,12);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(60,y+40,240,100)}
function officeFrame(t,sc){const v=sc.v;farPass(c=>officeBG(c,t));C=ctx;
 if(v==='lewis'){const ox=245,oy=380,wx2=85,wy2=400,talk=Math.max(0,Math.sin(t*11))*.35;
  person(t,Object.assign({},WRITER,{x:wx2,y:wy2,s:.95,look:[.7,0],brow:.7,smile:.3,blink:blink(t,[10.0,11.0]),arm:'down',armK:0}));
  ctx.save();ctx.translate(wx2+30,wy2+120);ctx.rotate(-.2);ctx.fillStyle='#f6f0dc';ctx.fillRect(-16,-20,32,40);ctx.strokeStyle='rgba(60,80,120,.6)';ctx.lineWidth=1.2;for(let i=0;i<5;i++){const w=Math.min(22,(t-9.4)*18-i*8);if(w>0){ctx.beginPath();ctx.moveTo(-10,-12+i*6);ctx.lineTo(-10+w,-12+i*6);ctx.stroke()}}ctx.restore();
  person(t,Object.assign({},OB,{x:ox,y:oy,s:1,look:[-.7,0],brow:.6,smile:.5,open:t>9.4&&t<11.3?talk:0,blink:blink(t,BL_P),arm:'point',armK:E.spring(cl((t-10.9)/.3))*.7}));deskFront(oy+175)}
 else if(v==='bigger'||v==='calls'||v==='calls2'||v==='magic'){const wd=v==='bigger'||v==='calls2',x=180,y=wd?360:375,s=wd?.85:1;
  const m=v==='calls'?{brow:.3,worry:.15,smile:.05,look:[-.2,.6]}:v==='magic'?{brow:.8,smile:.6,look:[0,0],arm:'hip',armK:E.spring(cl((t-33.9)/.3)),armL:'hip',armLK:E.spring(cl((t-33.9)/.3))}:v==='calls2'?{brow:.4,smile:.1,look:[-.5,.5]}:{brow:lerp(.6,.9,cl((t-16.0)/.4)),smile:.25,look:[-.6,-.2]};
  person(t,Object.assign({},OB,{x,y,s,blink:blink(t,BL_P),arm:'down',armK:0},m));deskFront(y+150*s+20);
  if(v==='bigger'||v==='calls2'){const h=v==='calls2'?120:lerp(8,120,E.out(cl((t-15.6)/1.4)));for(let i=0;i*6<h;i++){ctx.fillStyle=i%2?'#f6f2e6':'#e8e2d0';ctx.fillRect(28+Math.sin(i*1.7)*3,y+150*s+12-i*6,64,6)}}
  if(v==='calls'){ctx.fillStyle='#f6f2e6';ctx.fillRect(130,y+178,100,14);ctx.fillStyle='#2a2a34';ctx.save();ctx.translate(205,y+176);ctx.rotate(-.5+Math.sin(t*6)*.08);ctx.fillRect(-2,-26,4,28);ctx.restore()}}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function choiceChip(x,y,k,ic,col){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='rgba(12,17,34,.92)';ctx.beginPath();ctx.roundRect(-20,-20,40,40,10);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();icon(ic,0,0,.8,col);ctx.restore()}
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='fatigue'?'#2a1838':v==='lab'?'#123a5a':v==='gb'?'#2a2440':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,[8.6,22.1,35.8]);
 if(v==='gb'){const k1=E.spring(cl((t-3.37)/.35)),k2=E.spring(cl((t-3.92)/.35));if(k1>0)hangSuit(110,330-(1-k1)*40,1.45*k1,GRAY,'#3f6fb8',{rot:Math.sin(t*3)*.04});if(k2>0)hangSuit(250,330-(1-k2)*40,1.45*k2,BLUE,'#d8d8e0',{rot:Math.sin(t*3+1)*.04})}
 else if(v==='most'||v==='most2'||v==='drain'){const x=180,y=v==='drain'?440:450,s=.82;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  const tired=v==='drain'?cl((t-21.5)/1.8):0;
  person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:v==='drain'?lerp(.6,.2,tired):.7,worry:tired*.7,smile:v==='drain'?lerp(.4,-.2,tired):.5,look:v==='most2'?[0,-.8]:[.2,0],arm:v==='most'?'chin':'down',armK:v==='most'?E.spring(cl((t-6.9)/.35)):0}));
  if(v==='drain'){const ics=['star','clock','heart','eye','bolt'];ics.forEach((ic,i)=>{const st=21.45+i*.4;if(t<st)return;const d=t-st,k=E.spring(cl(d/.25)),a=cl(1-(d-.5)/.3);if(a<=0)return;ctx.save();ctx.globalAlpha=a;choiceChip(130+i*25,360-d*30,k*.8,ic,KC.gold);ctx.restore()});
   const lv=lerp(1,.25,cl((t-21.5)/1.9)),bx=290,by=420;ctx.fillStyle='rgba(12,17,34,.9)';ctx.beginPath();ctx.roundRect(bx-16,by-40,32,80,6);ctx.fill();ctx.fillRect(bx-6,by-46,12,6);ctx.fillStyle=lv>.5?KC.green:lv>.3?KC.orange:KC.red;ctx.fillRect(bx-11,by+35-70*lv,22,70*lv);ktext('FOCUS',bx,by+58,11,{col:KC.cream,stroke:0})}}
 else if(v==='week'){['MON','TUE','WED','THU','FRI'].forEach((d,i)=>{const st=4.55+i*.12,k=E.spring(cl((t-st)/.3));if(k<=0)return;const cx=50+i*57,cy=440;ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);ctx.fillStyle='rgba(12,17,34,.92)';ctx.beginPath();ctx.roundRect(-25,-58,50,116,10);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1.5;ctx.stroke();ktext(d,0,-38,12,{col:KC.cream,stroke:0});ctx.restore();ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);hangSuit(0,-16,.62,i%2?BLUE:GRAY,'#3f6fb8');ctx.restore()})}
 else if(v==='cut'){const sx=lerp(-20,380,cl((t-11.5)/1.4));for(let i=0;i<7;i++){const x=20+i*54,cutAt=11.5+(x+20)/400*1.4,d=t-cutAt,ics=['star','heart','clock','eye','bulb','fire','crown'];
   const y=475+(d>0&&i%2?d*d*600:0),r=d>0&&i%2?d*3:0;if(y>700)continue;ctx.save();ctx.translate(x,y);ctx.rotate(r);choiceChip(0,0,1,ics[i],i%2?KC.cream:KC.gold);ctx.restore()}
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.setLineDash([5,5]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx,505);ctx.lineTo(380,505);ctx.stroke();ctx.setLineDash([]);
  const op=Math.abs(Math.sin(t*12))*.35;ctx.save();ctx.translate(sx,505);for(const sd of [-1,1]){ctx.save();ctx.rotate(sd*op);ctx.fillStyle='#d8dce4';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(44,sd*-4);ctx.lineTo(44,sd*2);ctx.closePath();ctx.fill();ctx.strokeStyle='#e86a3a';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(-16,sd*10,10,7,0,0,TAU);ctx.stroke();ctx.restore()}ctx.fillStyle='#444';ctx.beginPath();ctx.arc(0,0,3,0,TAU);ctx.fill();ctx.restore()}
 else if(v==='eat'){const k=E.spring(cl((t-14.55)/.35));ctx.save();ctx.translate(180,440);ctx.scale(k,k);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,14,92,22,0,0,TAU);ctx.fill();ctx.fillStyle='#f4f2ec';ctx.beginPath();ctx.ellipse(0,0,90,30,0,0,TAU);ctx.fill();ctx.fillStyle='#e2ded4';ctx.beginPath();ctx.ellipse(0,0,64,20,0,0,TAU);ctx.fill();
  ctx.fillStyle='#d8a040';ctx.beginPath();ctx.ellipse(-20,-6,26,12,0,0,TAU);ctx.fill();ctx.fillStyle='#5aa04a';ctx.beginPath();ctx.arc(22,-6,12,0,TAU);ctx.arc(32,-2,9,0,TAU);ctx.fill();ctx.fillStyle='#c0503a';ctx.beginPath();ctx.arc(10,4,7,0,TAU);ctx.fill();ctx.restore();
  ['?','?','?'].forEach((q,i)=>{const st=14.7+i*.15;if(t>st){const kk=E.spring(cl((t-st)/.3));ctx.save();ctx.translate(110+i*70,350-i%2*20);ctx.scale(kk,kk);ktext(q,0,0,40,{col:KC.gold});ctx.restore()}})}
 else if(v==='lab'){ctx.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<4;i++){ctx.beginPath();ctx.roundRect(40+i*75,500,50,70,6);ctx.fill()}}
 else if(v==='noise'){const x=180,y=430,s=.82;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});const calm=cl((t-36.0)/.9);
  person(t,Object.assign({},FOLK[1],{x,y,s,blink:bk,brow:lerp(.3,.6,calm),worry:(1-calm)*.7,smile:lerp(-.2,.6,calm)}));
  const ics=['star','clock','heart','eye','bolt','fire','crown','bulb'];ics.forEach((ic,i)=>{const a0=i/8*TAU+t*.6,keep=i<2,f=keep?1:1-calm;if(f<=0)return;const r=keep?lerp(110,80,calm):110,px=x+Math.cos(a0)*r,py=y-30+Math.sin(a0)*r*.7;ctx.save();ctx.globalAlpha=f;choiceChip(px,py,.8*(keep?1:f),ic,keep?KC.green:KC.cream);ctx.restore()})}}

/* ---------- ROOM: you, the night before ---------- */
function roomBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#141a36');g.addColorStop(1,'#232a4c');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 c.fillStyle='#0a1030';c.fillRect(30,60,110,140);c.fillStyle='#f4f0dc';c.beginPath();c.arc(105,95,13,0,TAU);c.fill();c.fillStyle='#0a1030';c.beginPath();c.arc(111,90,11,0,TAU);c.fill();c.fillStyle='#fff';for(let i=0;i<6;i++)c.fillRect(40+((i*37)%100),70+((i*53)%120),1.6,1.6);
 c.strokeStyle='#e8e0d0';c.lineWidth=5;c.strokeRect(30,60,110,140);
 c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(300,250,5,300,250,200);gg.addColorStop(0,'rgba(255,200,120,.5)');gg.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=gg;c.fillRect(100,50,400,400);c.restore();
 c.fillStyle='#2a2030';c.fillRect(-300,520,960,300)}
function roomFrame(t,sc){farPass(c=>roomBG(c,t));C=ctx;
 const cx=275,cy=520;ctx.fillStyle='#6a4a32';ctx.fillRect(cx-40,cy-120,10,140);ctx.fillRect(cx-40,cy-40,80,12);ctx.fillRect(cx-36,cy-28,8,48);ctx.fillRect(cx+28,cy-28,8,48);
 const k=E.io(cl((t-37.6)/.6));const x=135,y=395,s=.85;groundShadow(x,y+238*s,44);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a'});
 person(t,Object.assign({},FOLK[1],{x,y,s,outfit:{type:'tee',col:'#6a7aa0',col2:'#d8dce6'},blink:blink(t,[37.4,38.3]),look:[.7,.2],brow:.6,smile:lerp(.2,.7,k),arm:'point',armK:.4+.4*(1-Math.abs(k-.5)*2)}));
 const sx=lerp(x+60,cx,k),sy=lerp(y+90,cy-50,k)-Math.sin(k*Math.PI)*40;ctx.save();ctx.translate(sx,sy);ctx.rotate((1-k)*-.4);ctx.fillStyle='#e8e8ee';ctx.beginPath();ctx.moveTo(-22,-14);ctx.lineTo(-10,-20);ctx.lineTo(10,-20);ctx.lineTo(22,-14);ctx.lineTo(16,-4);ctx.lineTo(12,-6);ctx.lineTo(12,24);ctx.lineTo(-12,24);ctx.lineTo(-12,-6);ctx.lineTo(-16,-4);ctx.closePath();ctx.fill();ctx.fillStyle='#3f6fb8';ctx.fillRect(-2,-18,4,26);ctx.restore();
 if(k>=1){const kk=E.spring(cl((t-38.3)/.3));ctx.save();ctx.translate(cx+30,cy-110);ctx.scale(kk,kk);ctx.fillStyle=KC.green;ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill();icon('check',0,0,.8,KC.ink);ctx.restore()}}

/* ---------- Iris's desk prop: a tiny suit on a hanger ---------- */
function deskProp(t,sc){const x=250,y=405;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+42,22,4,0,0,TAU);ctx.fill();ctx.restore();ctx.fillStyle='#8a6a4a';ctx.fillRect(x-2,y-14,4,56);ctx.fillRect(x-14,y+40,28,4);hangSuit(x,y-6,.42,NAVY,'#3f6fb8',{rot:Math.sin(t*1.5)*.04})}
