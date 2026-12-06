// Load the episode page and render frames across the whole video; prints "no errors" or the errors.
const { chromium } = require('playwright');(async()=>{const dir=process.argv[2],DUR=+process.argv[3];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+dir+'/index.html?render=1');await p.evaluate(()=>window.READY);
for(let t=0;t<DUR;t+=0.7){try{await p.evaluate(t=>window.renderAt(t,'image/jpeg'),t)}catch(e){errs.push(t.toFixed(1)+': '+e.message)}}
console.log(errs.slice(0,10).join('\n')||'no errors');await b.close()})();
