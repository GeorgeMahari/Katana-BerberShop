// Planșă grilă: node qa/scripts/grid.mjs out.png cols cellWidth img1 img2 ...
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
const [out, colsArg, cwArg, ...files] = process.argv.slice(2);
const cols = Number(colsArg), cw = Number(cwArg);
const cells = files.map(f => `<figure style="margin:0;width:${cw}px"><img src="data:image/png;base64,${readFileSync(f).toString('base64')}" style="width:${cw}px;display:block"><figcaption style="font:12px monospace;color:#fff;background:#000;padding:2px">${basename(f)}</figcaption></figure>`).join('');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: cols * (cw + 6), height: 400 } });
await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:6px;background:#888;width:max-content">${cells}</body>`);
await p.waitForTimeout(200);
await p.screenshot({ path: out, fullPage: true }); await b.close();
