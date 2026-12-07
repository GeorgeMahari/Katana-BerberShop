// QA: linkuri — „Programează-te” duc undeva valid, linkurile externe au rel=noopener, ancore existente.
import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1507, height: 900 } });
await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
const r = await page.evaluate(() => [...document.querySelectorAll('a')].map(a => {
  const href = a.getAttribute('href');
  const ext = /^https?:/.test(href || '') && !href.startsWith(location.origin);
  const anchorOk = href?.startsWith('#') ? (href.length > 1 && !!document.getElementById(href.slice(1))) : null;
  return { text: a.textContent.trim().slice(0, 30), href, target: a.target, rel: a.rel, ext, anchorOk, book: a.classList.contains('book-link') };
}));
for (const x of r) console.log(JSON.stringify(x));
// click pe CTA mare din s6
await page.click('.s6-cta .btn-big', { force: true }).catch(e => console.log('click err', e.message));
await page.waitForTimeout(1200);
console.log('after CTA click:', await page.evaluate(() => ({ hash: location.hash, contactTop: Math.round(document.getElementById('contact').getBoundingClientRect().top) })));
await browser.close();
