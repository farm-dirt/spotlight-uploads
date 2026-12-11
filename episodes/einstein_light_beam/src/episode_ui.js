// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.5,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.30,'','ALBERT EINSTEIN',{tb:-.3,size:40});
 kicker(t,1.30,2.10,'RACED A','BEAM OF LIGHT',{tb:1.32});
 kicker(t,2.10,3.15,'IN HIS','HEAD',{tb:2.56,size:44});
 kicker(t,3.15,4.21,'THE','SECRET?',{tb:3.43,size:40});
 kicker(t,4.21,5.66,'HE','PICTURED IT FIRST',{tb:4.35});
 kicker(t,5.66,7.30,'MOST PEOPLE THINK','BIG IDEAS',{tb:6.72});
 kicker(t,7.30,9.41,'COME FROM','',{});
 kicker(t,9.41,10.45,'BUT EINSTEIN','',{});
 kicker(t,10.45,11.52,'STARTED WITH A','PICTURE',{tb:10.83,size:44});
 kicker(t,11.52,12.80,'AT AGE','SIXTEEN',{tb:11.71,size:44});
 kicker(t,12.80,14.49,'HE IMAGINED RIDING','RIGHT BESIDE IT',{tb:13.6});
 kicker(t,14.49,15.68,'WHAT WOULD HE','SEE?',{tb:15.18,size:44});
 kicker(t,15.68,17.77,'A LIGHT WAVE,','FROZEN',{tb:16.5,size:44,col:'#9fd8ff'});
 kicker(t,17.77,19.56,"HERE'S WHERE IT GETS",'INTERESTING',{tb:18.74});
 kicker(t,19.56,22.02,'NOTHING IN PHYSICS ALLOWED','FROZEN LIGHT',{tb:21.02});
 kicker(t,22.02,23.99,'THIS IS CALLED A','THOUGHT EXPERIMENT',{tb:22.86});
 kicker(t,23.99,25.58,'FIRST,','PICTURE THE SCENE',{tb:24.31});
 kicker(t,25.58,27.21,'THEN,','ASK WHAT BREAKS',{tb:26.17});
 kicker(t,27.21,28.59,'IN','1905',{tb:27.41,size:48});
 kicker(t,28.59,30.48,'HE PUBLISHED','SPECIAL RELATIVITY',{tb:29.14});
 kicker(t,30.48,32.35,'BUT A DAYDREAM',"ISN'T PROOF",{tb:31.39});
 kicker(t,32.35,35.08,'IT TOOK ABOUT','TEN YEARS',{tb:33.08});
 kicker(t,35.08,36.55,"SO WHEN YOU'RE",'STUCK',{tb:35.77,size:44});
 kicker(t,36.55,37.87,"DON'T JUST",'STARE',{tb:36.55,size:44});
 kicker(t,37.87,DUR+.1,'LIKE ALBERT EINSTEIN','PICTURE IT',{tb:37.93});
 iconCards(t,9.41,[[7.95,'|LABS|',()=>icon('bulb',0,0,.8,KC.gold)],[8.50,'LONG |MATH|',()=>icon('brain',0,0,.8,KC.gold)]],{y:92});
 counter(t,{t0:11.58,t1:12.80,from:0,to:16,x:70,y:340,r:34,col:KC.gold});
 nameCard(t,{t0:.1,t1:1.2,x:62,y:200,person:Object.assign({},ICON,{smile:.6}),name:'ALBERT EINSTEIN',sub:'Physicist'});
 // captions (middle band)
 {const cy=262;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.35,180,350,-4],[1.22,180,345,0]],race:[[1.1,180,420],[1.25,180,420]],dream:[[.9,180,330],[.98,180,325]],secret:[[1.55,125,275],[1.72,122,280]],
 pictured:[[1.8,180,330],[2.0,180,325]],most:[[1.25,180,340],[1.32,180,340]],labs:[[1.0,180,400],[1.06,180,405]],but:[[1.15,140,290],[1.25,138,290]],frame:[[1.1,180,420],[1.25,180,420]],
 sixteen:[[1.25,190,330],[1.32,195,325]],chase:[[1.55,175,335],[1.55,185,333]],see:[[1.65,175,345],[1.8,178,340]],frozen:[[1.3,180,410],[1.6,180,405]],interesting:[[1.3,135,280],[1.6,128,285]],
 nobody:[[.95,180,370],[1.0,180,370]],called:[[1.55,180,335],[1.7,185,330]],step1:[[1.1,180,420],[1.2,180,420]],step2:[[1.6,180,420],[1.85,180,410]],clerk:[[1.0,180,330,-4],[1.12,180,340,0]],
 publish:[[1.5,190,350],[1.6,200,340]],proof:[[1.55,125,275],[1.7,122,280]],years:[[1.25,150,345],[1.35,155,350]],stuck:[[1.0,180,400],[1.06,185,400]],stare:[[1.35,180,370],[1.45,180,365]],loop:[[1.55,180,340],[1.75,180,335]],end:[[1.0,180,380],[1.1,180,370]],math:[[1.5,180,440],[1.62,190,438]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.4+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='space')spaceFrame(t,sc);else if(sc.set==='room')roomFrame(t,sc);else if(sc.set==='office')officeFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
