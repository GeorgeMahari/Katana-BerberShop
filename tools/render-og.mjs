// Randează imaginea Open Graph (1200×630) și apple-touch-icon (180×180) din ilustrațiile hero.
// node tools/render-og.mjs   (cu serverul local pornit pe :8080)
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
const base = 'http://localhost:8080/';
const layers = ['0-base', '2-haori', '3-apron', '1-hachimaki', '4-saya-back', '5-razor'].map(n => `<img src="${base}assets/svg/s1/${n}.svg">`).join('');
const og = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:A;src:url(${base}assets/fonts/anton-latin.woff2)}
@font-face{font-family:K;src:url(${base}assets/fonts/dela-jp.woff2)}
@font-face{font-family:B;src:url(${base}assets/fonts/archivo-latin.woff2);font-weight:100 900;font-stretch:62% 125%}
body{margin:0;width:1200px;height:630px;background:#D7261E;overflow:hidden;position:relative;font-family:A}
.t{position:absolute;left:40px;top:80px;color:#F3EBDD;font-size:250px;line-height:.86;letter-spacing:-2px}
.t small{display:block;font-size:131px;letter-spacing:0}
.k{position:absolute;left:46px;top:20px;color:#F3EBDD;font-family:K;font-size:34px;letter-spacing:.3em}
.s{position:absolute;right:-60px;top:-30px;width:760px;height:760px}
.s img{position:absolute;inset:0;width:100%;height:100%}
.f{position:absolute;left:46px;bottom:36px;color:#FFFDF8;font:800 20px B;letter-spacing:.14em;text-transform:uppercase}
</style></head><body><div class="k">カタナ</div><div class="t">KATANA<small>BARBER CLUB</small></div>
<div class="s">${layers}</div><div class="f">Precizie · Disciplină · Stil</div></body></html>`;
const icon = `<!doctype html><html><body style="margin:0;width:180px;height:180px;background:#D7261E;display:grid;place-items:center">
<div style="width:132px;height:132px;background:#F3EBDD;-webkit-mask:url(${base}assets/svg/mon/mon.svg) center/contain no-repeat"></div></body></html>`;
const b = await chromium.launch();
let p = await b.newPage({ viewport: { width: 1200, height: 630 } });
mkdirSync('qa/tmp', { recursive: true }); writeFileSync('qa/tmp/og.html', og); writeFileSync('qa/tmp/icon.html', icon);
await p.goto(base + 'qa/tmp/og.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'assets/og/og-katana.png' });
p = await b.newPage({ viewport: { width: 180, height: 180 } });
await p.goto(base + 'qa/tmp/icon.html', { waitUntil: 'networkidle' });
await p.screenshot({ path: 'assets/og/apple-touch-icon.png' });
await b.close(); console.log('ok');
