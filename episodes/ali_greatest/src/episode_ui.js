// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.12));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.48,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.5,'MUHAMMAD ALI SAID:','I AM',{tb:-.3,size:48});
 kicker(t,1.5,2.31,'MUHAMMAD ALI SAID: I AM','THE GREATEST',{tb:1.58,size:48});
 kicker(t,2.31,3.39,'BUT INSIDE, HE WAS','SCARED TO DEATH',{tb:2.36,size:44,col:'#9fd8ff'});
 kicker(t,3.39,4.53,'THE PLACE','MIAMI BEACH',{tb:3.70,size:44});
 counter(t,{t0:4.53,t1:6.08,from:1960,to:1964,label:'THE YEAR',fmt:v=>String(Math.round(v)),y:118,r:46,col:KC.gold,dur:.35});
 kicker(t,6.08,6.91,'HE IS ONLY','22',{tb:6.33,size:52});
 kicker(t,6.91,8.39,'HE IS FACING','SONNY LISTON',{tb:7.33,size:44,col:'#ff8a80'});
 kicker(t,8.39,9.78,'THE EXPERTS','SPORTSWRITERS',{tb:9.11,size:42});
 kicker(t,9.78,10.78,'THEY PICK','LISTON',{tb:10.11,size:48,col:'#ff8a80'});
 counter(t,{t0:9.78,t1:10.78,from:0,to:43,label:'OF 46 WRITERS',fmt:v=>String(Math.round(v)),y:335,r:88,col:KC.gold,dur:.25});
 kicker(t,10.78,12.99,'MOST PEOPLE THINK ALI WAS','FEARLESS',{tb:12.18,size:44});
 kicker(t,12.99,14.61,'YEARS LATER, HE TOLD','OPRAH',{tb:14.29,size:48});
 kicker(t,14.61,15.65,'THE TRUTH? HE WAS','SCARED',{tb:15.01,size:48,col:'#9fd8ff'});
 kicker(t,15.65,16.64,'HE HAD','TALKED SO MUCH',{tb:15.87,size:42});
 kicker(t,16.64,17.69,'NOW HE','HAD TO WIN',{tb:16.81,size:46});
 kicker(t,17.69,18.98,'HE BORROWED','THE ACT',{tb:18.52,size:46});
 kicker(t,18.98,20.47,'FROM A WRESTLER NAMED','GORGEOUS GEORGE',{tb:19.41,size:40,col:'#ffb3c4'});
 kicker(t,20.47,22.20,"HERE'S WHERE IT GETS",'INTERESTING',{tb:21.41});
 brainIcon(t,{t0:22.20,t1:23.51,y:345,s:1.75,glow:[[22.45,'front',KC.gold]]});
 kicker(t,22.20,24.32,'PSYCHOLOGISTS CALL IT','SELF-TALK',{tb:23.51,size:48});
 kicker(t,24.32,26.19,'ONE BIG REVIEW OF','32 STUDIES',{tb:24.46,size:46});
 counter(t,{t0:24.32,t1:26.19,from:0,to:32,label:'STUDIES',fmt:v=>String(Math.round(v)),y:300,r:72,col:KC.gold,dur:.8});
 kicker(t,26.19,27.58,'IT CAN HELP','ATHLETES',{tb:26.84,size:48});
 kicker(t,27.58,29.79,'STRONG WORDS CAN BUILD','CONFIDENCE',{tb:28.92,size:46});
 meter(t,{t0:28.57,t1:29.79,x:180,y:370,r:96,label:'CONFIDENCE',keys:[[28.57,.15],[28.92,.8]]});
 kicker(t,29.79,30.64,'THAT NIGHT,','ALI FIGHTS',{tb:30.13,size:44});
 kicker(t,30.64,31.84,'ON HIS STOOL, LISTON','QUITS',{tb:30.67,size:48,col:'#ff8a80'});
 kicker(t,31.84,33.20,'AND ALI IS','CHAMPION',{tb:32.34,size:48});
 kicker(t,33.20,34.78,"BUT WORDS AREN'T",'MAGIC',{tb:34.15,size:48});
 kicker(t,34.78,36.78,'HE HAD BOXED SINCE HE WAS','TWELVE',{tb:36.15,size:48});
 kicker(t,36.78,38.31,'NEXT TIME YOU ARE','SCARED',{tb:37.76,size:48,col:'#9fd8ff'});
 kicker(t,38.31,39.34,'OUT LOUD, SAY','SOMETHING STRONG',{tb:38.36,size:40});
 kicker(t,39.34,DUR+.1,'JUST LIKE','MUHAMMAD ALI',{tb:39.34,size:44});
 nameCard(t,{t0:3.58,t1:4.48,x:62,y:150,person:Object.assign({},AL,{smile:.6}),name:'MUHAMMAD ALI',sub:'Then Cassius Clay'});

 // captions (middle band)
 {const cy=sc.set==='desk'?200:464;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.55,180,368,-5],[1.38,180,358,0]],great:[[.92,180,353],[1.0,180,353]],scared:[[1.8,180,374,2],[2.05,180,372,0]],
 palm:[[.95,180,345],[1.06,180,350]],year:[[1.0,180,350],[1.12,180,356]],young:[[1.0,180,353],[1.07,180,353]],face:[[1.12,180,352,-2],[1.22,180,354,0]],
 press:[[1.15,180,352],[1.24,180,352]],pick:[[1.0,180,340],[1.06,180,340]],most:[[.95,180,348],[1.02,180,350]],brag:[[.98,180,345],[1.08,180,345]],oprah:[[1.1,180,345],[1.18,180,346]],heart:[[1.0,180,345],[1.12,180,345]],
 talk:[[.97,180,350],[1.03,180,350]],belt:[[1.1,180,345,-2],[1.22,180,350,1]],watch:[[1.45,185,372],[1.6,188,372]],george:[[.94,180,353],[1.03,180,353]],interesting:[[1.3,135,280],[1.58,128,285]],
 psy:[[1.0,180,330],[1.08,180,330]],selftalk:[[1.3,190,366],[1.4,192,366]],studies:[[1.0,180,348],[1.06,180,348]],athlete:[[.95,180,350],[1.02,186,350]],strong:[[1.15,190,352],[1.24,190,352]],conf:[[1.0,180,340],[1.07,180,340]],
 punch:[[1.1,180,352,3],[1.2,180,352,-1]],stool:[[1.06,180,348],[1.14,180,350]],champ:[[1.2,180,350,-3],[1.34,180,346,0]],magic:[[1.53,125,275],[1.68,122,280]],bag:[[.98,185,352],[1.06,188,352]],twelve:[[1.35,180,362],[1.46,180,362]],
 you:[[.96,180,350],[1.02,180,350]],you2:[[1.8,180,374],[1.95,180,372]],end:[[1.1,185,345],[1.18,185,345]],loop:[[1.4,180,360,0],[1.55,180,368,-3]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.38+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='ring')ringFrame(t,sc);else if(sc.set==='hall')hallFrame(t,sc);else if(sc.set==='miami')miamiFrame(t,sc);else if(sc.set==='gym')gymFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
