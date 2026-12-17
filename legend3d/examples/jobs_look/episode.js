const LOOKS={shirt:'#101114',collar:'#101114',buttons:false,pants:'#3c4f6b',shoes:'#8a8c90',ha:'#4a4744',hb:'#a9a6a0',ba:'#6b6864',bb:'#c9c5be',hairTop:.12,hairSide:.045,beardLen:.35,iris:[.07,.045,.02],glasses:'round',frame:'#3a3a3c'};
const CAST={stand:await person({...LOOKS,tag:'messi',gaze:[0,.05]}),reach:await person({...LOOKS,tag:'paint',gaze:[-.05,.05]})};
{const g=room(grp('home'),{w:8,d:8.5,h:5.4,wall:()=>plasterM('#8f8a7c'),floor:plankM(),beams:4,win:{hw:1.1,y0:1.9,y1:4.7,curtain:'#6d5a48'}});
 const t=table(g,-1.9,-1.2,Math.PI/2);deskLamp(g,t,-.6,t.top,.2);books(t,.3,t.top,.1,4);chair(g,-.9,-1.3,-Math.PI/2);bed(g,2.3,-2.6);rug(g,0,-.5,3.2,2.4);shelf(g,3.6,0,-Math.PI/2);armchair(g,1.9,.4,-2.4);dust(g);blob(0,0,g)}
{const g=grp('street',{sky:true,L:'dawn'});ground(g);tree(g,-4,-9);tree(g,5,-14,13);tree(g,-1.5,-16,9,{leaf:'#6a4a1e'});for(let i=0;i<6;i++)box(g,.12,1.3,.12,-5+i*2,.65,-5,oak('#6a4827'));box(g,10.2,.12,.06,0,1.1,-5,oak('#6a4827','vec3(2.5,22.,22.)'));blob(0,0,g)}
const F=[0,3.38,.15];
const SHOTS=[
{a:0,set:'home',who:'stand',v:'close face',d:'face',c:move([.65,3.45,2.9],[0,3.32,0],30,[.45,3.42,2.6],[0,3.34,0],30),fr:0,fo:F,ap:5,mb:9,act:(u,t)=>({yaw:.12-.1*u,lid:blink(t,1.6)})},
{a:1.3,set:'home',who:'reach',v:'medium',d:'reach',c:move([1.9,3.1,3.0],[0,2.7,0],34,[1.5,3.0,2.8],[0,2.75,0],34),fr:0,fo:F,act:u=>({arm:.15*Math.sin(u*5),pit:.10})},
{a:2.6,set:'home',who:'stand',v:'wide',d:'room',c:move([.6,2.6,7],[0,2.3,-1],40,[.4,2.6,6.2],[0,2.3,-1],40),fr:0,fo:F,ap:2},
{a:3.9,set:'home',who:'stand',v:'from behind',d:'back',c:move([-1.4,3.3,-3.2],[0,2.8,1],40,[-1.1,3.3,-2.8],[0,2.8,1],40),fo:F,ap:2},
{a:5.2,set:'home',who:'stand',v:'profile',d:'profile',c:move([2.3,3.4,.5],[0,3.35,.1],26,[2.1,3.4,.8],[0,3.35,.1],26),fo:F},
{a:6.5,set:'street',who:'stand',v:'wide',d:'outside',c:move([2.2,1.9,6.5],[0,2.2,0],38,[1.6,1.8,5.6],[0,2.3,0],38),fo:F,ap:2},
];
