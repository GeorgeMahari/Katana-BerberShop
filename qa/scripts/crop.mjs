// Decupează o zonă dintr-o captură: node qa/scripts/crop.mjs in.png out.png x y w h [scale]
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const [inp, out, x, y, w, h, s = 1] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w * s, height: +h * s } });
await p.setContent(`<body style="margin:0;overflow:hidden"><div style="width:${w}px;height:${h}px;overflow:hidden;transform:scale(${s});transform-origin:0 0"><img src="data:image/png;base64,${readFileSync(inp).toString('base64')}" style="margin-left:-${x}px;margin-top:-${y}px;display:block"></div></body>`);
await p.waitForTimeout(100); await p.screenshot({ path: out }); await b.close();
