// QA: reduced motion — stare finală a scenelor, fără particule active, parcurgere normală.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const browser = await chromium.launch();
const out = {};
for (const [w, h] of [[1507, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  const res = [];
  for (const id of ['s1', 's2', 's3', 's4', 's5', 's6']) {
    await page.evaluate(id => { const el = document.getElementById(id); scrollTo(0, el.getBoundingClientRect().top + scrollY + 10); }, id);
    await page.waitForTimeout(700);
    res.push(await page.evaluate(id => {
      const sec = document.getElementById(id);
      const canv = [...sec.querySelectorAll('canvas')].map(c => {
        const cs = getComputedStyle(c);
        let nonEmpty = null;
        try { const x = c.getContext('2d'); if (x && c.width) { const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; nonEmpty = n; } } catch { nonEmpty = 'n/a'; }
        return { cls: c.className, display: cs.display, vis: cs.visibility, op: cs.opacity, w: c.width, h: c.height, painted: nonEmpty };
      });
      return { id, height: sec.offsetHeight, scrollPos: Math.round(scrollY), canv, htmlReduced: document.documentElement.classList.contains('reduced') };
    }, id));
  }
  // timp necesar pentru a parcurge pagina
  out[`${w}x${h}`] = { res, total: await page.evaluate(() => document.documentElement.scrollHeight), errs };
  await page.close();
}
writeFileSync('qa/scripts/out/reduced.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
await browser.close();
