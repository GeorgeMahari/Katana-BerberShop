// QA: navigare cu tastatura (desktop + mobil), focus vizibil, meniu mobil, limbă din tastatură.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('qa/shots/kbd', { recursive: true });
const browser = await chromium.launch();
const res = {};

async function describe(page) {
  return page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return { tag: 'BODY' };
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName, text: (el.textContent || '').trim().slice(0, 40), href: el.getAttribute('href'), cls: el.className?.baseVal ?? el.className,
      outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, boxShadow: cs.boxShadow,
      focusVisible: el.matches(':focus-visible'),
      inView: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0,
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
      visible: cs.visibility !== 'hidden' && cs.opacity !== '0',
    };
  });
}

// ---------- desktop
{
  const page = await browser.newPage({ viewport: { width: 1507, height: 900 } });
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const seq = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(250);
    const d = await describe(page);
    seq.push(d);
    if (i < 6 || [10, 15, 20, 25].includes(i)) await page.screenshot({ path: `qa/shots/kbd/desk-tab${String(i + 1).padStart(2, '0')}.png` });
    if (d.tag === 'BODY' && i > 3) break;
  }
  res.desktopSeq = seq;
  // skip link activare
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); await page.waitForTimeout(400);
  res.skipActivate = await page.evaluate(() => ({ active: document.activeElement?.id, hash: location.hash }));
  await page.keyboard.press('Tab'); await page.waitForTimeout(300);
  res.afterSkipNext = await describe(page);
  // limbă din tastatură: focus pe RU, Enter
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.focus('.nav-right .lang button[data-lang="ru"]');
  await page.keyboard.press('Enter'); await page.waitForTimeout(500);
  res.langEnterRU = await page.evaluate(() => ({ lang: document.documentElement.lang, h2: document.querySelector('#s2-title').textContent, pressed: document.querySelector('.nav-right .lang [aria-pressed=true]')?.dataset.lang, focusKept: document.activeElement?.dataset?.lang }));
  await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Space'); await page.waitForTimeout(400);
  res.langSpaceBack = await page.evaluate(() => ({ lang: document.documentElement.lang, focus: document.activeElement?.dataset?.lang }));
  await page.screenshot({ path: 'qa/shots/kbd/desk-lang-focus.png', clip: { x: 900, y: 0, width: 607, height: 120 } });
  await page.evaluate(() => localStorage.clear());
  await page.close();
}

// ---------- mobil
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const seq = [];
  for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(200); seq.push(await describe(page)); }
  res.mobileSeq = seq;
  // deschide meniul din tastatură
  await page.focus('.burger'); await page.keyboard.press('Enter'); await page.waitForTimeout(500);
  res.menuOpen = await page.evaluate(() => ({ hidden: document.getElementById('menu-overlay').hidden, expanded: document.querySelector('.burger').getAttribute('aria-expanded'), active: document.activeElement?.textContent?.trim(), bodyOverflow: document.body.style.overflow }));
  await page.screenshot({ path: 'qa/shots/kbd/mob-menu-open.png' });
  const trap = [];
  for (let i = 0; i < 12; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(150); const d = await describe(page); trap.push(`${d.tag}:${d.text}:${d.focusVisible}:${d.outline}`); }
  res.menuTrapFwd = trap;
  const trapB = [];
  for (let i = 0; i < 4; i++) { await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(150); const d = await describe(page); trapB.push(`${d.tag}:${d.text}`); }
  res.menuTrapBack = trapB;
  await page.screenshot({ path: 'qa/shots/kbd/mob-menu-focus.png' });
  // limbă în meniu din tastatură
  await page.focus('.lang-mobile button[data-lang="en"]'); await page.keyboard.press('Enter'); await page.waitForTimeout(500);
  res.menuLangEN = await page.evaluate(() => ({ lang: document.documentElement.lang, menuHidden: document.getElementById('menu-overlay').hidden, links: [...document.querySelectorAll('#menu-overlay a')].map(a => a.textContent), burgerLabel: document.querySelector('.burger .visually-hidden').textContent }));
  await page.screenshot({ path: 'qa/shots/kbd/mob-menu-en.png' });
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  res.menuEsc = await page.evaluate(() => ({ hidden: document.getElementById('menu-overlay').hidden, active: document.activeElement?.className, expanded: document.querySelector('.burger').getAttribute('aria-expanded'), bodyOverflow: document.body.style.overflow }));
  await page.screenshot({ path: 'qa/shots/kbd/mob-menu-closed.png' });
  // link în meniu -> închide și navighează
  await page.keyboard.press('Enter'); await page.waitForTimeout(400);
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); await page.waitForTimeout(1500);
  res.menuLinkNav = await page.evaluate(() => ({ hidden: document.getElementById('menu-overlay').hidden, hash: location.hash, y: scrollY, s3top: Math.round(document.getElementById('s3').getBoundingClientRect().top) }));
  await page.screenshot({ path: 'qa/shots/kbd/mob-after-menu-link.png' });
  await page.evaluate(() => localStorage.clear());
  await ctx.close();
}
writeFileSync('qa/scripts/out/keyboard.json', JSON.stringify(res, null, 2));
console.log(JSON.stringify(res, null, 1));
await browser.close();
