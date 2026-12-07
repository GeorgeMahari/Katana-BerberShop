// QA: conținutul cardurilor de servicii (s3) încape în card? + padding stânga în s5, pe viewport-uri și limbi.
import { chromium } from 'playwright';
const browser = await chromium.launch();
for (const size of ['1920x1080', '1507x900', '1280x720', '390x844', '360x740']) {
  const [w, h] = size.split('x').map(Number);
  for (const lang of ['ro', 'ru', 'en']) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(`http://localhost:8080/?lang=${lang}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const r = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.s3-track > li').forEach((card, i) => {
        const cr = card.getBoundingClientRect();
        let maxB = 0; let who = '';
        card.querySelectorAll('*').forEach(el => { const b = el.getBoundingClientRect(); if (b.height && b.bottom > maxB && getComputedStyle(el).position !== 'absolute') { maxB = b.bottom; who = el.className || el.tagName; } });
        const ov = getComputedStyle(card).overflow;
        if (maxB > cr.bottom + 1) out.push(`card${i + 1} "${card.querySelector('h3')?.textContent}" conținut depășește cu ${Math.round(maxB - cr.bottom)}px (${who}, overflow=${ov})`);
        const h3 = card.querySelector('h3');
        if (h3 && h3.scrollWidth > h3.clientWidth + 1) out.push(`card${i + 1} h3 prea lat: ${h3.scrollWidth}>${h3.clientWidth}`);
      });
      const s5h = document.querySelector('#s5 .scene-head').getBoundingClientRect();
      const s5g = document.querySelector('#s5 .s5-grid').getBoundingClientRect();
      return { issues: out, s5headLeft: Math.round(s5h.left), s5gridLeft: Math.round(s5g.left) };
    });
    console.log(size, lang, JSON.stringify(r));
    await page.close();
  }
}
await browser.close();
