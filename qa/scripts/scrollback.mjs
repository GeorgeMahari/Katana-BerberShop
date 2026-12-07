// QA: scroll în jos în pași, apoi înapoi în sus prin aceleași poziții; compară starea (stiluri inline + clase) și pixelii.
// node qa/scripts/scrollback.mjs 1507x900
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const size = process.argv[2] || '1507x900';
const [w, h] = size.split('x').map(Number);
const out = `qa/shots/scrollback/${size}`; mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
const page = await ctx.newPage();
await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const N = 36;
const ys = Array.from({ length: N + 1 }, (_, i) => Math.round(H * i / N));
const sig = () => page.evaluate(() => {
  const o = {};
  document.querySelectorAll('main [style], main .in, main .is-active').forEach((el, i) => {
    if (el.tagName === 'CANVAS') return;
    const k = (el.id || el.className?.baseVal || el.className || el.tagName) + '#' + i;
    o[k] = (el.getAttribute('style') || '').replace(/\s+/g, ' ') + '|' + (el.classList?.contains('in') ? 'in' : '');
  });
  return o;
});
const down = [], up = [];
for (const y of ys) {
  await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(700);
  down.push({ y, sig: await sig(), png: (await page.screenshot()).toString('base64') });
}
for (const y of [...ys].reverse()) {
  await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(700);
  up.unshift({ y, sig: await sig(), png: (await page.screenshot()).toString('base64') });
}
// diff de pixeli în pagină
const cmp = await browser.newPage();
const results = [];
for (let i = 0; i < ys.length; i++) {
  const a = down[i], b = up[i];
  const diffKeys = Object.keys({ ...a.sig, ...b.sig }).filter(k => a.sig[k] !== b.sig[k]);
  const pix = await cmp.evaluate(async ([A, B]) => {
    const load = s => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(A), load(B)]);
    const c = document.createElement('canvas'); c.width = ia.width; c.height = ia.height; const x = c.getContext('2d');
    x.drawImage(ia, 0, 0); const da = x.getImageData(0, 0, c.width, c.height).data;
    x.drawImage(ib, 0, 0); const db = x.getImageData(0, 0, c.width, c.height).data;
    let n = 0; for (let j = 0; j < da.length; j += 4) if (Math.abs(da[j] - db[j]) + Math.abs(da[j + 1] - db[j + 1]) + Math.abs(da[j + 2] - db[j + 2]) > 60) n++;
    return n / (da.length / 4);
  }, [a.png, b.png]);
  results.push({ i, y: a.y, pixDiff: +(pix * 100).toFixed(2), diffKeys: diffKeys.slice(0, 8).map(k => ({ k, down: a.sig[k], up: b.sig[k] })) });
  if (pix > 0.01 || diffKeys.length) {
    writeFileSync(`${out}/y${a.y}-down.png`, Buffer.from(a.png, 'base64'));
    writeFileSync(`${out}/y${a.y}-up.png`, Buffer.from(b.png, 'base64'));
  }
}
writeFileSync(`qa/scripts/out/scrollback-${size}.json`, JSON.stringify(results, null, 1));
for (const r of results) console.log(r.i, 'y=' + r.y, 'pix%=' + r.pixDiff, r.diffKeys.length ? JSON.stringify(r.diffKeys).slice(0, 600) : '');
await browser.close();
