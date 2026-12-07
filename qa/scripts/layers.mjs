// Randează straturile SVG ale eroului separat, pentru a verifica alinierea.
import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 420 } });
const L = ['0-base', '1-hachimaki', '2-haori', '3-apron', '4-saya-back', '5-razor'];
await p.goto('http://localhost:8080/');
await p.setContent(`<body style="margin:0;display:flex;gap:4px;background:#c33">${L.map(l => `<div style="text-align:center;color:#fff;font:12px monospace"><img src="http://localhost:8080/assets/svg/s1/${l}.svg" style="width:196px;height:196px;background:#d7261e;display:block">${l}</div>`).join('')}</body>`);
await p.waitForTimeout(800);
await p.screenshot({ path: 'qa/shots/layers-s1.png' }); await b.close();
