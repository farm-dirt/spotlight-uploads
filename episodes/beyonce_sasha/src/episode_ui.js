// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.5,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.26,'BEYONCE HAD A BRAVER TWIN','SASHA FIERCE',{tb:-.3});
 kicker(t,1.26,2.12,'','ON STAGE',{tb:1.76,size:44});
 kicker(t,2.12,3.52,'NAMED','SASHA FIERCE',{tb:2.47});
 kicker(t,3.52,5.63,'SASHA WAS BEYONCE,','JUST BOLDER',{tb:4.93});
 kicker(t,5.63,7.70,'OFF STAGE,','SHY',{tb:7.18,size:48,col:'#9fd8ff'});
 kicker(t,7.70,10.20,'MOST PEOPLE THINK STARS ARE','',{});
 kicker(t,10.20,12.06,'BUT BEYONCE','BUILT IT',{tb:10.82});
 kicker(t,12.06,14.34,'WHEN THE NERVES HIT,','SASHA TAKES OVER',{tb:13.14});
 kicker(t,14.34,15.38,'','HEELS ON',{tb:14.34,size:44});
 kicker(t,15.38,16.57,'','MUSIC STARTS',{tb:15.38,size:40});
 kicker(t,16.57,18.08,'HER','POSTURE CHANGES',{tb:16.84});
 kicker(t,18.08,19.35,'EVEN HER','VOICE',{tb:18.69,size:48});
 kicker(t,19.35,21.08,"HERE'S WHERE IT GETS",'INTERESTING',{tb:20.28});
 kicker(t,21.08,23.18,'SCIENTISTS CALL THIS','SELF-DISTANCING',{tb:22.17});
 kicker(t,23.18,24.73,'KIDS PRETENDING TO BE','BATMAN',{tb:24.36,size:44});
 kicker(t,24.73,26.00,'KEPT TRYING','LONGER',{tb:25.36,size:44});
 kicker(t,26.00,28.51,'TURNS OUT, A LITTLE DISTANCE','HELPS YOU COPE',{tb:27.43});
 kicker(t,28.51,29.82,"BUT IT ISN'T",'MAGIC',{tb:29.21,size:48});
 kicker(t,29.82,31.57,"IT'S MORE LIKE",'TRAINING WHEELS',{tb:30.53});
 kicker(t,31.57,33.26,'AROUND','2010',{tb:32.32,size:48});
 kicker(t,33.26,35.15,"SHE DIDN'T NEED",'SASHA ANYMORE',{tb:34.11});
 kicker(t,35.15,36.48,'SO NEXT TIME YOU','FREEZE',{tb:36.11,size:48,col:'#9fd8ff'});
 kicker(t,36.48,38.69,'ASK WHAT YOUR','BRAVER SELF',{tb:37.25});
 kicker(t,38.69,DUR+.1,'LIKE','BEYONCE',{tb:39.05,size:48});
 iconCards(t,10.20,[[9.20,'BORN |BOLD|',()=>icon('star',0,0,.8,KC.gold)],[9.46,'|FEARLESS|',()=>icon('bolt',0,0,.8,KC.gold)]],{y:92});
 nameCard(t,{t0:1.3,t1:2.1,x:62,y:200,person:Object.assign({},BEY,{smile:.7}),name:'BEYONCE',sub:'Singer, 2008'});
 meter(t,{t0:12.1,t1:13.14,label:'NERVES',x:290,y:330,keys:[[12.1,.2],[12.9,.95]]});
 brainIcon(t,{t0:21.15,t1:23.18,y:172,s:.6,glow:[[22.17,'front',KC.gold]]});

 // captions (middle band)
 {const cy=262;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.35,180,350,-4],[1.22,180,345,0]],twin:[[1.12,180,300],[1.18,180,300]],sasha:[[1.6,225,335],[1.75,228,330]],secret:[[1.55,125,275],[1.72,122,280]],
 same:[[1.0,180,330],[1.05,180,330]],shy:[[1.6,175,335],[1.75,170,340]],most:[[1.25,180,340],[1.32,180,340]],born:[[1.0,180,380],[1.08,180,370]],but:[[1.15,140,290],[1.25,138,290]],
 nerves:[[1.9,180,335],[2.1,180,335]],takeover:[[1.1,180,360],[1.25,180,350]],heels:[[1.25,180,430],[1.35,180,430]],music:[[.92,180,360],[.98,180,355]],posture:[[1.15,180,355],[1.3,180,345]],
 voice:[[2.0,180,330],[2.2,180,330]],interesting:[[1.3,135,280],[1.6,128,285]],distance:[[1.0,180,330],[1.06,180,330]],kid:[[.95,180,360],[1.05,180,355]],longer:[[1.0,180,330],[1.04,180,330]],
 shrink:[[1.0,180,380],[1.1,180,380]],magic:[[1.55,125,275],[1.7,122,280]],merge:[[1.05,180,360,-3],[1.2,180,350,0]],nomore:[[.95,180,360],[1.02,180,355]],wheels:[[1.15,180,345],[1.25,180,345]],
 freeze:[[1.3,180,370],[1.4,180,365]],shrink2:[[1.25,200,400],[1.35,210,400]],braver:[[1.1,180,370],[1.25,180,360]],end:[[1.5,180,340],[1.7,180,335]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.4+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='stage')stageFrame(t,sc);else if(sc.set==='back')backFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
