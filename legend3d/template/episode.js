// ---- PEOPLE. tag 'messi' = standing, 'paint' = right hand raised in front. One shot shows one of them (who:'stand' | 'reach' | 0)
const LOOKS={shirt:'#40597f',collar:'#d9d3c4',pants:'#39404d',shoes:'#3a2317',ha:'#1d1712',hb:'#4a3a2c',hairTop:.16,hairSide:.05,iris:[.10,.06,.03]};
const CAST={stand:await person({...LOOKS,tag:'messi',gaze:[0,.05]}),reach:await person({...LOOKS,tag:'paint',gaze:[-.05,.05]})};
// ---- PLACES
{const g=room(grp('home'),{w:8,d:8.5,h:5.4,wall:()=>plasterM('#8f8a7c'),floor:plankM(),beams:4,win:{hw:1.1,y0:1.9,y1:4.7,curtain:'#6d5a48'}});
 const t=table(g,-1.9,-1.2,Math.PI/2);addCandle(g,t,-.6,t.top,.2);books(t,.3,t.top,.1,4);bed(g,2.3,-2.6);rug(g,0,-.5,3.2,2.4);dust(g);blob(0,0,g)}
{const g=grp('street',{sky:true,L:'dawn'});ground(g);tree(g,-4,-9);tree(g,5,-14,13);blob(0,0,g)}
// ---- SHOTS: a = start second, set, v view, d what we see, c: move(from,[look at],fov, to,[look at],fov)
const F=[0,3.38,.15];
const SHOTS=[
{a:0,set:'home',who:'stand',v:'close face',d:'face in window light',c:move([.65,3.45,2.9],[0,3.32,0],30,[.45,3.42,2.6],[0,3.34,0],30),fr:0,fo:F,ap:5,mb:9,act:(u,t)=>({yaw:.12-.1*u,lid:blink(t,1.6)})},
{a:2.5,set:'home',who:'reach',v:'medium',d:'he reaches out',c:move([1.9,3.1,3.0],[0,2.7,0],34,[1.5,3.0,2.8],[0,2.75,0],34),fr:0,fo:F,act:u=>({arm:.15*Math.sin(u*5),pit:.10})},
{a:5,set:'street',who:'stand',v:'wide',d:'outside in the morning',c:move([2.2,1.9,6.5],[0,2.2,0],38,[1.6,1.8,5.6],[0,2.3,0],38),fo:F,ap:2},
];
