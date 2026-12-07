// QA: după fiecare Tab așteptăm să se termine derularea și verificăm că elementul focusat e efectiv vizibil pe ecran.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
mkdirSync('qa/shots/kbd', { recursive: true });
const browser = await chromium.launch();
for (const [w, h] of [[1507, 900], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(1600);
    const d = await page.evaluate(() => {
      const el = document.activeElement; if (!el || el === document.body) return null;
      const r = el.getBoundingClientRect();
      // e acoperit de alt element?
      const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
      const top = document.elementFromPoint(cx, cy);
      const covered = top && !el.contains(top) && !top.contains(el);
      let o = 1; for (let n = el; n; n = n.parentElement) o *= +getComputedStyle(n).opacity;
      return { text: el.textContent.trim().slice(0, 25), rect: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], inView: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, covered: covered ? (top.className?.baseVal ?? top.className) : false, opacity: +o.toFixed(2), y: Math.round(scrollY) };
    });
    if (!d) break;
    const bad = !d.inView || d.covered || d.opacity < 0.9;
    console.log(`${w}x${h} tab${i + 1}`, bad ? 'PROBLEM' : 'ok', JSON.stringify(d));
    if (bad) await page.screenshot({ path: `qa/shots/kbd/focus-${w}x${h}-tab${String(i + 1).padStart(2, '0')}.png` });
  }
  await ctx.close();
}
await browser.close();
