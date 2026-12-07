// QA: capturi la toate viewport-urile, 6 poziții pe scenă + overflow + consolă.
// node qa/scripts/shoot-all.mjs [WxH ...] [--reduced] [--lang ru]
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2);
const reduced = args.includes('--reduced');
const li = args.indexOf('--lang'); const lang = li >= 0 ? args[li + 1] : null;
let sizes = args.filter(a => /^\d+x\d+$/.test(a));
if (!sizes.length) sizes = ['1507x900', '1920x1080', '1280x720', '390x844', '360x740'];
const tag = reduced ? 'rm' : (lang || 'ro');
const PS = [0, 0.2, 0.4, 0.6, 0.8, 1];
const browser = await chromium.launch();
const log = {};
for (const size of sizes) {
  const [w, h] = size.split('x').map(Number);
  const out = `qa/shots/${tag}/${size}`; mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: reduced ? 'reduce' : 'no-preference', isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  const errs = [], gl = [], overflow = [];
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) (/GL Driver|GPU stall|ReadPixels/.test(m.text()) ? gl : errs).push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('requestfailed', r => errs.push('requestfailed: ' + r.url() + ' ' + r.failure()?.errorText));
  page.on('response', r => { if (r.status() >= 400) errs.push(`HTTP ${r.status()}: ${r.url()}`); });
  await page.goto('http://localhost:8080/' + (lang ? `?lang=${lang}` : ''), { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const shot = async (name) => {
    await page.waitForTimeout(950);
    const ox = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, bw: document.body.scrollWidth, y: scrollY }));
    if (ox.sw > ox.cw || ox.bw > ox.cw) overflow.push(`${name}: ${JSON.stringify(ox)}`);
    await page.screenshot({ path: `${out}/${name}.png` });
  };
  for (const id of ['s1', 's2', 's3', 's4', 's6']) {
    for (const p of PS) {
      await page.evaluate(([id, p]) => {
        const el = document.getElementById(id);
        const track = el.querySelector('.s6-track') || el;
        const top = track.getBoundingClientRect().top + scrollY;
        const travel = Math.max(0, track.offsetHeight - innerHeight);
        document.documentElement.style.scrollBehavior = 'auto';
        scrollTo(0, top + travel * p);
      }, [id, p]);
      await shot(`${id}-p${String(p).replace('.', '')}`);
    }
    if (id === 's4') {
      // scena 05: nu e sticky -> poziții de scroll prin ea
      const pos = await page.evaluate(() => { const el = document.getElementById('s5'); const top = el.getBoundingClientRect().top + scrollY; return { top, hgt: el.offsetHeight }; });
      const steps = [-0.5, 0, 0.25, 0.5, 0.75, 1].map(f => Math.round(pos.top + f * Math.max(pos.hgt - h, h * 0.5)));
      let i = 0;
      for (const y of steps) { await page.evaluate(y => scrollTo(0, y), y); await shot(`s5-${i++}`); }
    }
  }
  // info + footer
  await page.evaluate(() => scrollTo(0, document.getElementById('contact').getBoundingClientRect().top + scrollY - 40));
  await shot('s6-info');
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await shot('footer');
  log[size] = { errs, glCount: gl.length, overflow, height: await page.evaluate(() => document.documentElement.scrollHeight) };
  console.log(size, JSON.stringify(log[size]));
  await ctx.close();
}
mkdirSync('qa/scripts/out', { recursive: true });
writeFileSync(`qa/scripts/out/shoot-${tag}.json`, JSON.stringify(log, null, 2));
await browser.close();
