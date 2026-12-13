// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.48,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.46,'MICHAEL JORDAN READ A','LIST',{tb:-.3,size:48});
 kicker(t,1.46,3.40,'HIS NAME WAS','MISSING',{tb:2.71,size:48,col:'#9fd8ff'});
 counter(t,{t0:3.26,t1:4.67,from:1960,to:1978,label:'THE YEAR',fmt:v=>String(Math.round(v)),y:100,r:40,col:KC.gold,dur:.45});
 kicker(t,4.67,6.40,'IN','NORTH CAROLINA',{tb:4.67});
 kicker(t,6.40,8.34,'HIS TALL FRIEND MAKES','VARSITY',{tb:7.63,size:44});
 kicker(t,8.34,10.23,'MICHAEL LANDS ON','JUNIOR VARSITY',{tb:9.35});
 kicker(t,10.23,11.78,'AND GOES HOME','CRYING',{tb:11.10,size:48,col:'#9fd8ff'});
 kicker(t,11.78,14.07,'MOST PEOPLE WOULD','',{});
 iconCards(t,14.07,[[12.62,'|QUIT|',()=>icon('cross',0,0,.8,KC.gold)],[13.02,'BLAME THE |COACH|',()=>icon('cross',0,0,.8,KC.gold)]],{y:92});
 kicker(t,14.07,15.67,'BUT JORDAN','KEEPS THE HURT',{tb:14.61});
 kicker(t,15.67,17.90,'WHAT HE DOES NEXT IS','THE REAL LESSON',{tb:17.27});
 iconCards(t,17.90,[[16.4,'|NEXT|: THE LESSON',()=>icon('bulb',0,0,.8,KC.gold)]],{y:125});
 kicker(t,17.90,19.32,'WHEN A WORKOUT GETS','HARD',{tb:19.04,size:48});
 kicker(t,19.32,20.84,'HE PICTURES','THAT LIST',{tb:19.98});
 kicker(t,20.84,22.64,'THE MISSING NAME BECOMES','FUEL',{tb:22.10,size:48});
 thought(t,{t0:19.57,t1:22.64,fx:215,fy:250,x:292,y:150,w:100,h:70,draw:(k)=>{ctx.save();ctx.scale(k,k);if(t<22.10)paperList(0,0,46,58,{gap:4,q:1});else{const f=E.spring(cl((t-22.10)/.3));icon('fire',0,0,1.48*f+.01,'#f08a2a')}ctx.restore()}});
 kicker(t,22.64,24.66,'PSYCHOLOGISTS CALL THIS','REFRAMING',{tb:24.07});
 brainIcon(t,{t0:22.68,t1:24.66,y:252,s:.55,glow:[[24.07,'front',KC.gold]]});
 kicker(t,24.66,26.33,'SAME PAIN,','NEW MEANING',{tb:25.30});
 kicker(t,26.33,28.26,'A YEAR LATER, HE MAKES','VARSITY',{tb:27.56,size:44});
 kicker(t,28.26,30.25,'TURNS OUT, HE WAS','NEVER REALLY CUT',{tb:29.14});
 kicker(t,30.25,31.61,'COACHES WANTED HIM','PLAYING',{tb:31.21,size:44});
 kicker(t,31.61,32.52,'COACHES WANTED HIM','NOT SITTING',{tb:31.83,size:44});
 kicker(t,32.52,34.54,"STILL, HURT ALONE ISN'T",'MAGIC',{tb:33.89,size:48});
 kicker(t,34.54,36.22,'IT NEEDS','PRACTICE',{tb:35.01,size:48});
 kicker(t,36.22,38.13,'NEXT TIME, LEFT OFF A','LIST',{tb:37.87,size:48});
 kicker(t,38.13,DUR+.1,'PICTURE IT, THEN','GO TO WORK',{tb:38.98});
 nameCard(t,{t0:.25,t1:1.43,x:62,y:150,person:Object.assign({},MJ,{smile:.2}),name:'MICHAEL JORDAN',sub:'Age 15, 1978'});

 // captions (middle band)
 {const cy=200;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.38,220,330,-4],[1.53,210,334,0]],list:[[1.0,180,330],[1.08,180,335]],face:[[2.17,180,332],[2.37,180,330]],year:[[.95,180,350],[1.02,180,348]],map:[[1.0,180,360],[1.06,185,360]],
 friend:[[1.08,175,330],[1.15,170,330]],jv:[[1.0,180,330],[1.03,180,330]],cry:[[1.58,170,335],[1.73,170,338]],most:[[1.15,180,330],[1.22,180,330]],keep:[[1.48,180,345,-4],[1.63,180,340,0]],
 interesting:[[1.3,135,280],[1.58,128,285]],drill:[[1.1,180,345],[1.15,180,345]],pictures:[[1.58,180,335],[1.73,180,333]],fuel:[[1.15,180,345],[1.25,180,345]],reframe:[[1.0,180,350],[1.08,180,350]],
 meaning:[[1.0,180,330],[1.03,180,330]],varsity:[[.95,180,345,-3],[1.05,180,342,0]],turns:[[1.15,140,290],[1.25,138,290]],playing:[[1.1,190,345],[1.2,195,345]],magic:[[1.53,125,275],[1.68,122,280]],
 practice:[[1.08,160,345],[1.14,158,345]],you:[[1.25,170,340],[1.35,170,338]],end:[[1.48,180,340],[1.68,180,335]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.38+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='hall')hallFrame(t,sc);else if(sc.set==='gym')gymFrame(t,sc);else if(sc.set==='room')roomFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
