// QA: limbi RU/EN — text rămas în română, fonturi chirilice, text ieșit din cutii, consolă după schimbarea limbii.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('qa/scripts/out', { recursive: true });
const browser = await chromium.launch();
const report = {};
for (const [w, h] of [[1507, 900], [360, 740]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  page.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text())) errs.push(m.text()); });
  page.on('pageerror', e => errs.push('pageerror ' + e.message));
  page.on('response', r => { if (r.status() >= 400) errs.push(`HTTP ${r.status()} ${r.url()}`); });
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  // scroll complet ca să se încarce totul
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += h) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(800);
  for (const lang of ['ru', 'en', 'ro']) {
    await page.evaluate(l => window.__katana.setLang(l), lang);
    await page.waitForTimeout(900);
    const r = await page.evaluate(() => {
      const RO = /[ăâîșțşţĂÂÎȘȚŞŢ]|\b(și|sau|pentru|programează|servicii|maeștri|frizer|tuns|barbă|deschide|închis|luni|marți|vineri|sus|adresa|ani|limba|meniu)\b/i;
      const out = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const s = n.textContent.trim(); if (!s) continue;
        const el = n.parentElement; if (el.closest('script,style')) continue;
        if (RO.test(s)) out.push({ text: s.slice(0, 80), where: el.closest('[id],[class]')?.id || el.closest('[class]')?.className });
      }
      const attrs = [];
      document.querySelectorAll('[aria-label],[alt],[title]').forEach(el => {
        for (const a of ['aria-label', 'alt', 'title']) { const v = el.getAttribute(a); if (v && RO.test(v)) attrs.push(`${el.tagName}.${a}=${v}`); }
      });
      // text ieșit din cutie
      const clip = [];
      document.querySelectorAll('h1,h2,h3,p,a,button,li,dt,dd,span,address').forEach(el => {
        if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return;
        const cs = getComputedStyle(el);
        if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && cs.display !== 'inline') clip.push(`${el.tagName}.${el.className}: "${el.textContent.trim().slice(0, 40)}" sw=${el.scrollWidth} cw=${el.clientWidth} ovf=${cs.overflow}`);
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > innerWidth + 1 || r.left < -1) && !el.closest('.s3-track,.noren,.s2-half,.frame,.s1-cam,.menu-overlay')) clip.push(`OUT-OF-VIEW-X ${el.tagName}.${el.className}: "${el.textContent.trim().slice(0, 30)}" [${Math.round(r.left)},${Math.round(r.right)}]`);
      });
      const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight} ${f.unicodeRange.slice(0, 30)}`);
      const fam = ['#s2-title', '.s3-track h3', '.manifesto li', '.nav-links a', '.btn-big', '.s4-lines li', 'body'].map(s => { const e = document.querySelector(s); return e ? `${s}: ${getComputedStyle(e).fontFamily}` : s + ': -'; });
      return { lang: document.documentElement.lang, title: document.title, roLeft: out, roAttrs: attrs, clip: [...new Set(clip)].slice(0, 40), fonts, fam };
    });
    report[`${w}x${h}-${lang}`] = r;
  }
  report[`${w}x${h}-errors`] = errs;
  await page.evaluate(() => localStorage.clear());
  await page.close();
}
writeFileSync('qa/scripts/out/langs.json', JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
await browser.close();
