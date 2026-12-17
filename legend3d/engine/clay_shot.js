const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=__dirname,ty={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const sv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const a of process.argv.slice(2)){const[out,qs]=a.split('@');const p=await b.newPage();p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(0,700))});p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});
await p.goto(`http://localhost:${sv.address().port}/clay.html?${qs}`);await p.waitForFunction('window.ready',null,{timeout:500000});console.log(out,await p.evaluate('window.info'),'ms');
const u=await p.evaluate("document.querySelector('canvas').toDataURL('image/png')");fs.writeFileSync(out,Buffer.from(u.split(',')[1],'base64'));await p.close()}await b.close();sv.close()})();
