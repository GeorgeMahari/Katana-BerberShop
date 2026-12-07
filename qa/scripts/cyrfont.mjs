// Verifică încărcarea fonturilor chirilice în RU (Golos/Oswald) și ce font randează efectiv textul.
import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1507, height: 900 } });
const fonts = []; p.on('response', r => { if (r.url().includes('/fonts/')) fonts.push(`${r.status()} ${r.url().split('/').pop()}`); });
await p.goto('http://localhost:8080/?lang=ru', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
console.log('requests:', fonts.join(', '));
console.log(await p.evaluate(() => [...document.fonts].map(f => `${f.family} ${f.weight} ${f.status} ${f.unicodeRange.slice(0, 20)}`)));
const c = await p.context().newCDPSession(p); await c.send('DOM.enable'); await c.send('CSS.enable');
const { root } = await c.send('DOM.getDocument');
for (const sel of ['.philosophy', '#s2-title', '.nav-links a', '.s3-track .desc']) {
  const { nodeId } = await c.send('DOM.querySelector', { nodeId: root.nodeId, selector: sel });
  if (!nodeId) { console.log(sel, 'n/a'); continue; }
  const { fonts: f } = await c.send('CSS.getPlatformFontsForNode', { nodeId });
  console.log(sel, JSON.stringify(f));
}
await b.close();
