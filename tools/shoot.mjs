// Capturi ale site-ului la poziții de scroll pe scene.
// node tools/shoot.mjs <outDir> <width>x<height> <scene:p,p,p> [<scene:p...>] [--url http://localhost:8080/]
// scene = s1..s6 ; p = progres în scena sticky (0..1). „top” = offset 0.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const args = process.argv.slice(2);
const urlI = args.indexOf('--url');
const url = urlI >= 0 ? args.splice(urlI, 2)[1] : 'http://localhost:8080/';
const rmI = args.indexOf('--reduced');
const reduced = rmI >= 0 ? (args.splice(rmI, 1), true) : false;
const [out, size, ...specs] = args;
const [w, h] = size.split('x').map(Number);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: reduced ? 'reduce' : 'no-preference' });
const errors = [];
page.on('console', m => { if (['error', 'warning'].includes(m.type())) errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('requestfailed', r => errors.push('requestfailed: ' + r.url()));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
for (const spec of specs) {
  const [id, ps] = spec.split(':');
  for (const p of ps.split(',').map(Number)) {
    await page.evaluate(([id, p]) => {
      const el = document.getElementById(id);
      const track = el.querySelector('.s6-track') || el;
      const top = track.getBoundingClientRect().top + scrollY;
      const travel = Math.max(0, track.offsetHeight - innerHeight);
      document.documentElement.style.scrollBehavior = 'auto';
      scrollTo(0, top + travel * p);
    }, [id, p]);
    await page.waitForTimeout(900);
    const f = `${out}/${id}-p${String(p).replace('.', '')}-${w}x${h}.png`;
    await page.screenshot({ path: f });
    console.log(f);
  }
}
const ox = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
console.log('overflow-x:', ox);
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
