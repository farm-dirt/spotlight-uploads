// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.5,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={pool:()=>{ctx.fillStyle='#3fb0e0';ctx.beginPath();ctx.roundRect(-14,-9,28,20,4);ctx.fill();ctx.strokeStyle='#e8c23a';ctx.lineWidth=2;ctx.setLineDash([2,2]);ctx.beginPath();ctx.moveTo(-14,-2);ctx.lineTo(14,-2);ctx.moveTo(-14,5);ctx.lineTo(14,5);ctx.stroke();ctx.setLineDash([])},
 clock:()=>icon('clock',0,0,1.1,KC.gold),
 coach:()=>{ctx.fillStyle=KC.cream;ctx.beginPath();ctx.arc(0,3,11,0,TAU);ctx.fill();ctx.fillRect(-3,-12,6,5);ctx.strokeStyle=KC.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,3);ctx.lineTo(0,-4);ctx.moveTo(0,3);ctx.lineTo(5,6);ctx.stroke()}};
// tiny race inside a thought bubble: lane, swimmer dot moving u 0..1
function miniRace(k,u,o={}){ctx.save();ctx.scale(k,k);ctx.fillStyle='#3fb0e0';ctx.beginPath();ctx.roundRect(-44,-20,88,40,6);ctx.fill();
 for(let i=-1;i<=1;i+=2){ctx.strokeStyle='#e8c23a';ctx.setLineDash([3,3]);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-44,i*9);ctx.lineTo(44,i*9);ctx.stroke()}ctx.setLineDash([]);
 const x=lerp(-36,36,cl(u));ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-36,0);ctx.lineTo(x-6,0);ctx.stroke();ctx.fillStyle='#15161c';ctx.beginPath();ctx.arc(x,0,5,0,TAU);ctx.fill();
 if(o.label)ktext(o.label,0,-26,10,{col:KC.ink,stroke:0});ctx.restore()}
function badGoggles(k,ok){ctx.save();ctx.scale(k,k);for(const sd of [-1,1]){ctx.fillStyle='rgba(90,180,235,.9)';ctx.beginPath();ctx.ellipse(sd*13,0,11,8,0,0,TAU);ctx.fill();ctx.strokeStyle='#15161c';ctx.lineWidth=2.6;ctx.stroke()}
 ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(3,0);ctx.stroke();ctx.fillStyle='#5ab8ea';ctx.beginPath();ctx.moveTo(26,-22);ctx.quadraticCurveTo(33,-10,26,-6);ctx.quadraticCurveTo(19,-10,26,-22);ctx.fill();
 if(ok){ctx.fillStyle=KC.green;ctx.beginPath();ctx.arc(-28,-16,9,0,TAU);ctx.fill();icon('check',-28,-16,.6,KC.ink)}else ktext('!',-28,-8,22,{col:KC.red,stroke:0});ctx.restore()}
function miniStage(k,ok){ctx.save();ctx.scale(k,k);ctx.fillStyle='#4a2a5a';ctx.beginPath();ctx.roundRect(-44,-22,88,44,6);ctx.fill();ctx.fillStyle='#ffe2b0';ctx.globalAlpha=.4;ctx.beginPath();ctx.moveTo(-6,-22);ctx.lineTo(6,-22);ctx.lineTo(16,14);ctx.lineTo(-16,14);ctx.fill();ctx.globalAlpha=1;
 ctx.fillStyle='#3e9c9a';ctx.beginPath();ctx.arc(0,-2,6,0,TAU);ctx.fill();ctx.fillRect(-5,4,10,10);ctx.fillStyle='#120c18';ctx.fillRect(-44,14,88,8);
 if(ok){ctx.fillStyle=KC.green;ctx.beginPath();ctx.arc(30,-12,9,0,TAU);ctx.fill();icon('check',30,-12,.6,KC.ink)}ctx.restore()}
function strokeNums(t){if(t<24.55||t>=25.88)return;[24.62,25.17,25.72].forEach((st,i)=>{if(t<st)return;const k=E.spring(cl((t-st)/.3)),x=140+i*40,y=160;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='rgba(12,17,34,.92)';ctx.beginPath();ctx.arc(0,0,16,0,TAU);ctx.fill();ctx.strokeStyle=KC.gold;ctx.lineWidth=2;ctx.stroke();ktext(String(i+1),0,7,20,{col:KC.gold,stroke:0});ctx.restore()})}
function scoreboard(t){if(t<26.79||t>=27.97)return;const k=E.spring(cl((t-26.85)/.4)),a=cl((27.97-t)/.2);ctx.save();ctx.globalAlpha=a;ctx.translate(172,190);ctx.scale(k*.85,k*.85);
 ctx.fillStyle='#0a0e1a';ctx.beginPath();ctx.roundRect(-150,-40,300,80,10);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;ctx.stroke();
 ctx.font='22px P';ctx.textAlign='left';ctx.fillStyle=KC.gold;ctx.fillText('1',-134,8);ctx.fillStyle=KC.cream;ctx.fillText('PHELPS',-108,8);ctx.fillStyle='#7ae0ff';ctx.fillText('1:52.03',10,8);
 if(t>27.2){const w=E.spring(cl((t-27.2)/.3));ctx.save();ctx.translate(122,0);ctx.scale(w,w);ctx.fillStyle=KC.red;ctx.beginPath();ctx.roundRect(-20,-14,40,28,6);ctx.fill();ktext('WR',0,7,16,{col:KC.cream,stroke:0});ctx.restore()}
 ctx.restore()}
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.61,'HIS GOGGLES ARE FILLING UP','MICHAEL PHELPS',{tb:-.3,size:30});
 kicker(t,1.61,3.07,'OLYMPIC FINAL · 200 M FLY','BLIND',{tb:2.54,size:40});
 kicker(t,3.07,4.09,'THE','SECRET?',{tb:3.34});
 kicker(t,4.09,5.92,'HE HAD ALREADY SWUM IT','IN HIS HEAD',{tb:5.09});
 if(v==='head'){const [hx,hy]=w2s(205,330);thought(t,{t0:4.3,t1:5.92,fx:hx,fy:hy,x:245,y:180,w:120,h:84,draw:k=>miniRace(k,(t-4.6)/1.2)})}
 kicker(t,5.92,7.88,'MOST PEOPLE THINK','PRACTICE',{tb:7.01});
 iconCards(t,9.68,[[8.04,'A |POOL|',ICO.pool],[8.5,'A |CLOCK|',ICO.clock],[8.98,'A |COACH|',ICO.coach]],{y:60});
 kicker(t,9.68,11.6,'BUT HIS COACH GAVE HIM','HOMEWORK',{tb:10.87});if(v==='homework'&&t>10.05&&t<10.9){const [hx,hy]=w2s(80,425),k=E.spring(cl((t-10.05)/.3));ctx.save();ctx.translate(hx,hy);ctx.scale(k,k);ctx.fillStyle=KC.orange;ctx.beginPath();ctx.roundRect(-30,-11,60,22,8);ctx.fill();ktext('COACH',0,6,13,{col:KC.ink,stroke:0});ctx.restore()}
 kicker(t,11.6,12.89,'EVERY NIGHT AND','MORNING',{tb:12.47});
 kicker(t,12.89,14.41,'PICTURE THE PERFECT','RACE',{tb:13.95});stamp(t,14.41,15.35,'SLOW |MOTION|',{y:92,size:30,plate:'#1d2a4c'});
 if(v==='picture'){const [hx,hy]=w2s(195,330);thought(t,{t0:13.0,t1:15.35,fx:hx,fy:hy,x:242,y:190,w:130,h:92,draw:k=>miniRace(k*1.1,(t-13.3)/4.5)})}
 kicker(t,15.35,17.53,'HE PICTURED WHAT COULD GO','WRONG',{tb:16.75});
 if(v==='wrong'){const [hx,hy]=w2s(195,330);thought(t,{t0:15.5,t1:17.53,fx:hx,fy:hy,x:245,y:185,w:120,h:84,draw:k=>badGoggles(k,false)})}
 kicker(t,17.53,19.33,'BEIJING','2008',{tb:18.43,size:40});
 nameCard(t,{t0:17.6,t1:19.3,x:62,y:200,person:Object.assign({},PH,{smile:.4}),name:'MICHAEL PHELPS',sub:'Age 23 · 200 m butterfly'});
 kicker(t,19.33,21.11,'HIS GOGGLES FILL WITH','WATER',{tb:20.49});
 kicker(t,21.11,23.2,'BY THE LAST LAP',"CAN'T SEE",{tb:22.3});
 kicker(t,23.2,24.44,"HE DOESN'T",'PANIC',{tb:23.79});
 kicker(t,24.44,25.88,'HE COUNTS HIS','STROKES',{tb:25.18});strokeNums(t);
 kicker(t,25.88,26.79,'','GOLD',{tb:25.88,size:46});
 kicker(t,26.79,27.97,'A NEW','WORLD RECORD',{tb:27.2});scoreboard(t);
 kicker(t,27.97,28.96,'TURNS OUT,','PRACTICE',{tb:28.51});
 kicker(t,28.96,30.3,'IN YOUR HEAD','WORKS',{tb:29.68});if(v==='brain')brainIcon(t,{t0:28.6,t1:30.3,x:180,y:420,s:2.6,glow:[[29.1,'all',KC.gold]]});burst(t,29.7,180,420,{n:18,speed:120,seed:5});
 kicker(t,30.3,31.53,"BUT THERE'S A",'CATCH',{tb:30.95});
 kicker(t,31.53,32.78,"IT'S A SMALL",'BOOST',{tb:32.38});
 kicker(t,32.78,34.83,'NOT A SWAP FOR','REAL LAPS',{tb:33.85});
 kicker(t,34.83,36.53,'SO NEXT TIME SOMETHING','SCARES YOU',{tb:35.98});if(v==='you1'){const [hx,hy]=w2s(214,340);react(t,35.9,36.5,hx,hy,'sweat')}
 kicker(t,36.53,38.24,'PLAY IT IN YOUR','HEAD FIRST',{tb:37.38});
 if(v==='you2'){const [hx,hy]=w2s(200,340);thought(t,{t0:36.8,t1:38.24,fx:hx,fy:hy,x:245,y:185,w:120,h:84,draw:k=>miniStage(k,t>37.6)})}
 kicker(t,38.24,DUR+.1,'EVEN THE','BAD PARTS',{tb:38.79});
 if(v==='bad'){const [hx,hy]=w2s(200,330);thought(t,{t0:38.4,t1:DUR+.1,fx:hx,fy:hy,x:245,y:185,w:120,h:84,draw:k=>badGoggles(k,t>39.4)})}
 // captions (middle band)
 {const cy=v==='most2'?284:262;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.55,180,318],[1.4,180,305]],eyes:[[2.3,182,284],[2.5,182,288]],secret:[[1.55,125,275],[1.72,122,280]],head:[[1.3,180,300],[1.42,182,302]],
 most:[[1.25,180,385],[1.32,180,388]],most2:[[1.2,180,400],[1.26,180,402]],homework:[[1.0,170,330],[1.08,172,330]],night:[[1.15,190,300],[1.25,185,300]],
 picture:[[1.9,172,318],[2.1,172,318]],wrong:[[1.35,170,320],[1.45,170,325]],blocks:[[1.0,180,330],[1.06,180,340]],fill:[[2.6,182,288],[3.0,182,292]],
 pov:ST,calm:[[2.0,180,277],[2.1,180,280]],count:[[1.15,180,290],[1.2,180,290]],touch:[[1.45,180,340],[1.3,180,330]],board:ST,turns:[[1.25,135,280],[1.6,128,285]],
 brain:ST,catch:[[1.35,135,285],[1.45,130,290]],boost:[[1.3,180,380],[1.38,180,384]],laps:[[1.0,180,320],[1.05,190,320]],you1:[[1.0,180,330],[1.06,180,330]],
 you2:[[1.6,180,330],[1.75,180,330]],bad:[[1.1,180,330],[1.25,180,320]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.4+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='pool')poolFrame(t,sc);else if(sc.set==='deck')deckFrame(t,sc);else if(sc.set==='room')roomFrame(t,sc);else if(sc.set==='stage')stageFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
