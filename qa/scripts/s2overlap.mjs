// Manifestul (s2) se suprapune cu paragraful de filozofie? pe limbi/viewport-uri, la p=0.6.
import { chromium } from 'playwright';
const b = await chromium.launch();
for (const s of ['1920x1080', '1507x900', '1280x720', '390x844', '360x740']) for (const l of ['ro', 'ru', 'en']) {
  const [w, h] = s.split('x').map(Number);
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(`http://localhost:8080/?lang=${l}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => { const el = document.getElementById('s2'); scrollTo(0, el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * 0.6); });
  await p.waitForTimeout(1200);
  const r = await p.evaluate(() => {
    const half = document.querySelector('#s2 .s2-a');
    const m = half.querySelector('.manifesto').getBoundingClientRect(); const ph = half.querySelector('.philosophy').getBoundingClientRect();
    const words = [...half.querySelectorAll('.manifesto li span')].map(x => x.getBoundingClientRect());
    const hit = words.some(wr => wr.right > ph.left && wr.left < ph.right && wr.bottom > ph.top && wr.top < ph.bottom);
    const offR = words.some(wr => wr.right > innerWidth || wr.bottom > innerHeight);
    return { hit, offscreen: offR };
  });
  console.log(s, l, JSON.stringify(r)); await p.close();
}
await b.close();
