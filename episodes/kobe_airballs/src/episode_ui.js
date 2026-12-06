// headline: small spaced line types on; the big word STAMPS in whole on the spoken word (reviewer fix: no letter-by-letter big word)
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.5,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={replay:()=>{ctx.strokeStyle=KC.gold;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,11,-.4,Math.PI*1.6);ctx.stroke();ctx.fillStyle=KC.gold;ctx.beginPath();ctx.moveTo(12,-12);ctx.lineTo(13,0);ctx.lineTo(2,-4);ctx.fill()},
 blush:()=>{ctx.fillStyle='#f0c7a8';ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill();ctx.fillStyle='rgba(242,110,110,.8)';ctx.beginPath();ctx.ellipse(-7,4,4,2.6,0,0,TAU);ctx.ellipse(7,4,4,2.6,0,0,TAU);ctx.fill();ctx.strokeStyle='#2a1a14';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-5,-2,2.5,.2,Math.PI-.2);ctx.moveTo(7.5,-2);ctx.arc(5,-2,2.5,.2,Math.PI-.2);ctx.stroke()},
 quit:()=>{icon('cross',0,0,1.2,KC.red)}};
// crowd chant bubbles
function chants(t,t0,t1){if(t<t0||t>t1)return;const r=rng(5);for(let i=0;i<6;i++){const st=t0+i*.13+r()*.08,d=t-st,x=60+r()*240,y=360+r()*150;if(d<0||d>1.1)continue;const k=E.spring(cl(d/.25))*(1-cl((d-.9)/.2));
 ctx.save();ctx.translate(x,y-d*18);ctx.rotate((r()-.5)*.35);ctx.scale(k,k);ctx.fillStyle='rgba(245,243,238,.96)';ctx.beginPath();ctx.roundRect(-42,-16,84,28,12);ctx.fill();ctx.beginPath();ctx.moveTo(-6,12);ctx.lineTo(0,22);ctx.lineTo(6,12);ctx.fill();ktext('AIRBALL!',0,5,15,{col:KC.red,stroke:0});ctx.restore()}}
function plane(t,t0,t1){if(t<t0||t>t1)return;const u=cl((t-t0)/(t1-t0)),x=lerp(-30,390,E.io(u)),y=150-Math.sin(u*Math.PI)*24;ctx.save();
 ctx.setLineDash([4,6]);ctx.strokeStyle='rgba(245,243,238,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-30,150);ctx.quadraticCurveTo(x/2,150-24,x-14,y);ctx.stroke();ctx.setLineDash([]);
 ctx.translate(x,y);ctx.rotate(-.12+u*.24);ctx.fillStyle=KC.cream;ctx.beginPath();ctx.ellipse(0,0,18,4.5,0,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(-2,0);ctx.lineTo(-10,-14);ctx.lineTo(-4,-14);ctx.lineTo(8,0);ctx.lineTo(-4,14);ctx.lineTo(-10,14);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-20,-8);ctx.lineTo(-16,-8);ctx.lineTo(-10,0);ctx.fill();ctx.restore()}
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t);
 // 1-2 hook
 kicker(t,-.3,1.4,'AGE 18 · 1997 PLAYOFFS','KOBE BRYANT',{tb:-.3});
 kicker(t,1.4,2.95,'4TH QUARTER + OVERTIME','FOUR AIRBALLS',{tb:1.43,size:30});
 if(t>=1.4&&t<2.95){[1.42,1.72,2.02,2.32].forEach((st,i)=>{const x=180+(i-1.5)*34,y=138,on=t>st+.4,k=on?E.spring(cl((t-st-.4)/.3)):0;
  ctx.fillStyle='rgba(10,14,30,.85)';ctx.beginPath();ctx.arc(x,y,13,0,TAU);ctx.fill();ctx.strokeStyle='rgba(245,243,238,.4)';ctx.lineWidth=1.5;ctx.stroke();
  if(k>0){ctx.save();ctx.translate(x,y);ctx.scale(k,k);const p=C;C=ctx;ball(0,0,10,0);C=p;ctx.strokeStyle=KC.red;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-8,-8);ctx.lineTo(8,8);ctx.moveTo(8,-8);ctx.lineTo(-8,8);ctx.stroke();ctx.restore()}})}
 // 3 age 18
 nameCard(t,{t0:3.0,t1:4.25,x:62,y:200,person:Object.assign({},KOBE,{smile:.2,worry:.4}),name:'KOBE BRYANT',sub:'Age 18 · rookie'});
 kicker(t,2.95,4.3,'HE WAS ONLY','18',{tb:3.56,size:40});
 // 4 mocked
 kicker(t,4.3,5.9,'THE WHOLE ARENA','MOCKED HIM',{tb:5.08});chants(t,4.6,5.9);react(t,4.6,5.85,212,330,'sweat');
 // 5-7
 kicker(t,5.9,6.88,'THE','SECRET?',{tb:6.17});
 kicker(t,6.88,8.04,"HE DIDN'T",'HIDE',{tb:7.45});
 kicker(t,8.04,9.59,'HE ASKED','ONE QUESTION',{tb:8.57,size:30});
 thought(t,{t0:8.75,t1:9.59,fx:250,fy:330,x:292,y:200,w:80,h:64,draw:(k)=>{ktext('?',0,14,40*E.spring(k),{col:KC.gold})}});
 // 8-9 most people (cards at the top, caption just under them)
 iconCards(t,12.47,[[10.28,'|REPLAY| IT',ICO.replay],[11.18,'FEEL |ASHAMED|',ICO.blush],[11.88,'|QUIT|',ICO.quit]],{y:60});
 // 10-11 gym
 kicker(t,12.47,13.73,'BUT KOBE FLEW','HOME',{tb:13.23});plane(t,12.9,13.7);
 kicker(t,13.73,15.0,'AND SHOT UNTIL','SUNRISE',{tb:14.31});
 // 12-14
 kicker(t,15.0,16.25,'THE STRANGE','PART?',{tb:15.24});
 kicker(t,16.25,17.9,'EVERY AIRBALL FELT','GOOD',{tb:17.03});
 callout(t,{t0:16.65,t1:17.9,x:212,y:150,r:24,label:'ON LINE',lx:86,ly:196});
 if(t>17.03&&t<17.9){const k=E.spring(cl((t-17.03)/.3));ctx.save();ctx.translate(246,122);ctx.scale(k,k);ctx.fillStyle=KC.green;ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill();icon('check',0,0,1,KC.ink);ctx.restore()}
 kicker(t,17.9,19.1,'IT WAS JUST','SHORT',{tb:18.53});
 // 15 body
 kicker(t,19.1,21.23,'TURNS OUT,','NOT READY',{tb:20.25});
 meter(t,{t0:19.2,t1:21.23,x:180,y:215,r:46,label:'BODY READY',keys:[[19.2,.8],[20.0,.72],[20.6,.18]]});
 react(t,20.5,21.2,214,330,'sweat');
 // 16-17 games
 counter(t,{t0:21.3,t1:23.33,from:0,to:35,x:100,y:175,r:52,size:36,dur:.8,label:'HIGH SCHOOL GAMES',col:KC.teal});
 kicker(t,23.33,25.3,'GAMES A YEAR IN THE','NBA',{tb:23.64});react(t,24.6,25.25,150,360,'sweat');
 // 18-19 weights, years
 kicker(t,25.3,26.3,'SO HE LIFTED','WEIGHTS',{tb:25.96});react(t,25.8,26.9,214,330,'sweat');
 stamp(t,26.32,27.15,'ALL |YEAR|',{y:110,size:30});
 counter(t,{t0:27.09,t1:28.0,from:1997,to:2000,fmt:v=>String(Math.round(v)),x:180,y:168,r:58,size:30,dur:.55,label:'THREE YEARS LATER',col:KC.gold});
 // 20 title
 kicker(t,28.0,29.65,'2000 · HIS FIRST','TITLE',{tb:29.03});burst(t,29.03,180,300,{n:44,speed:190,seed:9});burst(t,29.1,120,330,{n:20,speed:140,seed:2});
 // 21-22
 kicker(t,29.65,30.83,"BUT THERE'S A",'CATCH',{tb:30.27});
 kicker(t,30.83,32.69,"ASKING WHY DIDN'T STOP THE",'HURT',{tb:32.15});
 // 23-24 shame vs fuel, with punch-ins on each half
 {let z=1,ax=180;if(sc.v==='vsA'){z=1+.12*E.out(cl((t-32.69)/.3));ax=95}else if(sc.v==='vsB'){const o=E.io(cl((t-35.6)/.35));z=1.12*(1-o)+o;ax=265}
  ctx.save();ctx.translate(ax,265);ctx.scale(z,z);ctx.translate(-ax,-265);
  versus(t,{t0:32.7,t1:36.23,y:100,h:330,
   left:{title:'SHAME',col:'#4a1e2a',draw:(cx,cy)=>{ktext("WHAT'S WRONG",cx,cy-34,15,{col:KC.cream});ktext('WITH |ME|?',cx,cy-8,21,{hi:KC.red});icon('cross',cx,cy+50,2.4,KC.red)}},
   right:{title:'FUEL',col:'#1e4a3a',draw:(cx,cy)=>{if(t<35.05){ktext('...',cx,cy,26,{col:KC.cream});return}const k=E.spring(cl((t-35.05)/.35));ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);ktext('WHAT WENT',0,-34,15,{col:KC.cream});ktext('|WRONG|?',0,-8,21,{hi:KC.green});icon('fire',0,50,2.4,KC.orange);ctx.restore()}}});
  ctx.restore()}
 // 25-27
 kicker(t,36.23,37.67,'SO NEXT TIME YOU','FAIL',{tb:37.21});react(t,36.5,37.6,216,334,'sweat');
 kicker(t,37.67,38.89,"DON'T",'HIDE',{tb:38.05});
 kicker(t,38.89,DUR+.1,'ASK','WHY.',{tb:39.25});burst(t,39.8,270,205,{n:16,speed:90,seed:4});
 // captions (middle band); moved on full-screen graphic shots
 {const v=sc.v,cy=(v==='vsA'||v==='vsB'||v==='hoop'||v==='short')?470:(v==='most'||v==='most2')?284:262;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={shoot1:[[1.18,190,338],[1.28,192,332]],hoop:[[1.0,190,330],[1.1,200,322]],face:[[2.0,180,325],[2.2,180,328]],crowd:[[1.0,180,330],[1.1,180,322]],
 secret:[[1.55,125,275],[1.72,122,280]],nohide:[[1.3,180,330],[1.42,180,326]],why:[[2.1,180,322],[2.3,180,325]],most:[[1,180,320],[1.04,180,322]],most2:[[1.35,180,400],[1.4,190,402]],
 arrive:[[1.0,170,330],[1.06,175,330]],shoot:[[1.25,190,330],[1.15,195,325]],strange:[[1.25,135,280],[1.6,128,285]],replay:[[1.0,195,322],[1.03,195,322]],short:[[1.15,190,300],[1.25,190,300]],
 body:[[1.0,180,320],[1.2,180,300]],hs:[[1.05,190,330],[1.12,200,330]],nba:[[1.15,190,400],[1.0,190,340]],lift:[[1.15,180,330],[1.25,180,326]],years:[[1.6,180,300],[1.7,180,300]],
 title:[[1.0,190,330],[1.12,185,318]],catch:[[1.35,135,285],[1.45,130,290]],sting:[[2.1,180,325],[2.3,180,328]],vsA:ST,vsB:ST,you1:[[1.0,180,330],[1.06,180,330]],you2:[[1.6,180,330],[1.75,180,330]],end:[[1.1,195,330],[1.0,195,330]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.4+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='court')courtFrame(t,sc);else if(sc.set==='gym')gymFrame(t,sc);else if(sc.set==='weights')weightsFrame(t,sc);else if(sc.set==='stage')stageFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
