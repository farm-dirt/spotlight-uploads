// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.5,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.03,'','ED SHEERAN',{tb:-.3,size:40});
 kicker(t,1.03,2.06,'AS A KID, HE HAD A','STUTTER',{tb:1.03,size:40});
 kicker(t,2.06,3.07,'THE','FIX?',{tb:2.42,size:40});
 kicker(t,3.07,4.51,'AN EMINEM','ALBUM',{tb:3.79,size:40});
 kicker(t,4.51,5.85,'MOST PEOPLE THINK','',{});
 kicker(t,5.85,7.29,'YOU FIX IT BY','TALKING SLOWLY',{tb:6.24});
 kicker(t,7.29,9.0,'ED TRIED','SPEECH THERAPY',{tb:7.85});
 kicker(t,9.0,10.51,'HE SAYS IT',"DIDN'T HELP",{tb:9.63});
 kicker(t,10.51,12.1,'THEN, AT AGE','NINE',{tb:11.04,size:44});
 kicker(t,12.1,13.62,'HE GOT THE','MARSHALL MATHERS LP',{tb:12.15});
 kicker(t,13.62,15.17,'HE LEARNED','EVERY WORD',{tb:14.24});
 kicker(t,15.17,16.4,'HE RAPPED IT','BACK TO BACK',{tb:15.88});
 kicker(t,16.4,17.65,'','OVER AND OVER',{tb:16.59});
 kicker(t,17.65,19.44,"HERE'S WHERE IT GETS",'INTERESTING',{tb:18.62});
 kicker(t,19.44,21.92,'MANY PEOPLE WHO STUTTER','CAN SING SMOOTHLY',{tb:20.69});
 kicker(t,21.92,24.05,'SOME SCIENTISTS THINK','A STEADY BEAT',{tb:23.22});
 kicker(t,24.05,25.32,'HELPS TIME','EACH WORD',{tb:24.49});
 kicker(t,25.32,26.55,'EMINEM RAPS','FAST',{tb:26.03,size:44});
 kicker(t,26.55,28.05,'BUT ALWAYS','ON THE BEAT',{tb:27.19});
 kicker(t,28.05,30.06,"SO ED'S MOUTH LEARNED",'THAT TIMING',{tb:29.41});
 kicker(t,30.06,32.03,'HE SAYS RAPPING','CURED HIS STUTTER',{tb:30.86});
 kicker(t,32.03,33.27,"BUT THERE'S A",'CATCH',{tb:32.68,size:40});
 kicker(t,33.27,34.97,"IT WON'T WORK FOR",'EVERYONE',{tb:34.22});
 kicker(t,34.97,36.25,'SO WHEN WORDS','GET STUCK',{tb:35.76});
 kicker(t,36.25,37.15,'FIND THEIR','BEAT',{tb:36.92,size:44});
 kicker(t,37.15,DUR+.1,'','LIKE ED SHEERAN',{tb:37.48});
 iconCards(t,5.85,[[4.75,'TALK |SLOWLY|',()=>icon('clock',0,0,.8,KC.gold)],[5.0,'TAKE |BREATHS|',()=>icon('heart',0,0,.8,KC.gold)]],{y:92});
 nameCard(t,{t0:.1,t1:1.0,x:62,y:200,person:Object.assign({},ED,{smile:.6}),name:'ED SHEERAN',sub:'Singer-songwriter'});
 // captions (middle band)
 {const cy=262;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.35,180,350,-4],[1.22,180,345,0]],kid:[[1.6,190,330],[1.75,195,325]],fix:[[1.55,125,275],[1.72,122,280]],album:[[1.0,180,400],[1.15,180,410]],most:[[1.25,180,340],[1.32,180,340]],slow:[[1.4,180,450],[1.3,180,450]],
 therapy:[[1.0,175,400],[1.06,180,400]],nohelp:[[1.55,180,330],[1.7,185,335]],nine:[[1.1,190,360],[1.2,200,355]],cd:[[1.5,180,420],[1.7,180,440]],learn:[[1.2,190,370],[1.3,195,370]],rap1:[[1.6,180,325],[1.8,180,320]],
 rap2:[[.78,180,250],[.8,180,252]],interesting:[[1.25,135,280],[1.6,128,285]],talk:[[1.0,180,360],[1.08,185,360]],sing:[[1.7,160,330],[1.85,165,328]],brain:[[1.0,180,420],[1.12,180,420]],beat:[[1.3,180,460],[1.38,180,462]],
 fast:[[1.0,180,380],[1.05,180,380]],onbeat:[[1.9,180,405],[2.1,180,410]],timing:[[1.6,180,330],[1.75,180,335]],cured:[[1.0,180,272],[1.08,180,275]],catch:[[1.3,135,285],[1.4,130,290]],
 everyone:[[.95,180,330],[.98,180,332]],you:[[1.3,170,360],[1.4,175,360]],loop:[[1.55,180,340],[1.75,180,335]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.4+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='stage')stageFrame(t,sc);else if(sc.set==='bedroom')bedroomFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
