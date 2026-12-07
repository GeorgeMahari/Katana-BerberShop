// Randează unul sau mai multe SVG-uri (suprapuse, în ordine) într-un PNG.
// Utilizare: node tools/render-svg.mjs out.png size bg file1.svg [file2.svg ...]
//   size = lățimea în px (ex. 800); bg = culoare CSS (ex. "#D7261E" sau transparent)
// Raportul de aspect se ia din viewBox-ul primului fișier.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [out, sizeArg, bg, ...files] = process.argv.slice(2);
if (!out || !files.length) { console.error('usage: out.png size bg files...'); process.exit(1); }
const size = Number(sizeArg) || 800;
const first = readFileSync(resolve(files[0]), 'utf8');
const vb = (first.match(/viewBox="([^"]+)"/) || [])[1]?.split(/[\s,]+/).map(Number) || [0, 0, 1, 1];
const h = Math.round(size * vb[3] / vb[2]);
const layers = files.map(f => {
  const svg = readFileSync(resolve(f), 'utf8');
  return `<div style="position:absolute;inset:0">${svg}</div>`;
}).join('');
const html = `<!doctype html><html><head><style>html,body{margin:0;background:${bg}}
#s{position:relative;width:${size}px;height:${h}px} #s svg{width:100%;height:100%;display:block}</style></head>
<body><div id="s">${layers}</div></body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: size, height: h } });
await page.setContent(html);
await page.screenshot({ path: out, omitBackground: bg === 'transparent' });
await browser.close();
console.log('wrote', out, size + 'x' + h);
