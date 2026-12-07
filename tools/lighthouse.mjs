// Rulează Lighthouse (mobil) pe un Chromium pornit de Playwright.
// node tools/lighthouse.mjs [url] [out.json]
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';
import { writeFileSync } from 'node:fs';
const url = process.argv[2] || 'http://localhost:8080/';
const out = process.argv[3] || 'qa/tmp/lh.json';
const port = 9333;
const browser = await chromium.launch({ args: [`--remote-debugging-port=${port}`] });
const r = await lighthouse(url, { port, output: 'json', logLevel: 'error', formFactor: 'mobile', screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false } });
writeFileSync(out, r.report);
const lhr = r.lhr;
for (const [k, v] of Object.entries(lhr.categories)) console.log(k.padEnd(16), Math.round(v.score * 100));
for (const a of Object.values(lhr.audits)) if (a.score !== null && a.score < 0.9 && !['informative', 'notApplicable', 'manual'].includes(a.scoreDisplayMode)) console.log('  -', a.id, a.score, a.displayValue || '');
const A = lhr.audits;
console.log('FCP', A['first-contentful-paint'].displayValue, '| LCP', A['largest-contentful-paint'].displayValue, '| TBT', A['total-blocking-time'].displayValue, '| CLS', A['cumulative-layout-shift'].displayValue, '| weight', A['total-byte-weight'].displayValue);
await browser.close();
