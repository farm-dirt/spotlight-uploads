/* ---------- episode: How Einstein imagined chasing a light beam ---------- */
const SCENES=[
 {s:0,e:1.30,set:'space',v:'hook',desc:'MED: famous older Einstein on a starry hill looks up, low tilted camera, a light streak flies behind him'},
 {s:1.30,e:2.10,set:'studio',v:'race',desc:'INS: inside a glowing head outline, a tiny runner races a light beam'},
 {s:2.10,e:3.15,set:'space',v:'dream',desc:'WIDE: small Einstein on the hill under a huge sky, a daydream cloud puffs up'},
 {s:3.15,e:4.21,set:'desk',v:'secret',desc:'IRIS: Iris at her desk leans in and asks, the secret'},
 {s:4.21,e:5.66,set:'space',v:'pictured',desc:'ECU: Einstein closes his eyes, a little glowing picture lights above his head'},
 {s:5.66,e:7.30,set:'studio',v:'most',desc:'MED: a woman thinks, hand on chin'},
 {s:7.30,e:9.41,set:'studio',v:'labs',desc:'WIDE: a lab bench with flasks pops up, then a board fills with long math'},
 {s:9.41,e:10.45,set:'desk',v:'but',desc:'IRIS: Iris raises a finger, but'},
 {s:10.45,e:11.52,set:'studio',v:'frame',desc:'INS: an empty picture frame spins in and a light beam draws inside it'},
 {s:11.52,e:12.80,set:'room',v:'sixteen',desc:'WIDE: teen Einstein at a school desk by a night window, a ring counts to 16',flash:'l'},
 {s:12.80,e:14.49,set:'space',v:'chase',desc:'MED: tracking shot, teen Einstein runs right beside a glowing light beam'},
 {s:14.49,e:15.68,set:'space',v:'see',desc:'CU: teen Einstein beside the beam turns his head to it, curious, a question mark pops'},
 {s:15.68,e:17.77,set:'space',v:'frozen',desc:'INS: the moving light wave slows and freezes into ice blue'},
 {s:17.77,e:19.56,set:'desk',v:'interesting',desc:'IRIS: Iris leans in close, here is where it gets interesting'},
 {s:19.56,e:22.02,set:'studio',v:'nobody',desc:'WIDE: three people stare at a frozen wave that should not exist, question marks pop'},
 {s:22.02,e:23.99,set:'room',v:'called',desc:'CU: teen Einstein, hand on chin, a thought cloud shows the beam'},
 {s:23.99,e:25.58,set:'studio',v:'step1',desc:'INS: a picture frame draws a little scene of a runner and a beam'},
 {s:25.58,e:27.21,set:'studio',v:'step2',desc:'ECU: the little scene cracks, red cracks and a bang icon'},
 {s:27.21,e:28.59,set:'office',v:'clerk',desc:'WIDE: 1905 patent office, young Einstein with a dark mustache at his desk, low angle, light flare',flash:'r'},
 {s:28.59,e:30.48,set:'office',v:'publish',desc:'CU: young Einstein lifts his paper, it glows, sparkles burst'},
 {s:30.48,e:32.35,set:'desk',v:'proof',desc:'IRIS: Iris shakes her head kindly, a daydream is not proof'},
 {s:32.35,e:33.68,set:'office',v:'years',desc:'MED: young Einstein scribbles math, pages pile up'},
 {s:33.68,e:35.08,set:'office',v:'math',desc:'INS: close on his pen and a growing stack of math pages'},
 {s:35.08,e:36.55,set:'studio',v:'stuck',desc:'WIDE: a viewer stares at a tangled knot, sweat drop'},
 {s:36.55,e:37.87,set:'studio',v:'stare',desc:'ECU: the viewer closes their eyes, a glowing picture lights above'},
 {s:37.87,e:38.68,set:'space',v:'loop',desc:'CU: famous older Einstein smiles under the stars, the light beam glows behind him'},
 {s:38.68,e:41,set:'space',v:'end',desc:'WIDE: Einstein on the starry hill, the light beam sweeps past, sparkles'},
];
const sceneAt=t=>SCENES.find(x=>t>=x.s&&t<x.e)||SCENES[SCENES.length-1];
let IRIS_LOOK=[.45,0],GLINT_T=18.72;
SHAKES.push([1.75,2],[16.50,2],[29.14,2]);

/* ---------- cast ---------- */
// famous older Einstein (how everyone pictures him): wild white hair, white mustache, gray sweater
const ICON={skin:'#f1cdb2',hair:{style:'wild',col:'#efeee8',strand:'rgba(120,120,130,.3)'},mustache:'#d9d6cf',browCol:'#a9a6a0',outfit:{type:'sweater',col:'#8b8f99',col2:'#6c707a'},seed:3};
// teen Einstein, 1895: short dark brown hair, clean-shaven, dark school jacket
const TEEN={skin:'#f3d2b8',hair:{style:'short',col:'#3a2618'},browCol:'#3a2618',outfit:{type:'suit',col:'#2e3442',col2:'#f2efe6'},seed:4};
// patent clerk Einstein, 1905: thick dark wavy hair, dark mustache, light gray suit and tie
const CLERK={skin:'#f1cdb2',hair:{style:'wild',col:'#3a2618',strand:'rgba(20,10,5,.3)'},mustache:'#3a2618',browCol:'#3a2618',outfit:{type:'suit',col:'#8a8478',col2:'#f2efe6'},seed:5};
const FOLK=[
 {skin:'#e8b894',hair:{style:'long',col:'#4a2a18'},browCol:'#3a2418',outfit:{type:'sweater',col:'#a0584a',col2:'#f0d8c8'},seed:7},
 {skin:'#c99070',hair:{style:'short',col:'#2a1810'},browCol:'#2a1810',outfit:{type:'sweater',col:'#3e9c9a',col2:'#d8f0e8'},seed:9},
 {skin:'#8a5a3e',hair:{style:'curls',col:'#1a1210'},browCol:'#1a1210',outfit:{type:'tee',col:'#c9a24a',col2:'#f0e0b0'},seed:11},
];
const BL_P=[0.7,2.84,5.01,12.19,15.03,22.94,28.03,33.68,38.73];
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
// light helpers (the template build has no cinematic.js)
function backGlow(x,y,r,col='255,214,150',a=.55){if(r<=0)return;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function flare(x,y,a,t){ctx.save();ctx.globalCompositeOperation='screen';const p=.85+.15*Math.sin(t*3);const g=ctx.createRadialGradient(x,y,1,x,y,70*p);g.addColorStop(0,`rgba(255,240,210,${.5*a})`);g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.fillRect(x-80,y-80,160,160);
 ctx.fillStyle=`rgba(255,235,200,${.25*a})`;ctx.fillRect(x-120*p,y-1.5,240*p,3);ctx.restore()}
function speedLines(t,a){ctx.save();ctx.strokeStyle=`rgba(245,243,238,${.25*a})`;ctx.lineWidth=2;for(let i=0;i<10;i++){const y=360+((i*37)%140),x=((i*97-t*700)%500+500)%500-70;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+50,y);ctx.stroke()}ctx.restore()}
function w2s(x,y){return [180+(x-CAM.fx-CAM.dx)*CAM.s,320+(y-CAM.fy-CAM.dy)*CAM.s]}
function bubble(x,y,w,h,k,txt,o={}){if(k<=0)return;ctx.save();ctx.translate(x+(o.jit?Math.sin(o.jit*47)*2.2:0),y);ctx.scale(k,k);ctx.fillStyle=o.bg||'#f6f2e8';ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,14);ctx.fill();
 ctx.beginPath();ctx.moveTo((o.tail||-1)*w*.2,h/2-2);ctx.lineTo((o.tail||-1)*w*.32,h/2+16);ctx.lineTo((o.tail||-1)*w*.05,h/2-2);ctx.closePath();ctx.fill();
 ktext(txt,0,o.size?o.size*.35:7,o.size||20,{col:o.col||KC.ink,stroke:0});ctx.restore()}
/* ---------- light beam: glowing band + wave. ph = wave phase, fz = 0..1 frozen (ice blue) ---------- */
function lightBeam(x0,x1,y,t,o={}){const a=o.a??1,fz=o.fz||0,ph=o.ph??t*14,amp=o.amp||14;ctx.save();ctx.globalCompositeOperation='screen';
 const col=fz>.5?'150,210,255':'255,236,180',g=ctx.createLinearGradient(0,y-34,0,y+34);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(.5,`rgba(${col},${.5*a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x0,y-34,x1-x0,68);
 ctx.strokeStyle=fz>.5?`rgba(200,236,255,${a})`:`rgba(255,246,214,${a})`;ctx.lineWidth=4;ctx.lineCap='round';ctx.shadowColor=fz>.5?'#8fd0ff':'#ffd98a';ctx.shadowBlur=14;
 ctx.beginPath();for(let x=x0;x<=x1;x+=3){const yy=y+Math.sin(x*.07-ph)*amp;x===x0?ctx.moveTo(x,yy):ctx.lineTo(x,yy)}ctx.stroke();ctx.restore();
 if(fz>.5){ctx.save();ctx.fillStyle=`rgba(230,246,255,${a*(fz-.5)*2})`;for(let x=x0+20;x<x1;x+=45){const yy=y+Math.sin(x*.07-ph)*amp;ctx.save();ctx.translate(x,yy);ctx.rotate(Math.PI/4);ctx.fillRect(-4,-4,8,8);ctx.restore()}ctx.restore()}}
// phase that slows to a stop after tf
const freezePh=(t,tf)=>t<tf?t*14:14*(tf+(1-Math.exp(-(t-tf)*16/5))/(16/5));
function sparkles(t,x,y,w,h,n,col){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const px=x+((i*97)%w),py=y+((i*53)%h)-((t*20+i*7)%h)*.3,a=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillStyle=`rgba(${col||'255,240,200'},${a*.8})`;ctx.beginPath();ctx.arc(px,py,1.2+(i%3)*.6,0,TAU);ctx.fill()}ctx.restore()}
function frameBox(x,y,w,h,k,rot,inner){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(k,k);ctx.fillStyle='#14182c';ctx.fillRect(-w/2,-h/2,w,h);
 if(inner){ctx.save();ctx.beginPath();ctx.rect(-w/2,-h/2,w,h);ctx.clip();inner();ctx.restore()}
 ctx.strokeStyle=KC.gold;ctx.lineWidth=10;ctx.strokeRect(-w/2,-h/2,w,h);ctx.strokeStyle='rgba(120,70,20,.8)';ctx.lineWidth=2;ctx.strokeRect(-w/2+6,-h/2+6,w-12,h-12);ctx.restore()}

/* ---------- SPACE set: dream hill under the stars ---------- */
function spaceBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-140,0,560);g.addColorStop(0,'#070a22');g.addColorStop(.6,'#1c1a4a');g.addColorStop(1,'#3a2a5a');c.fillStyle=g;c.fillRect(-300,-160,960,900);
 c.save();c.globalCompositeOperation='screen';[[60,120,180,'90,80,200'],[300,60,160,'200,90,160'],[200,300,200,'60,120,200']].forEach(([x,y,r,col])=>{const n=c.createRadialGradient(x,y,4,x,y,r);n.addColorStop(0,`rgba(${col},.32)`);n.addColorStop(1,`rgba(${col},0)`);c.fillStyle=n;c.fillRect(x-r,y-r,2*r,2*r)});
 for(let i=0;i<90;i++){const x=(i*73)%620-130,y=(i*131)%560-130,a=.35+.65*Math.abs(Math.sin(t*1.6+i*1.7));c.fillStyle=`rgba(255,250,235,${a})`;c.beginPath();c.arc(x,y,.8+(i%4)*.45,0,TAU);c.fill()}c.restore();
 c.fillStyle='#121632';c.beginPath();c.ellipse(180,700,460,190,0,0,TAU);c.fill();c.strokeStyle='rgba(160,170,255,.35)';c.lineWidth=3;c.beginPath();c.ellipse(180,700,460,190,0,Math.PI*1.15,Math.PI*1.85);c.stroke()}
function star(t,P,x,y,s,m){backGlow(x,y-10,150*s,'150,170,255',.35);groundShadow(x,y+238*s,44*s);C=ctx;if(m.legs)legs(t,x,y,s,Object.assign({jeans:'#2a2e40',shoe:'#2a2018',sole:'#120c08'},m.legs));
 person(t,Object.assign({},P,{x,y,s,blink:blink(t,BL_P),arm:'down',armK:0},m))}
function spaceFrame(t,sc){const v=sc.v;farPass(c=>spaceBG(c,t));C=ctx;
 if(v==='hook'){lightBeam(-120,480,250,t,{a:.55+.45*cl(t/.3),amp:10});star(t,ICON,180,390,1,{look:[.2,-.5],brow:.9,smile:.5,lean:Math.sin(t*2)*.04});flare(180,300,.8,t)}
 else if(v==='dream'){star(t,ICON,180,420,.62,{look:[.1,-.7],brow:.8,smile:.7,happy:t>2.74?1:0});
  thought(t,{t0:2.41,t1:3.22,fx:195,fy:395,x:262,y:410,w:100,h:60,draw:()=>{ctx.save();ctx.scale(.5,.5);lightBeam(-100,100,0,t,{amp:10});ctx.restore()}})}
 else if(v==='pictured'){const cl0=t>4.31&&t<5.01;star(t,ICON,180,395,1,{look:[0,-.3],brow:.9,smile:.5,blink:cl0?1:blink(t,BL_P),happy:t>5.06?1:0});
  if(t>4.81){const k=E.spring(cl((t-4.83)/.35));frameBox(180,264,80,50,k,0,()=>lightBeam(-40,40,0,t,{amp:7}));if(t>4.91)burst(t,4.91,180,264,{n:8})}}
 else if(v==='chase'){const run=t*9;lightBeam(-200,560,345,t,{amp:13});speedLines(t,.8);
  star(t,TEEN,170,380+Math.abs(Math.sin(run))*-6,.82,{look:[.8,-.1],brow:.9,smile:.6,open:.25,lean:.12,arm:'fist',armK:.7,legs:{ph:run,amp:1}})}
 else if(v==='see'){lightBeam(-200,560,330,t,{amp:13});star(t,TEEN,170,395,1,{look:[lerp(0,.9,E.out(cl((t-14.58)/.3))),-.2],brow:1,smile:.2,open:.2});react(t,15.08,15.68,260,345,'?')}
 else if(v==='frozen'){const fz=cl((t-16.50)/.3);lightBeam(-60,420,400,t,{ph:freezePh(t,16.03),fz,amp:30});if(t>16.50)burst(t,16.50,180,400,{n:12});sparkles(t,-20,260,400,280,30,fz>.5?'190,230,255':'255,236,190')}
 else{const k=E.out(cl((t-37.93)/.5));lightBeam(-120,480,v==='end'?300:265,t,{amp:10,a:.9});star(t,ICON,180,390,1,{look:[.15,-.05],brow:.8,smile:.5+.4*k,happy:t>38.73?1:0,lean:Math.sin(t*3)*.04});flare(180,300,.6,t);sparkles(t,0,200,360,300,24)}}

/* ---------- ROOM set: teen Einstein's study, 1895, night ---------- */
function roomBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#2e2230');g.addColorStop(1,'#5a4034');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 const wx=200,wy=60,ww=130,wh=170,sk=c.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#0c1030');sk.addColorStop(1,'#2a2a60');c.fillStyle=sk;c.fillRect(wx,wy,ww,wh);
 for(let i=0;i<14;i++){c.fillStyle=`rgba(255,250,230,${.4+.6*Math.abs(Math.sin(t*2+i))})`;c.beginPath();c.arc(wx+8+(i*37)%(ww-16),wy+8+(i*23)%(wh-16),1.2,0,TAU);c.fill()}
 c.strokeStyle='#d8c8a8';c.lineWidth=6;c.strokeRect(wx,wy,ww,wh);c.lineWidth=3;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
 c.fillStyle='#3a261a';c.fillRect(-120,40,150,300);['#7a3a2a','#2e5a4a','#8a6a2a','#3a3a6a','#6a2a3a'].forEach((col,i)=>{for(let r=0;r<3;r++){c.fillStyle=col;c.fillRect(-110+i*26+((r*7)%9),58+r*95,20,80)}});
 c.save();c.globalCompositeOperation='screen';const gg=c.createRadialGradient(60,330,10,60,330,260);gg.addColorStop(0,'rgba(255,190,110,.5)');gg.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=gg;c.fillRect(-200,60,600,600);c.restore()}
function schoolDesk(){ctx.fillStyle='#5a3a22';ctx.fillRect(-40,505,440,26);ctx.fillStyle='#3e2616';ctx.fillRect(-40,531,440,120);
 ctx.fillStyle='#f2ead6';ctx.save();ctx.translate(250,496);ctx.rotate(-.06);ctx.fillRect(-40,-8,80,12);ctx.restore();
 ctx.fillStyle='#c9a24a';ctx.fillRect(60,470,10,36);ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(65,462,2,65,462,70);g.addColorStop(0,'rgba(255,220,140,.8)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(-10,390,150,150);ctx.restore();ctx.fillStyle='#fff2c0';ctx.beginPath();ctx.ellipse(65,463,4,8,0,0,TAU);ctx.fill()}
function roomFrame(t,sc){const v=sc.v;farPass(c=>roomBG(c,t));C=ctx;
 if(v==='sixteen'){person(t,Object.assign({},TEEN,{x:210,y:400,s:.9,blink:blink(t,BL_P),look:[.6,-.5],brow:.8,smile:.3,arm:'chin',armK:E.spring(cl((t-12.09)/.35))}));schoolDesk()}
 else{const k=E.spring(cl((t-22.14)/.35));person(t,Object.assign({},TEEN,{x:170,y:395,s:1,blink:blink(t,BL_P),look:[.5,-.6],brow:.9,smile:.4,arm:'chin',armK:k}));schoolDesk();
  thought(t,{t0:22.34,t1:24.04,fx:200,fy:345,x:215,y:250,w:120,h:70,draw:()=>{ctx.save();ctx.scale(.5,.5);lightBeam(-100,100,0,t,{amp:10});ctx.restore()}})}}

/* ---------- OFFICE set: Swiss patent office, 1905, daylight ---------- */
function officeBG(c,t){C=c;c.clearRect(0,0,1080,1920);camT(c,.6);
 let g=c.createLinearGradient(0,-120,0,520);g.addColorStop(0,'#8a9078');g.addColorStop(1,'#b8b496');c.fillStyle=g;c.fillRect(-300,-140,960,900);
 const wx=190,wy=20,ww=150,wh=260,sk=c.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#bcdcf0');sk.addColorStop(1,'#f6e8c8');c.fillStyle=sk;c.fillRect(wx,wy,ww,wh);c.strokeStyle='#6a5236';c.lineWidth=7;c.strokeRect(wx,wy,ww,wh);c.lineWidth=3;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/3);c.lineTo(wx+ww,wy+wh/3);c.stroke();
 c.save();c.globalCompositeOperation='screen';c.fillStyle='rgba(255,240,200,.16)';c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+ww,wy);c.lineTo(wx-80,560);c.lineTo(wx-260,560);c.closePath();c.fill();c.restore();
 c.fillStyle='#6a4a2e';c.fillRect(-130,60,170,420);for(let r=0;r<6;r++)for(let k=0;k<2;k++){c.fillStyle='#7e5a3a';c.fillRect(-120+k*82,72+r*66,74,56);c.fillStyle='#d8c090';c.fillRect(-90+k*82,96+r*66,14,6)}}
function officeDesk(t,n){ctx.fillStyle='#6a4426';ctx.fillRect(-40,500,440,24);ctx.fillStyle='#4a2e18';ctx.fillRect(-40,524,440,130);
 for(let i=0;i<(n||3);i++){ctx.fillStyle=i%2?'#efe6d0':'#f8f2e2';ctx.fillRect(40+((i*13)%20),494-i*4,80,6)}}
function officeFrame(t,sc){const v=sc.v;farPass(c=>officeBG(c,t));C=ctx;
 if(v==='clerk'){backGlow(180,380,170,'255,214,150',.5);person(t,Object.assign({},CLERK,{x:180,y:395,s:1,blink:blink(t,BL_P),look:[.1,-.1],brow:.8,smile:.5}));officeDesk(t,4);flare(180,300,.7,t)}
 else if(v==='publish'){const k=E.spring(cl((t-28.62)/.4));person(t,Object.assign({},CLERK,{x:160,y:395,s:1,blink:blink(t,BL_P),look:[.6,-.3],brow:1,smile:.8,happy:t>29.62?1:0,arm:'up',armK:k*.8}));officeDesk(t,2);
  const px=lerp(240,255,k),py=lerp(500,360,k);backGlow(px,py,90*k,'255,226,150',.7);ctx.save();ctx.translate(px,py);ctx.rotate(.12);ctx.fillStyle='#fbf6e8';ctx.fillRect(-32,-42,64,84);ctx.fillStyle='rgba(60,60,80,.6)';for(let i=0;i<7;i++)ctx.fillRect(-24,-32+i*10,i===0?48:36+((i*7)%12),3);ctx.restore();
  if(t>29.14)burst(t,29.14,px,py,{n:14})}
 else if(v==='math'){officeDesk(t,0);const n=Math.floor(cl((t-33.68)/1.2)*10);for(let i=0;i<n;i++){ctx.fillStyle=i%2?'#efe6d0':'#f8f2e2';ctx.fillRect(40+((i*7)%10),494-i*5,90,6)}
  ctx.save();ctx.translate(235,450);ctx.rotate(-.05);ctx.fillStyle='#fbf6e8';ctx.fillRect(-60,-50,120,96);ctx.strokeStyle='rgba(50,50,80,.75)';ctx.lineWidth=2.2;let px=-48,py=-36;
  for(let i=0;i<6;i++){const w=cl((t-33.73)*1.6-i*.3)*96;if(w>0){ctx.beginPath();for(let x=0;x<=w;x+=3){const yy=-36+i*14+Math.sin(x*.5+i)*2;x?ctx.lineTo(-48+x,yy):ctx.moveTo(-48,yy)}ctx.stroke();px=-48+w;py=-36+i*14}}
  ctx.translate(px,py);ctx.rotate(.6);ctx.fillStyle='#2a2a34';ctx.fillRect(-3,-46,6,46);ctx.fillStyle=KC.gold;ctx.fillRect(-3,-46,6,8);ctx.restore()}
 else{const wr=Math.sin(t*14);person(t,Object.assign({},CLERK,{x:150,y:400,s:.95,blink:blink(t,BL_P),look:[.4,.7],brow:.6,smile:.1,worry:.3,arm:'point',armK:.5+.15*wr}));
  const n=3+Math.floor(cl((t-32.41)/2.4)*9);officeDesk(t,n);
  ctx.save();ctx.font='16px P';ctx.textAlign='center';['∫','x²','=','π','Σ','√'].forEach((s,i)=>{const d=((t-32.31)*.6+i/6)%1;ctx.globalAlpha=Math.sin(d*Math.PI);ctx.fillStyle=i%2?KC.gold:KC.cream;ctx.fillText(s,210+Math.sin(i*2.1)*50,470-d*170)});ctx.restore()}}

/* ---------- STUDIO (full-screen graphics) ---------- */
function puzzlePiece(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-40,-40,80,80,8);ctx.fill();ctx.beginPath();ctx.arc(40,0,13,0,TAU);ctx.arc(0,40,13,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-34,-34,68,10);ctx.restore()}
function knot(x,y,t){ctx.save();ctx.strokeStyle=KC.cream;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU*3,r=28+14*Math.sin(a*2.3+t*.8);const px=x+Math.cos(a)*r,py=y+Math.sin(a*1.3)*r*.8;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();ctx.restore()}
function studioFrame(t,sc){const v=sc.v;ctx.setTransform(1,0,0,1,0,0);studioBG(ctx,t,v==='step2'?'#3a1830':v==='labs'?'#16304a':v==='nobody'?'#123a5a':'#1e2440','#0a0c1e');
 camT(ctx,1);C=ctx;const bk=blink(t,[6.30,20.50,35.54]);
 if(v==='race'){const k=E.spring(cl((t-1.32)/.4));ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(180,460,10,180,460,150);g.addColorStop(0,'rgba(255,214,150,.35)');g.addColorStop(1,'rgba(255,214,150,0)');ctx.fillStyle=g;ctx.fillRect(0,260,360,320);ctx.restore();
  ctx.save();ctx.strokeStyle=KC.cream;ctx.lineWidth=5;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(180,460,110,0,TAU);ctx.stroke();ctx.restore();
  ctx.save();ctx.beginPath();ctx.arc(180,460,104,0,TAU);ctx.clip();lightBeam(60,60+240*k,445,t,{amp:12});const rx=lerp(70,230,cl((t-1.3)/.8)),ry=478;ctx.fillStyle=KC.cream;ctx.beginPath();ctx.arc(rx,ry,10,0,TAU);ctx.fill();ctx.strokeStyle=KC.cream;ctx.lineWidth=4.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(rx,ry+10);ctx.lineTo(rx-5,ry+28);ctx.lineTo(rx-15,ry+38+Math.sin(t*18)*4);ctx.moveTo(rx-5,ry+28);ctx.lineTo(rx+8,ry+38-Math.sin(t*18)*4);ctx.moveTo(rx,ry+14);ctx.lineTo(rx+12,ry+20);ctx.stroke();speedLines(t,.5);ctx.restore()}
 else if(v==='most'){const x=180,y=430,s=.85;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
  person(t,Object.assign({},FOLK[0],{x,y,s,blink:bk,brow:.8,smile:.3,look:[.4,-.6],arm:'chin',armK:E.spring(cl((t-5.81)/.35))}));react(t,6.70,7.30,250,330,'?')}
 else if(v==='labs'){ctx.fillStyle="#3a2a20";ctx.fillRect(-20,500,400,30);
  [[90,'#6ad0a0'],[170,'#e8806a'],[250,'#9ac0ea']].forEach(([x,col],i)=>{const k=E.spring(cl((t-7.40-i*.12)/.35));if(k<=0)return;ctx.save();ctx.translate(x,500);ctx.scale(k,k);ctx.fillStyle='rgba(230,240,255,.35)';ctx.beginPath();ctx.moveTo(-8,-90);ctx.lineTo(8,-90);ctx.lineTo(8,-55);ctx.lineTo(30,0);ctx.lineTo(-30,0);ctx.lineTo(-8,-55);ctx.closePath();ctx.fill();
   ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-20,-22);ctx.lineTo(20,-22);ctx.lineTo(30,0);ctx.lineTo(-30,0);ctx.closePath();ctx.fill();for(let b=0;b<3;b++){const d=((t*1.4)+b/3)%1;ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(Math.sin(b*3)*6,-20-d*80,3,0,TAU);ctx.fill()}ctx.restore()});
  ctx.fillStyle='#1e3a2a';ctx.fillRect(40,315,280,84);ctx.strokeStyle="#8a6a3a";ctx.lineWidth=6;ctx.strokeRect(40,315,280,84);ctx.strokeStyle='rgba(240,240,230,.85)';ctx.lineWidth=2.36;
  for(let i=0;i<5;i++){const w=cl((t-8.50)*2.2-i*.35)*230;if(w>0){ctx.beginPath();for(let x=0;x<=w;x+=4){const yy=332+i*15+Math.sin(x*.4+i)*2.36;x?ctx.lineTo(60+x,yy):ctx.moveTo(60,yy)}ctx.stroke()}}}
 else if(v==='frame'){const k=E.spring(cl((t-10.49)/.45));frameBox(180,420,240,170,k,(1-k)*.6,()=>{const w=cl((t-10.78)/.6);if(w>0)lightBeam(-130,-130+260*w,0,t,{amp:14})});if(t>10.83)sparkles(t,40,300,280,240,18)}
 else if(v==='nobody'){lightBeam(-20,380,340,t,{ph:16.03*14,fz:1,amp:24});[[80,FOLK[0]],[180,FOLK[2]],[280,FOLK[1]]].forEach(([x,f],i)=>{const y=450,s=.62;groundShadow(x,y+238*s,30);C=ctx;legs(t,x,y,s,{jeans:'#3d4a6a'});
   person(t,Object.assign({},f,{x,y,s,blink:bk,brow:.9,worry:.4,smile:-.1,open:.25,look:[(180-x)/200,-.7]}));react(t,20.06+i*.2,22.02,x+26,y-50,'?')})}
 else if(v==='step1'||v==='step2'){const z=v==='step2',k=z?1:E.spring(cl((t-23.82)/.4));
  frameBox(180,420,250,180,k,0,()=>{ctx.fillStyle='#1c2a5a';ctx.fillRect(-125,-90,250,180);ctx.fillStyle='#2a3a2a';ctx.fillRect(-125,50,250,40);
   const w=z?1:cl((t-24.34)/.7);lightBeam(-110,-110+220*w,-10,t,{amp:8,ph:z?freezePh(t,25.64):t*14,fz:z?cl((t-25.94)/.2):0});
   const rx=-110+200*Math.min(w,.9);ctx.fillStyle=KC.cream;ctx.beginPath();ctx.arc(rx,22,8,0,TAU);ctx.fill();ctx.strokeStyle=KC.cream;ctx.lineWidth=3.32;ctx.beginPath();ctx.moveTo(rx,30);ctx.lineTo(rx-4,44);ctx.moveTo(rx-4,44);ctx.lineTo(rx-12,52+Math.sin(t*16)*3);ctx.moveTo(rx-4,44);ctx.lineTo(rx+6,52-Math.sin(t*16)*3);ctx.stroke();
   if(z){const c2=cl((t-26.17)/.35);if(c2>0){ctx.strokeStyle=KC.red;ctx.lineWidth=4;ctx.lineCap='round';[[[0,-90],[-14,-40],[10,-6],[-6,30],[8,90]],[[-125,10],[-70,0],[-30,14]],[[125,-30],[70,-10],[30,-20]]].forEach(L=>{ctx.beginPath();const n=Math.max(2,Math.ceil(L.length*c2));L.slice(0,n).forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()})}}});
  if(z&&t>26.17){const kk=E.spring(cl((t-26.17)/.3));ctx.save();ctx.translate(130,470);ctx.scale(kk,kk);ctx.fillStyle=KC.red;ctx.beginPath();ctx.arc(0,0,22,0,TAU);ctx.fill();icon('bang',0,0,1,KC.cream);ctx.restore()}}
 else if(v==='stuck'){const x=130,y=430,s=.85;groundShadow(x,y+238*s,40);C=ctx;legs(t,x,y,s,{jeans:'#3a3a4a'});
  person(t,Object.assign({},FOLK[2],{x,y,s,blink:bk,brow:.4,worry:.8,smile:-.3,look:[.8,.1]}));knot(260,420,t);react(t,35.45,36.55,170,340,'sweat')}
 else{const shut=t>36.74,lit=cl((t-37.14)/.3);person(t,Object.assign({},FOLK[2],{x:180,y:405,s:1,blink:shut?1:bk,brow:lerp(.5,.9,lit),worry:(1-lit)*.5,smile:lerp(0,.7,lit)}));
  if(lit>0){frameBox(180,282,110,66,E.spring(lit),0,()=>lightBeam(-60,60,0,t,{amp:9}));sparkles(t,90,230,180,110,14)}}}

/* ---------- Iris's desk prop: a tiny chalk slate ---------- */
function deskProp(t,sc){const x=255,y=395;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+42,24,4,0,0,TAU);ctx.fill();ctx.translate(x,y+18);ctx.rotate(-.08);
 ctx.fillStyle='#8a6a3a';ctx.fillRect(-26,-20,52,40);ctx.fillStyle='#22362a';ctx.fillRect(-22,-16,44,32);ctx.strokeStyle='rgba(240,240,230,.85)';ctx.lineWidth=1.6;ctx.beginPath();for(let x=-18;x<=18;x+=2){const yy=Math.sin(x*.5+t*4)*4;x===-18?ctx.moveTo(x,yy):ctx.lineTo(x,yy)}ctx.stroke();ctx.restore()}
