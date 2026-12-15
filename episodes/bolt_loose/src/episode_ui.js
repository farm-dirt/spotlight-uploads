// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.12));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.48,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.47,'USAIN BOLT','DANCED',{tb:-.3,size:48});
 kicker(t,1.47,3.29,'RIGHT BEFORE HIS OLYMPIC','FINAL',{tb:2.62,size:48});
 counter(t,{t0:3.4,t1:5.24,from:1996,to:2008,label:'BEIJING',fmt:v=>String(Math.round(v)),y:100,r:40,col:KC.gold,dur:1.1});
 kicker(t,5.24,7.04,'HE PULLS','FUNNY FACES',{tb:5.71,size:44});
 kicker(t,7.04,9.30,'MOST PEOPLE THINK HE WAS','SHOWING OFF',{tb:8.46,size:44});
 kicker(t,9.30,12.38,'THINKING ABOUT IT MAKES HIM','NERVOUS',{tb:11.70,size:48,col:'#9fd8ff'});
 kicker(t,12.38,14.04,'BEFORE A BIG FINAL','AT FIFTEEN',{tb:12.57,size:44});
 kicker(t,14.04,15.22,'HIS HANDS','SHOOK',{tb:14.60,size:48,col:'#ff8a80'});
 kicker(t,15.22,17.42,'HIS SHOES WERE ON THE','WRONG FEET',{tb:16.61,size:44});
 kicker(t,17.42,19.21,"HERE'S WHERE IT GETS",'INTERESTING',{tb:18.39});
 kicker(t,19.21,22.21,'PSYCHOLOGISTS CALL IT','PARALYSIS BY ANALYSIS',{tb:20.56});
 brainIcon(t,{t0:19.21,t1:20.56,y:345,s:1.75,glow:[[19.5,'front',KC.gold]]});
 kicker(t,22.21,25.18,'OVERTHINK A SKILL, AND IT CAN','FALL APART',{tb:24.29,size:44,col:'#ff8a80'});
 kicker(t,25.18,27.02,'WHAT CAN HELP?','A SMALL DISTRACTION',{tb:25.63});
 kicker(t,27.02,29.32,'BOLT DANCES, THEN','RUNS',{tb:28.20,size:48});
 kicker(t,29.32,30.81,'HIS TIME, IN SECONDS','',{});
 counter(t,{t0:29.32,t1:30.81,from:0,to:9.69,label:'SECONDS',fmt:v=>v.toFixed(2),y:345,r:92,col:KC.gold,dur:.45});
 kicker(t,30.81,32.07,'A NEW','WORLD RECORD',{tb:30.97,size:44});
 kicker(t,32.07,33.80,"BUT DANCING ISN'T",'MAGIC',{tb:33.13,size:48});
 kicker(t,33.80,35.86,'MONTHS BEFORE CAME THE','HARD WORK',{tb:34.02,size:44});
 kicker(t,35.86,37.84,'NEXT TIME YOU ARE READY BUT','NERVOUS',{tb:37.43,size:48,col:'#9fd8ff'});
 kicker(t,37.84,DUR+.1,'BEFORE YOU START,','DANCE A LITTLE',{tb:37.84,size:40});
 nameCard(t,{t0:.25,t1:1.45,x:62,y:150,person:Object.assign({},UB,{smile:.6}),name:'USAIN BOLT',sub:'Beijing, 2008'});

 if(v==='cam'){ctx.save();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=3;for(const [x,y,a,b] of [[40,165,1,1],[320,165,-1,1],[40,425,1,-1],[320,425,-1,-1]]){ctx.beginPath();ctx.moveTo(x+a*26,y);ctx.lineTo(x,y);ctx.lineTo(x,y+b*26);ctx.stroke()}if(Math.sin(t*14)>-.3){ctx.fillStyle='#ff4a40';ctx.beginPath();ctx.arc(58,184,6,0,TAU);ctx.fill()}ctx.restore()}
 // captions (middle band)
 {const cy=['face','show','nerv','you2','dance2','lane','run','train','end','shoes','skill','fall','months'].includes(v)?462:['hook','loop','cam','down','para','hum','think','record'].includes(v)?444:200;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.6,180,372,-5],[1.4,180,360,0]],lane:[[.93,180,353],[1.0,180,353]],blocks:[[1.0,180,350],[1.2,180,370]],year:[[.8,180,330],[.92,185,335]],
 face:[[1.9,180,372],[2.1,180,370]],cam:[[1.35,180,346],[1.45,180,344]],most:[[1.1,180,335],[1.18,180,333]],show:[[1.0,180,340],[1.1,180,340]],think:[[1.15,195,345],[1.25,198,343]],nerv:[[1.8,180,374,2],[2.0,180,372,0]],
 teen:[[.82,180,335],[.95,180,345]],hands:[[1.0,180,345],[1.12,180,350]],down:[[1.6,180,346],[1.75,180,346]],shoes:[[.98,180,350],[1.08,180,355]],interesting:[[1.3,135,280],[1.58,128,285]],
 psy:[[1.0,180,330],[1.08,180,330]],para:[[1.25,180,342],[1.38,180,340]],skill:[[1.0,180,348],[1.05,180,348]],fall:[[1.12,180,375,-2],[1.04,180,365,2]],hum:[[1.2,180,344],[1.32,180,342]],dance2:[[1.45,180,374,4],[1.6,180,374,1]],
 run:[[.95,180,350],[1.02,188,350]],time:[[1.0,180,340],[1.06,180,340]],record:[[1.2,180,350,-3],[1.35,180,345,0]],magic:[[1.53,125,275],[1.68,122,280]],months:[[1.0,180,345],[1.08,180,345]],train:[[.92,180,350],[.99,185,350]],
 you:[[1.08,180,335],[1.16,180,335]],you2:[[1.8,180,374],[1.95,180,372]],end:[[.98,180,353],[1.04,180,353]],loop:[[1.4,180,360,0],[1.55,180,368,-3]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.38+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='track')trackFrame(t,sc);else if(sc.set==='kingston')kingstonFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
