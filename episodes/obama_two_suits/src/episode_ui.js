// headline: small spaced line types on; the big word STAMPS in whole on the spoken word
function kicker(t,t0,t1,small,big,o={}){if(t<t0-.01||t>t1)return;const y=o.y??62,a=cl((t1-t)/.2),tb=o.tb??t0+.3;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
 if(small){const n=Math.ceil(small.length*cl((t-t0)/.3));ctx.font='13px P';ctx.letterSpacing='3px';ctx.fillStyle='rgba(245,243,238,.92)';ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=6;ctx.fillText(small.slice(0,n),180,y);ctx.shadowColor='transparent'}
 if(big&&t>=tb){ctx.letterSpacing='0px';let sz=o.size||32;ctx.font=sz+'px P';const fw=ctx.measureText(big).width;if(fw>320){sz*=320/fw;ctx.font=sz+'px P'}
  const d=t-tb,k=d<.12?lerp(1.5,.96,E.out(d/.12)):1-.04*Math.exp(-(d-.12)*10)*Math.cos((d-.12)*26);ctx.globalAlpha=a*cl(d/.05);ctx.translate(180,y+(small?8:0)+sz*.95);ctx.scale(k,k);
  ctx.lineJoin='round';ctx.lineWidth=sz*.18;ctx.strokeStyle='#120a06';ctx.strokeText(big,0,0);ctx.fillStyle=o.col||'#F2A33A';ctx.fillText(big,0,0)}
 ctx.restore()}
const ICO={tie:()=>{ctx.fillStyle='#e8503a';ctx.beginPath();ctx.moveTo(-4,-12);ctx.lineTo(4,-12);ctx.lineTo(7,8);ctx.lineTo(0,14);ctx.lineTo(-7,8);ctx.closePath();ctx.fill();ctx.fillStyle='#ffd23a';for(let i=0;i<3;i++)ctx.fillRect(-5,-6+i*6,10,2)},
 suit:()=>hangSuit(0,-10,.3,'#8a4ab0','#ffd23a'),
 closet:()=>{ctx.fillStyle='#8a6a4a';ctx.fillRect(-14,-14,28,28);ctx.strokeStyle=KC.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(0,14);ctx.stroke();ctx.fillStyle=KC.gold;ctx.fillRect(-4,-2,2,5);ctx.fillRect(2,-2,2,5)}};
function ui(t){ctx.setTransform(PX,0,0,PX,0,0);const sc=sceneAt(t),v=sc.v;
 kicker(t,-.3,1.78,'AS PRESIDENT','BARACK OBAMA',{tb:-.3,size:30});
 kicker(t,1.78,3.37,'WORE SUITS IN JUST','TWO COLORS',{tb:1.82,size:38});
 kicker(t,3.37,4.55,'','GRAY OR BLUE',{tb:3.4,size:40});
 kicker(t,4.55,5.53,'','EVERY DAY',{tb:4.58,size:40});
 kicker(t,5.53,6.54,'THE','REASON?',{tb:5.81});
 kicker(t,6.54,7.9,'MOST PEOPLE THINK','LEADERS NEED',{tb:7.49});
 iconCards(t,9.29,[[7.95,'BOLD |TIES|',ICO.tie],[8.2,'NEW |LOOKS|',ICO.suit],[8.45,'BIG |CLOSETS|',ICO.closet]],{y:60});
 kicker(t,9.29,11.42,'HE TOLD WRITER','MICHAEL LEWIS',{tb:10.61});
 nameCard(t,{t0:9.4,t1:11.3,x:62,y:200,person:Object.assign({},OB,{smile:.6}),name:'BARACK OBAMA',sub:'Vanity Fair, 2012'});
 kicker(t,11.42,13.1,'HE WAS','CUTTING CHOICES',{tb:11.89});
 kicker(t,13.1,14.49,"HE DIDN'T WANT TO DECIDE",'WHAT TO WEAR',{tb:14.24});if(v==='wear')react(t,13.4,14.49,180,420,'?');
 kicker(t,14.49,15.53,'OR WHAT TO','EAT',{tb:15.04,size:40});
 kicker(t,15.53,17.46,'HE HAD BIGGER','DECISIONS',{tb:16.27});
 kicker(t,17.46,19.2,"HERE'S WHERE IT GETS",'INTERESTING',{tb:18.4});
 kicker(t,19.2,21.39,'RESEARCHERS CALL IT','DECISION FATIGUE',{tb:20.27});if(v==='fatigue')brainIcon(t,{t0:19.25,t1:21.39,x:180,y:430,s:2.6,glow:[[19.5,'all',KC.gold],[20.7,'front',KC.red]]});
 kicker(t,21.39,23.53,'EACH SMALL CHOICE','MAY DRAIN FOCUS',{tb:22.59});
 kicker(t,23.53,25.62,'SO HE MADE EASY CHOICES','ONCE',{tb:25.02,size:40});
 kicker(t,25.62,27.49,'FIRST, THE SUIT IS','ALREADY PICKED',{tb:26.51});
 kicker(t,27.49,29.97,'THEN, HIS ENERGY GOES TO','HARD CALLS',{tb:29.0});
 kicker(t,29.97,31.16,"BUT THERE'S A",'CATCH',{tb:30.6});
 kicker(t,31.16,33.26,'LAB TESTS FOUND','A SMALL EFFECT',{tb:32.68});bars(t,{t0:31.35,t1:33.26,y:340,w:300,title:'THE EFFECT',items:[['HOPED',.9,KC.gold,'BIG'],['FOUND',.18,KC.cream,'SMALL']]});
 kicker(t,33.26,34.72,"SO IT'S NOT",'MAGIC',{tb:34.05,size:40});
 kicker(t,34.72,37.08,'STILL, FEWER CHOICES','LESS NOISE',{tb:36.16});
 kicker(t,37.08,38.53,'SO TONIGHT, PICK',"TOMORROW'S CLOTHES",{tb:38.0});
 kicker(t,38.53,DUR+.1,'','LIKE OBAMA',{tb:38.97,size:40});
 // captions (middle band)
 {const cy=262;let c=caps[0];for(const x of caps)if(t>=x[0])c=x;const pop=E.spring(cl((t-c[0])/.25));
  ctx.font='19px P';const parts=c[1].split('|');let tw=0;for(const s of parts)tw+=ctx.measureText(s).width;const bw=Math.max(200,tw+40);
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.beginPath();ctx.roundRect(180-bw/2,cy,bw,46,12);ctx.fill();
  ctx.save();ctx.translate(180,cy+30);ctx.scale(.9+.1*pop,.9+.1*pop);ctx.textAlign='left';let x=-tw/2;
  parts.forEach((s,i)=>{ctx.fillStyle=i%2?'#F2A33A':'#F5F3EE';ctx.fillText(s,x,0);x+=ctx.measureText(s).width});ctx.restore()}
}
/* camera per scene: [scale, focusX, focusY] at scene start and end */
const ST=[[1,180,320],[1,180,320]];
const CAMS={hook:[[1.45,180,330],[1.3,180,325]],rail:[[1.0,180,300],[1.1,180,300]],gb:ST,week:[[1.0,180,330],[1.06,180,330]],secret:[[1.55,125,275],[1.72,122,280]],nothing:[[1.3,160,330],[1.45,165,330]],
 most2:[[1.0,180,400],[1.08,180,400]],lewis:[[1.25,170,350],[1.35,180,355]],cut:[[1.5,180,480],[1.6,200,480]],wear:[[1.0,180,320],[1.12,180,320]],eat:[[1.2,180,420],[1.35,180,420]],
 bigger:[[1.0,180,330],[1.05,180,330]],interesting:[[1.25,135,280],[1.6,128,285]],fatigue:ST,drain:[[1.2,200,420],[1.3,200,420]],once:[[1.0,180,330],[1.06,180,330]],picked:[[1.6,180,330],[1.75,180,330]],
 calls:[[1.7,180,370],[1.9,180,375]],calls2:[[1.0,180,340],[1.08,170,340]],catch:[[1.3,135,285],[1.4,130,290]],lab:ST,magic:[[1.35,180,380],[1.25,180,375]],noise:[[1.0,180,330],[1.08,180,330]],tonight:[[1.15,200,360],[1.25,210,360]],loop:[[1.6,200,340],[1.75,195,335]]};
/* ---------- frame ---------- */
function drawFrame(t){t=wrap(t);const sc=sceneAt(t),k=E.io(cl((t-sc.s)/(sc.e-sc.s))),c=window.CAMO||CAMS[sc.v];
 const shk=kitShake(t);CAM={s:lerp(c[0][0],c[1][0],k)*cutKick(t),fx:lerp(c[0][1],c[1][1],k),fy:lerp(c[0][2],c[1][2],k),dx:nz(t*.5,1)*2+shk[0],dy:nz(t*.4,3)*1.4+shk[1]};
 if(sc.set==='desk')deskFrame(t,sc);else if(sc.set==='closet')closetFrame(t,sc);else if(sc.set==='office')officeFrame(t,sc);else if(sc.set==='room')roomFrame(t,sc);else studioFrame(t,sc);
 grade(t);if(!window.NOUI){whipFX(t);ui(t);}
}
