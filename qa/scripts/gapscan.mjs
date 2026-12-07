// Caută ecrane „goale” (aproape uniforme) la scroll continuu: node qa/scripts/gapscan.mjs 390x844 [step]
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const [w, h] = (process.argv[2] || '390x844').split('x').map(Number);
const step = Number(process.argv[3] || 60);
const out = `qa/shots/gapscan/${w}x${h}`; mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
const p = await ctx.newPage();
await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const secs = await p.evaluate(() => [...document.querySelectorAll('main > section, footer')].map(s => ({ id: s.id || 'footer', top: Math.round(s.getBoundingClientRect().top + scrollY), h: s.offsetHeight })));
console.log(JSON.stringify(secs));
const cmp = await b.newPage();
const res = [];
for (let y = 0; y <= H; y += step) {
  await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(450);
  const buf = await p.screenshot();
  const u = await cmp.evaluate(async s => {
    const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const top = Math.round(im.height * 0.08); const d = x.getImageData(0, top, im.width, im.height - top).data;
    const r0 = d[0], g0 = d[1], b0 = d[2]; let same = 0;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - r0) + Math.abs(d[i + 1] - g0) + Math.abs(d[i + 2] - b0) < 30) same++;
    return same / (d.length / 4);
  }, buf.toString('base64'));
  res.push({ y, uniform: +u.toFixed(3) });
  if (u > 0.93) { writeFileSync(`${out}/empty-y${y}.png`, buf); console.log('EMPTY-ish', y, u.toFixed(3)); }
}
writeFileSync(`qa/scripts/out/gapscan-${w}x${h}.json`, JSON.stringify({ secs, res }, null, 1));
await b.close();
