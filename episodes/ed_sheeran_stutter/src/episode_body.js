/* ---------- episode: How Ed Sheeran beat his stutter with rap ---------- */
const SCENES=[
 {s:0,e:1.03,set:'stage',v:'hook',desc:'MED: grown Ed Sheeran strums his guitar under a spotlight, low angle'},
 {s:1.03,e:2.06,set:'bedroom',v:'kid',desc:'ECU: kid Ed in glasses tries to talk, a shaking I-I-I bubble'},
 {s:2.06,e:3.07,set:'desk',v:'fix',desc:'CU: Iris at her desk asks, the fix'},
 {s:3.07,e:4.51,set:'studio',v:'album',desc:'INS: a shiny CD spins in with a glow'},
 {s:4.51,e:5.85,set:'studio',v:'most',desc:'MED: a woman thinks, hand on chin, advice cards slide in'},
 {s:5.85,e:7.29,set:'studio',v:'slow',desc:'ECU: a speech bubble stretches s-l-o-w with a clock'},
 {s:7.29,e:9.0,set:'bedroom',v:'therapy',desc:'WIDE: kid Ed and a speech therapist with word cards at a small table'},
 {s:9.0,e:10.51,set:'bedroom',v:'nohelp',desc:'CU: kid Ed looks down, the word card gets a red cross'},
 {s:10.51,e:12.1,set:'bedroom',v:'nine',desc:'MED: kid Ed opens a gift box, a CD case rises out'},
 {s:12.1,e:13.62,set:'bedroom',v:'cd',desc:'ECU: the CD slides into a player, play light on'},
 {s:13.62,e:15.17,set:'bedroom',v:'learn',desc:'MED: kid Ed with big headphones, lyric lines fill a page'},
 {s:15.17,e:16.4,set:'bedroom',v:'rap1',desc:'CU: kid Ed raps along, music notes fly'},
 {s:16.4,e:17.65,set:'bedroom',v:'rap2',desc:'WIDE: kid Ed bounces around his room, repeat arrows spin'},
 {s:17.65,e:19.44,set:'desk',v:'interesting',desc:'MED: Iris leans in, here is where it gets interesting'},
 {s:19.44,e:20.6,set:'studio',v:'talk',desc:'WIDE: a man tries to speak, jagged stuck bubble'},
 {s:20.6,e:21.92,set:'studio',v:'sing',desc:'CU: the same man sings, a smooth wave and notes flow out'},
 {s:21.92,e:24.05,set:'studio',v:'brain',desc:'INS: a brain lights up in time with beat pulses'},
 {s:24.05,e:25.32,set:'studio',v:'beat',desc:'CU: word blocks drop one per beat dot'},
 {s:25.32,e:26.55,set:'studio',v:'fast',desc:'WIDE: many fast word blocks race along a beat track'},
 {s:26.55,e:28.05,set:'studio',v:'onbeat',desc:'ECU: each word block hits the beat line and flashes'},
 {s:28.05,e:30.06,set:'bedroom',v:'timing',desc:'CU: kid Ed raps in time, beat dots pulse with his mouth'},
 {s:30.06,e:32.03,set:'stage',v:'cured',desc:'WIDE: grown Ed sings at the mic, sparkles, crowd lights'},
 {s:32.03,e:33.27,set:'desk',v:'catch',desc:'MED: Iris raises a finger, but there is a catch'},
 {s:33.27,e:34.97,set:'studio',v:'everyone',desc:'WIDE: three people, a check over one, question marks over two'},
 {s:34.97,e:37.15,set:'studio',v:'you',desc:'MED: a viewer gets stuck, then taps a beat and the words flow'},
 {s:37.15,e:39.05,set:'stage',v:'loop',desc:'CU: grown Ed smiles with his guitar under the spotlight'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=18.4;
SHAKES.push([3.79,2],[30.86,2]);

/* ---------- cast (Ed Sheeran, about 2015: short messy ginger hair, ginger stubble, plain gray tee, acoustic guitar; kid Ed: ginger hair, round glasses, blue tee; NO logos) ---------- */
const GINGER='#d8742c';
const ED={skin:'#f4d2b8',hair:{style:'wild',col:GINGER,col2:'#c2601e'},browCol:'#b85a22',stubble:1,outfit:{type:'tee',col:'#5a6470',col2:'#7a8490'},seed:5};
const KID={skin:'#f6d6be',hair:{style:'short',col:'#e0803a'},browCol:'#c06a2a',glasses:'round',glassesCol:'#3a2a22',outfit:{type:'tee',col:'#3f6fb8',col2:'#9ac0ea'},seed:6};
const THER={skin:'#e8b894',hair:{style:'bun',col:'#3a2418'},browCol:'#3a2418',outfit:{type:'sweater',col:'#5a7fa0',col2:'#d8d0c0'},seed:7};
const FOLK=[
 {skin:'#e8b894',hair:{style:'long',col:'#4a2a18'},browCol:'#3a2418',outfit:{type:'sweater',col:'#a0584a',col2:'#f0d8c8'},seed:7},
 {skin:'#c99070',hair:{style:'short',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
 {skin:'#8a5a3e',hair:{style:'curls',col:'#1a1210'},browCol:'#1a1210',outfit:{type:'tee',col:'#c9a24a',col2:'#f0e0b0'},seed:11},
];
const BL_P=[0.6,4.0,8.3,12.9,16.0,22.6,28.65,33.75,38.05];

/* ---------- helpers ---------- */
function farPass(draw){draw(bgC.getContext('2d'));ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#05070f';ctx.fillRect(0,0,1080,1920);
 const close=cl((CAM.s-1)/1.5);ctx.filter=`blur(${(2+close*8).toFixed(1)}px)`;ctx.drawImage(bgC,0,0);ctx.filter='none';camT(ctx,1);C=ctx}
function groundShadow(x,y,w){ctx.save();ctx.filter='blur(5px)';ctx.fillStyle='rgba(10,6,14,.45)';ctx.beginPath();ctx.ellipse(x,y,w,w*.16,0,0,TAU);ctx.fill();ctx.restore()}
function legs(t,x,y,s,o={}){const ph=o.ph??t*7.5,amp=o.amp??0,hip=y+146*s,len=96*s,sc=o.shoe||'#f0f0f0';
 const L=[];for(const sd of [-1,1]){const a=sd<0?ph:ph+Math.PI,fx=x+sd*15*s+Math.sin(a)*22*s*amp,lift=Math.max(0,Math.cos(a))*11*s*amp;L.push([sd,fx,hip+len-lift,lift])}
 L.sort((a,b)=>b[3]-a[3]);
 for(const [sd,fx,fy] of L){const p=new Path2D();cap(p,x+sd*15*s,hip,fx,fy,19*s,15*s);
  const g=C.createLinearGradient(x-20*s,0,x+20*s,0);g.addColorStop(0,'#1a2238');g.addColorStop(.6,o.jeans||'#3d5a86');g.addColorStop(1,'#5a6a98');C.fillStyle=g;C.fill(p);
  C.fillStyle=sc;C.beginPath();C.ellipse(fx+3*s,fy+5*s,15*s,8*s,0,0,TAU);C.fill();C.fillStyle=o.sole||'#2a2a34';C.fillRect(fx-12*s,fy+8*s,30*s,3.5*s)}}
// light helpers (the template build has no cinematic.js)
function backGlow(x,y,r,col='255,214,150',a=.55){if(r<=0)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function flare(x,y,a,t){ctx.save();ctx.globalCompositeOperation='screen';const p=.85+.15*Math.sin(t*3);const g=ctx.createRadialGradient(x,y,1,x,y,70*p);g.addColorStop(0,`rgba(255,240,210,${.5*a})`);g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);
 ctx.fillStyle=`rgba(255,235,200,${.25*a})`;ctx.fillRect(x-120*p,y-1.5,240*p,3);ctx.restore()}
function speedLines(t,a){ctx.save();ctx.strokeStyle=`rgba(245,243,238,${.25*a})`;ctx.lineWidth=2;for(let i=0;i<10;i++){const y=360+((i*37)%140),x=((i*97-t*700)%500+500)%500-70;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+50,y);ctx.stroke()}ctx.restore()}
function w2s(x,y){return [180+(x-CAM.fx-CAM.dx)*CAM.s,320+(y-CAM.fy-CAM.dy)*CAM.s]}
// plain acoustic guitar (no brand)
function guitar(x,y,s,rot,t){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
 ctx.fillStyle='#4a2e1a';ctx.fillRect(14,-6,92,12);ctx.fillStyle='#3a2414';ctx.beginPath();ctx.roundRect(102,-10,26,20,4);ctx.fill();
 ctx.fillStyle='#e8e0c8';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(108+i*8,-12,2.2,0,TAU);ctx.arc(108+i*8,12,2.2,0,TAU);ctx.fill()}
 const b=new Path2D();b.arc(-34,0,36,0,TAU);b.moveTo(18,0);b.arc(-2,0,26,0,TAU);
 const g=ctx.createLinearGradient(-60,-36,10,36);g.addColorStop(0,'#f0b064');g.addColorStop(1,'#b06a2e');ctx.fillStyle=g;ctx.fill(b);ctx.strokeStyle='#6a3a1a';ctx.lineWidth=3;ctx.stroke(b);
 ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.arc(-10,0,11,0,TAU);ctx.fill();ctx.fillStyle='#3a2414';ctx.fillRect(-50,-12,7,24);
 ctx.strokeStyle='rgba(250,245,230,.75)';ctx.lineWidth=.9;const vib=Math.sin((t||0)*60)*.8;for(let i=0;i<4;i++){const yy=-4.5+i*3;ctx.beginPath();ctx.moveTo(-47,yy);ctx.quadraticCurveTo(-10,yy+vib*(i%2?1:-1),126,yy);ctx.stroke()}
 ctx.restore()}
function disc(x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);const g=ctx.createRadialGradient(0,0,r*.2,0,0,r);g.addColorStop(0,'#f4f4f8');g.addColorStop(1,'#a8acb8');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();
 ctx.globalCompositeOperation='screen';const cg=ctx.createConicGradient?ctx.createConicGradient(0,0,0):null;if(cg){['rgba(255,80,120,.35)','rgba(80,200,255,.35)','rgba(255,230,80,.35)','rgba(140,255,140,.35)','rgba(255,80,120,.35)'].forEach((c,i)=>cg.addColorStop(i/4,c));ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill()}
 ctx.globalCompositeOperation='source-over';ctx.fillStyle='#d8dce4';ctx.beginPath();ctx.arc(0,0,r*.28,0,TAU);ctx.fill();ctx.fillStyle='#1a1a24';ctx.beginPath();ctx.arc(0,0,r*.1,0,TAU);ctx.fill();ctx.restore()}
function bubble(x,y,w,h,k,txt,o={}){if(k<=0)return;ctx.save();ctx.translate(x+(o.jit?Math.sin(o.jit*47)*2.2:0),y);ctx.scale(k,k);ctx.fillStyle=o.bg||'#f6f2e8';ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,14);ctx.fill();
 ctx.beginPath();ctx.moveTo((o.tail||-1)*w*.2,h/2-2);ctx.lineTo((o.tail||-1)*w*.32,h/2+16);ctx.lineTo((o.tail||-1)*w*.05,h/2-2);ctx.closePath();ctx.fill();
 ktext(txt,0,o.size?o.size*.35:7,o.size||20,{col:o.col||KC.ink,stroke:0});ctx.restore()}
function headphones(x,y,s){ctx.save();ctx.strokeStyle='#2a2a34';ctx.lineWidth=7*s;ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y-4*s,50*s,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
 for(const sd of [-1,1]){ctx.fillStyle='#e8503a';ctx.beginPath();ctx.ellipse(x+sd*47*s,y+4*s,10*s,15*s,0,0,TAU);ctx.fill();ctx.fillStyle='#2a2a34';ctx.beginPath();ctx.ellipse(x+sd*50*s,y+4*s,5*s,10*s,0,0,TAU);ctx.fill()}ctx.restore()}
function note(x,y,s,a,col){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col||KC.gold;ctx.beginPath();ctx.ellipse(0,0,6,4.5,-.4,0,TAU);ctx.fill();ctx.fillRect(4,-20,2.4,20);ctx.beginPath();ctx.moveTo(6.4,-20);ctx.quadraticCurveTo(14,-14,11,-6);ctx.quadraticCurveTo(12,-13,6.4,-14);ctx.fill();ctx.restore()}
function notesFrom(t,x,y,n,t0){for(let i=0;i<n;i++){const d=((t-t0)*1.2+i/n)%1;note(x+Math.sin(i*2.3+d*4)*30+d*40*(i%2?1:-1),y-d*110,1+d*.4,cl(Math.sin(d*Math.PI)*1.4),i%2?KC.gold:KC.cream)}}
// beat dots: n dots, the dot on the current beat pulses
function beatDots(t,x,y,n,bpm,col){const b=Math.floor(t*bpm/60)%n,ph=(t*bpm/60)%1;for(let i=0;i<n;i++){const on=i===b,r=on?9+6*(1-ph):7;ctx.fillStyle=on?(col||KC.gold):'rgba(245,243,238,.35)';ctx.beginPath();ctx.arc(x+(i-(n-1)/2)*30,y,r,0,TAU);ctx.fill()}}
function wordBlock(x,y,w,col,a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x-w/2,y-11,w,22,6);ctx.fill();ctx.fillStyle='rgba(18,10,6,.35)';ctx.fillRect(x-w/2+6,y-2,w-12,4);ctx.restore()}

/* ---------- STAGE set: concert, grown Ed ---------- */
function edStage(t,x,y,s,m){spotOn(x,y-60,1);backGlow(x,y+40,150*s);groundShadow(x,y+238*s,48*s);C=ctx;
 person(t,Object.assign({},ED,{x,y,s,blink:blink(t,BL_P),arm:'down',armK:0},m));if(!m.noGuitar)guitar(x-6*s,y+150*s,.95*s,-.42,t)}
function stageFrame(t,sc){const v=sc.v;farPass(c=>stageBG(c,t,{wall:[200,110,40]}));C=ctx;
 if(v==='hook'){edStage(t,180,390,1,{look:[.1,-.1],brow:.6,smile:.6,lean:Math.sin(t*5)*.06});flare(180,300,.8,t)}
 else if(v==='cured'){const k=E.spring(cl((t-30.15)/.35));edStage(t,180,380,1,{look:[0,-.2],brow:.8,smile:.4,open:.25+Math.max(0,Math.sin(t*10))*.4,arm:'mic',armK:k,prop:'mic',noGuitar:1});
  if(t>30.85)burst(t,30.9,180,330,{n:16});crowdFG(t,{jump:1.4})}
 else{const k=E.out(cl((t-37.25)/.5));edStage(t,180,390,1,{look:[.2,0],brow:.7,smile:.5+.4*k,happy:t>38.25?1:0,lean:Math.sin(t*4)*.05});flare(180,300,.6,t);crowdFG(t)}}

/* ---------- BEDROOM set: kid Ed's room, warm memory light ---------- */
function bedroomBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#3e3048');g.addColorStop(1,'#6a5060');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 const wx=200,wy=40,ww=130,wh=150,sk=c.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#4a5a98');sk.addColorStop(1,'#f0a870');c.fillStyle=sk;c.fillRect(wx,wy,ww,wh);c.strokeStyle='#f0e6d4';c.lineWidth=6;c.strokeRect(wx,wy,ww,wh);c.lineWidth=3;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.stroke();
 [['#3e9c9a',-60,60],['#c9a24a',40,90]].forEach(([col,x,y])=>{c.fillStyle=col;c.fillRect(x,y,70,96);c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(x+35,y+40,20,0,TAU);c.fill();c.fillRect(x+12,y+72,46,6)});
 c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(80,300,10,80,300,260);gg.addColorStop(0,'rgba(255,200,130,.45)');gg.addColorStop(1,'rgba(255,200,130,0)');c.fillStyle=gg;c.fillRect(-200,0,600,600);c.restore();
 c.fillStyle='#8a4a4a';c.fillRect(-300,430,260,90);c.fillStyle='#e8dcc8';c.fillRect(-300,418,260,18);
 c.fillStyle='#3a2a26';c.fillRect(-300,520,960,300)}
function kid(t,x,y,s,m){groundShadow(x,y+238*s,44*s);C=ctx;legs(t,x,y,s,{jeans:'#34405a',ph:m.ph,amp:m.amp||0});
 person(t,Object.assign({},KID,{x,y,s,blink:blink(t,BL_P),arm:'down',armK:0},m))}
function bedroomFrame(t,sc){const v=sc.v;farPass(c=>bedroomBG(c,t));C=ctx;
 if(v==='kid'){kid(t,180,390,1,{look:[.3,0],brow:.5,worry:.7,smile:-.2,open:.3+Math.abs(Math.sin(t*14))*.2});
  bubble(275,255,110,46,E.spring(cl((t-1.12)/.3)),'I-I-I...',{jit:t,size:20,tail:-1})}
 else if(v==='therapy'){const tx=250,ty=400;person(t,Object.assign({},THER,{x:tx,y:ty,s:.85,look:[-.7,.1],brow:.7,smile:.5,blink:blink(t,[8.0]),arm:'point',armK:E.spring(cl((t-7.6)/.35))*.6}));
  kid(t,95,410,.8,{look:[.7,.2],brow:.5,worry:.4,smile:0,open:Math.abs(Math.sin(t*9))*.25});
  ctx.fillStyle='#7a5236';ctx.fillRect(40,575,280,14);ctx.fillRect(60,589,10,40);ctx.fillRect(290,589,10,40);
  ['CAT','SUN','BALL'].forEach((w,i)=>{const k=E.spring(cl((t-7.5-i*.25)/.3));if(k>0){ctx.save();ctx.translate(130+i*55,560);ctx.scale(k,k);ctx.fillStyle='#f6f2e6';ctx.beginPath();ctx.roundRect(-22,-15,44,28,4);ctx.fill();ktext(w,0,4,11,{col:KC.ink,stroke:0});ctx.restore()}})}
 else if(v==='nohelp'){kid(t,180,395,1,{look:[0,.6],brow:.3,worry:.8,smile:-.4,blink:blink(t,[9.9])});
  const k=E.spring(cl((t-9.65)/.3));ctx.save();ctx.translate(255,290);ctx.rotate(.1);ctx.fillStyle='#f6f2e6';ctx.beginPath();ctx.roundRect(-34,-22,68,44,5);ctx.fill();ktext('SUN',0,6,16,{col:KC.ink,stroke:0});
  if(k>0){ctx.scale(k,k);ctx.strokeStyle=KC.red;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-26,-26);ctx.lineTo(26,26);ctx.moveTo(26,-26);ctx.lineTo(-26,26);ctx.stroke()}ctx.restore()}
 else if(v==='nine'){const k=E.spring(cl((t-11.0)/.4));kid(t,130,400,.9,{look:[.7,.4],brow:lerp(.5,1,k),smile:lerp(.2,.9,k),open:k*.3,arm:'up',armK:k*.4});
  const bx=265,by=520;ctx.fillStyle='#c0503a';ctx.fillRect(bx-40,by-50,80,60);ctx.fillStyle=KC.gold;ctx.fillRect(bx-6,by-50,12,60);
  ctx.save();ctx.translate(bx,by-50-k*40);ctx.rotate(k*.6);ctx.fillStyle='#d8604a';ctx.fillRect(-46,-12,92,14);ctx.restore();
  if(k>.05){ctx.save();ctx.translate(bx,by-60-k*70);ctx.scale(k,k);ctx.fillStyle='rgba(220,225,235,.9)';ctx.fillRect(-36,-36,72,72);ctx.fillStyle='#2a2a34';ctx.fillRect(-30,-30,60,60);disc(0,0,24,t);ctx.restore();burst(t,11.04,bx,by-130,{n:10})}}
 else if(v==='cd'){const k=E.io(cl((t-12.2)/.9)),px=180,py=470;ctx.fillStyle='#2a2a34';ctx.beginPath();ctx.roundRect(px-110,py-30,220,90,12);ctx.fill();ctx.fillStyle='#1a1a22';ctx.fillRect(px-80,py-20,160,10);
  disc(px,lerp(300,py-15,k),60*(1-k*.4),t*4);ctx.fillStyle='#2a2a34';ctx.fillRect(px-110,py-14,220,74);ctx.fillStyle='#1a1a22';ctx.beginPath();ctx.roundRect(px-80,py-24,160,14,4);ctx.fill();
  const on=t>13.1;ctx.fillStyle=on?KC.green:'#3a3a44';ctx.beginPath();ctx.arc(px+80,py+30,7,0,TAU);ctx.fill();if(on){ctx.fillStyle=KC.cream;ctx.beginPath();ctx.moveTo(px-12,py+18);ctx.lineTo(px+10,py+30);ctx.lineTo(px-12,py+42);ctx.closePath();ctx.fill()}}
 else if(v==='learn'){kid(t,135,400,.95,{look:[.6,.5],brow:.8,smile:.4,open:Math.abs(Math.sin(t*12))*.3});headphones(135,400,.95);
  ctx.save();ctx.translate(270,470);ctx.rotate(.08);ctx.fillStyle='#f6f2e6';ctx.fillRect(-48,-62,96,124);ctx.strokeStyle='rgba(60,80,120,.7)';ctx.lineWidth=3;
  for(let i=0;i<8;i++){const w=cl((t-13.7)*1.6-i*.35)*76;if(w>0){ctx.beginPath();ctx.moveTo(-38,-48+i*14);ctx.lineTo(-38+w,-48+i*14);ctx.stroke()}}ctx.restore();
  if(t>14.24)react(t,14.24,15.17,270,385,'sparkle')}
 else if(v==='rap1'){const bob=Math.abs(Math.sin(t*9))*6;kid(t,180,395+bob,1,{look:[.1,-.1],brow:.9,smile:.5,open:.2+Math.abs(Math.sin(t*16))*.5,arm:'point',armK:.5+.5*Math.abs(Math.sin(t*9))});headphones(180,395+bob,1);notesFrom(t,180,330,6,15.17)}
 else if(v==='rap2'){const bob=Math.abs(Math.sin(t*9))*10,x=lerp(120,240,(Math.sin((t-16.4)*2.4)+1)/2);kid(t,x,395-bob,.82,{look:[.3,-.2],brow:.9,smile:.8,happy:1,open:.4,arm:'up',armK:.7,amp:.6,ph:t*9});headphones(x,395-bob,.82);
  ctx.save();ctx.translate(290,250);ctx.rotate(t*4);ctx.strokeStyle=KC.gold;ctx.lineWidth=6;ctx.lineCap='round';for(let i=0;i<2;i++){ctx.rotate(Math.PI);ctx.beginPath();ctx.arc(0,0,26,0,Math.PI*.75);ctx.stroke();ctx.fillStyle=KC.gold;ctx.beginPath();ctx.moveTo(26*Math.cos(Math.PI*.75)-8,26*Math.sin(Math.PI*.75));ctx.lineTo(26*Math.cos(Math.PI*.75)+8,26*Math.sin(Math.PI*.75)+2);ctx.lineTo(26*Math.cos(Math.PI*.75)-2,26*Math.sin(Math.PI*.75)+12);ctx.closePath();ctx.fill()}ctx.restore()}
 else if(v==='timing'){const bt=Math.abs(Math.sin(t*Math.PI*2));kid(t,180,395,1,{look:[0,0],brow:.8,smile:.6,open:bt*.55});headphones(180,395,1);beatDots(t,180,575,4,120,KC.gold)}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='brain'?'#2a1838':v==='fast'||v==='onbeat'||v==='beat'?'#123a5a':v==='album'?'#2a2440':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,[5.2,20.0,34.05,36.25]);
 if(v==='album'){const k=E.spring(cl((t-3.1)/.45));backGlow(180,420,160*k,'255,214,150',.6);disc(180,420,90*k,t*3);if(t>3.79)burst(t,3.79,180,420,{n:12})}
 else if(v==='most'){const x=180,y=430,s=.85;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:.8,smile:.3,look:[.4,-.6],arm:'chin',armK:E.spring(cl((t-4.7)/.35))}));
}
 else if(v==='slow'){const st=cl((t-6.0)/1.1),w=lerp(90,300,E.out(st));bubble(180,480,w,70,1,'s'+'-'.repeat(Math.floor(st*3))+'l'+'-'.repeat(Math.floor(st*3))+'o'+'-'.repeat(Math.floor(st*3))+'w',{size:26});
  ctx.save();ctx.translate(180,575);ctx.fillStyle='rgba(12,17,34,.9)';ctx.beginPath();ctx.arc(0,0,30,0,TAU);ctx.fill();ctx.strokeStyle=KC.cream;ctx.lineWidth=3;ctx.stroke();ctx.rotate(t*.8);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-22);ctx.stroke();ctx.restore()}
 else if(v==='talk'||v==='sing'){const x=150,y=v==='sing'?400:420,s=v==='sing'?1:.9,sing=v==='sing';groundShadow(x,y+238*s,40);C=ctx;
  person(t,Object.assign({},FOLK[1],{x,y,s,blink:bk,brow:sing?.9:.4,worry:sing?0:.7,smile:sing?.6:-.2,happy:sing&&t>21.2?1:0,open:sing?.35+Math.sin(t*6)*.15:Math.abs(Math.sin(t*15))*.2,look:[.5,-.1]}));
  if(!sing)bubble(270,290,110,46,E.spring(cl((t-19.5)/.3)),'W-W-W...',{jit:t,size:18});
  else{ctx.save();ctx.strokeStyle=KC.gold;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=40;i++){const px=x+40+i*4.5,py=y+30+Math.sin(i*.4-t*8)*10;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();ctx.restore();notesFrom(t,260,380,5,20.6)}}
 else if(v==='brain'){brainIcon(t,{t0:21.95,t1:24.05,x:180,y:420,s:2.4,glow:[[22.1,'all',KC.gold],[22.9,'center',KC.green]]});beatDots(t,180,560,4,120,KC.green)}
 else if(v==='beat'){const bt=24.05;for(let i=0;i<4;i++){const x=75+i*70,tb=bt+.2+i*.27,k=E.spring(cl((t-tb)/.25));ctx.fillStyle='rgba(245,243,238,.3)';ctx.beginPath();ctx.arc(x,520,9,0,TAU);ctx.fill();
   if(t>tb-.3){const y=lerp(300,495,E.in?E.in(cl((t-tb+.3)/.3)):cl((t-tb+.3)/.3));wordBlock(x,Math.min(y,495),54,i%2?KC.cream:KC.gold,1);if(t>tb&&t<tb+.2){ctx.fillStyle=KC.gold;ctx.beginPath();ctx.arc(x,520,9+12*k,0,TAU);ctx.fill()}}}}
 else if(v==='fast'||v==='onbeat'){const lane=v==='fast'?480:470,sp=v==='fast'?260:150,sc2=v==='onbeat'?1.4:1;
  ctx.fillStyle='rgba(12,17,34,.85)';ctx.fillRect(-20,lane-40,400,80);for(let i=0;i<8;i++){const bx=((i*60-t*sp)%480+480)%480-60;ctx.fillStyle='rgba(245,243,238,.25)';ctx.fillRect(bx,lane-40,2,80)}
  ctx.fillStyle=KC.gold;ctx.fillRect(178,lane-50,4,100);
  for(let i=0;i<16;i++){const bx=((i*30-t*sp)%480+480)%480-60,near=Math.abs(bx-180)<12,w=22*sc2;wordBlock(bx,lane,w,near?KC.gold:(i%3?KC.cream:'#9ac0ea'),1);if(near&&v==='onbeat'){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(255,214,120,.5)';ctx.beginPath();ctx.arc(180,lane,30,0,TAU);ctx.fill();ctx.restore()}}
  if(v==='fast')speedLines(t,.6)}
 else if(v==='everyone'){[[80,FOLK[0],'question'],[180,FOLK[2],'check'],[280,FOLK[1],'question']].forEach(([x,f,ic],i)=>{const y=440,s=.68;groundShadow(x,y+238*s,30);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
   person(t,Object.assign({},f,{x,y,s,blink:bk,brow:ic==='check'?.9:.5,worry:ic==='check'?0:.4,smile:ic==='check'?.8:0,look:[0,-.4]}));
   const k=E.spring(cl((t-33.65-i*.15)/.3));if(k>0){ctx.save();ctx.translate(x+40,y+70);ctx.scale(k,k);ctx.fillStyle=ic==='check'?KC.green:'rgba(12,17,34,.9)';ctx.beginPath();ctx.arc(0,0,17,0,TAU);ctx.fill();icon(ic,0,0,.9,ic==='check'?KC.ink:KC.gold);ctx.restore()}})}
 else if(v==='you'){const x=150,y=420,s=.9,flow=cl((t-36.35)/.4);groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a'});
  person(t,Object.assign({},FOLK[2],{x,y,s,blink:bk,brow:lerp(.4,.9,flow),worry:(1-flow)*.7,smile:lerp(-.2,.7,flow),open:flow>0?.3+Math.abs(Math.sin(t*8))*.2:Math.abs(Math.sin(t*14))*.15,look:[.5,0]}));
  if(flow<=0)bubble(270,290,110,46,E.spring(cl((t-35.1)/.3)),'I-I-I...',{jit:t,size:18});else{notesFrom(t,260,360,4,36.35);beatDots(t,200,575,4,120,KC.gold)}}}

/* ---------- Iris's desk prop: a tiny guitar on a stand ---------- */
function deskProp(t,sc){const x=255,y=400;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+42,22,4,0,0,TAU);ctx.fill();ctx.restore();guitar(x,y+10,.32,-1.35,t)}
