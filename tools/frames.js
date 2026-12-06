const { chromium } = require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.argv[2]+'/index.html?render=1');await p.evaluate(()=>window.READY);const ts=process.argv[3].split(',').map(Number);const imgs=[];
for(const t of ts)imgs.push(await p.evaluate(t=>window.renderAt(t,'image/jpeg'),t));
const q=await b.newPage({viewport:{width:240*ts.length,height:427}});await q.setContent('<body style="margin:0;display:flex">'+imgs.map(u=>`<img src="${u}" style="width:240px">`).join('')+'</body>');await q.screenshot({path:process.argv[4]});await b.close()})();
