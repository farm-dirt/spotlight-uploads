// Small contact sheet for the ONE reviewer: 1 frame per STEP s, 8 per row, small tiles -> usually 1 image for a 40 s Short.
// usage: NODE_PATH=$(npm root -g) node sheet.js <episode dir> <DUR> [STEP=1] [out=review/sheet]
// Small tiles = far fewer image tokens than the old 0.5 s full-size sheets. Use frames.js for a close look at a few moments.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const dir = path.resolve(process.argv[2]), DUR = +process.argv[3], STEP = +(process.argv[4] || 1), out = process.argv[5] || dir + '/review/sheet';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + dir + '/index.html?render=1'); await p.evaluate(() => window.READY);
  const ts = []; for (let t = 0; t < DUR; t += STEP) ts.push(+t.toFixed(2));
  const frames = [];
  for (const t of ts) frames.push(await p.evaluate(t => window.renderAt(t, 'image/jpeg'), t));
  const per = 48, outs = [], W = 150, H = 267;
  for (let pg = 0; pg * per < frames.length; pg++) {
    const chunk = frames.slice(pg * per, pg * per + per);
    const html = `<html><body style="margin:0;background:#111;width:${W * 8}px;display:flex;flex-wrap:wrap;font:bold 13px sans-serif;color:#F2A33A">` +
      chunk.map((u, i) => `<div style="width:${W}px;height:${H + 16}px"><img src="${u}" style="width:${W}px;height:${H}px;display:block">${ts[pg * per + i].toFixed(0)}s</div>`).join('') + `</body></html>`;
    const q = await b.newPage({ viewport: { width: W * 8, height: 100 } }); await q.setContent(html);
    const f = `${out}_${pg + 1}.jpg`; await q.screenshot({ path: f, type: 'jpeg', quality: 70, fullPage: true }); outs.push(f); await q.close();
  }
  await b.close(); console.log(outs.join('\n'));
})();
