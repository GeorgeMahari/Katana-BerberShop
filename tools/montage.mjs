// Pune mai multe PNG-uri unul lângă altul într-o singură imagine (pentru inspecție rapidă).
// node tools/montage.mjs out.png height img1 img2 ...
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const [out, hArg, ...files] = process.argv.slice(2);
const h = Number(hArg);
const imgs = files.map(f => `<img src="data:image/png;base64,${readFileSync(f).toString('base64')}" style="height:${h}px;display:block">`).join('');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: h } });
await p.setContent(`<body style="margin:0;display:flex;gap:6px;background:#888;width:max-content">${imgs}</body>`);
await p.waitForTimeout(200);
await p.screenshot({ path: out, fullPage: true }); await b.close();
