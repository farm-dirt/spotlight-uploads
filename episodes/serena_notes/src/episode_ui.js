// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.48,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.40,'SERENA WILLIAMS READ HER OWN','NOTES',{tb:-.3,size:48});
 kicker(t,1.40,3.50,'IN THE MIDDLE OF','MATCHES',{tb:2.28,size:44});
 counter(t,{t0:3.55,t1:5.55,from:1990,to:2002,label:'WIMBLEDON',fmt:v=>String(Math.round(v)),y:100,r:40,col:KC.gold,dur:1.3});
 kicker(t,5.55,8.35,'BETWEEN GAMES, A','SMALL PAPER',{tb:7.35});
 kicker(t,8.35,11.25,'MOST PEOPLE THINK CHAMPIONS JUST','',{});
 iconCards(t,11.25,[[10.1,'TRUST THEIR |TALENT|',()=>icon('star',0,0,.8,KC.gold)]],{y:100});
 kicker(t,11.25,13.40,'BUT SERENA GIVES HER MIND','A SCRIPT',{tb:12.80,size:44});
 kicker(t,13.40,15.85,'REMINDERS LIKE: LOOK AT THE','BALL',{tb:15.33,size:48});
 kicker(t,15.85,17.95,'THEY HELP HER STAY','FOCUSED',{tb:17.35,size:48});
 kicker(t,17.95,19.75,"HERE'S WHERE IT GETS",'INTERESTING',{tb:19.0});
 kicker(t,19.75,21.90,'PSYCHOLOGISTS CALL THIS','SELF-TALK',{tb:21.2,size:44});
 brainIcon(t,{t0:19.8,t1:21.90,y:330,s:1.3,glow:[[21.2,'front',KC.gold]]});
 kicker(t,21.90,24.45,'UNDER PRESSURE, THE INNER VOICE','GETS LOUD',{tb:24.0,size:48,col:'#ff8a80'});
 kicker(t,24.45,26.65,'A WRITTEN LINE GIVES IT','BETTER WORDS',{tb:25.82});
 kicker(t,26.65,28.75,'THAT SUMMER, SERENA','WINS WIMBLEDON',{tb:28.22});
 kicker(t,28.75,30.45,'BEATING HER SISTER','VENUS',{tb:29.95,size:48});
 kicker(t,30.45,32.15,"BUT A NOTE ISN'T",'MAGIC',{tb:31.62,size:48});
 kicker(t,32.15,33.90,"IT CAN'T HIT",'THE BALL',{tb:33.07,size:44});
 kicker(t,33.90,35.95,'IT POINTS HER MIND AT','THE NEXT POINT',{tb:35.38});
 kicker(t,35.95,37.95,'NEXT TIME YOU ARE','NERVOUS',{tb:37.25,size:48,col:'#9fd8ff'});
 kicker(t,37.95,DUR+.1,'WRITE ONE LINE.','READ IT FIRST',{tb:38.79});
 nameCard(t,{t0:.25,t1:1.38,x:62,y:150,person:Object.assign({},SW,{smile:.3}),name:'SERENA WILLIAMS',sub:'Wimbledon, 2002'});

 // captions (middle band)
 {const cy=['focus','loud2'].includes(v)?465:['hook','loop','script','loud','cue','win'].includes(v)?440:200;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[2.3,205,505,-4],[1.5,195,344,0]],note:[[1.0,180,340],[1.08,180,345]],match:[[.95,190,353],[1.0,195,353]],year:[[.8,180,330],[.9,180,335]],chair:[[1.2,180,345],[1.3,180,345]],
 unfold:[[1.0,180,345],[1.12,180,345]],most:[[1.15,180,330],[1.22,180,330]],script:[[1.5,190,350],[1.65,190,352]],ball:[[1.0,180,340],[1.05,180,340]],cue:[[1.0,180,345],[1.1,180,345]],talent:[[1.0,180,340],[1.08,180,340]],loud2:[[2.1,180,346],[2.3,180,344]],loop:[[1.45,195,344],[1.6,195,346]],focus:[[2.17,180,346],[2.37,180,344]],
 interesting:[[1.3,135,280],[1.58,128,285]],selftalk:[[1.0,180,330],[1.05,180,330]],loud:[[1.48,180,340,-3],[1.63,180,338,0]],better:[[1.0,180,330],[1.03,180,330]],win:[[1.12,180,350,-3],[1.22,180,345,0]],
 venus:[[1.0,180,330],[1.03,180,330]],magic:[[1.53,125,275],[1.68,122,280]],hit:[[1.25,170,400],[1.35,175,400]],next:[[.95,200,353],[1.02,205,353]],you:[[1.25,180,340],[1.35,180,338]],end:[[1.2,180,345],[1.3,180,342]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.38+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='court')courtFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
