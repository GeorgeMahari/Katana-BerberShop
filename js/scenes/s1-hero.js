// Scena 01 — 刀 Hero „Echiparea”: armura maestrului se construiește piesă cu piesă.
import { win, clamp, easeOutCubic, easeInOutCubic, backOut } from '../easing.js';
import { createParticles } from '../particles.js';

const V = 2048; // viewBox-ul ilustrației
const mobile = matchMedia('(max-width: 767px)');
// ancoră (în coordonatele desenului), fereastră p, scală de start, easing
const PIECES = {
  hachimaki: { ax: 1024, ay: 560, a: .14, b: .40, sx: .10, sy: .60, ease: backOut(1.3) },
  haori:     { ax: 1024, ay: 900, a: .22, b: .52, sx: .30, sy: .70, ease: easeOutCubic },
  apron:     { ax: 1024, ay: 1180, a: .32, b: .62, sx: .55, sy: 0, ease: easeOutCubic },
  saya:      { ax: 1300, ay: 700, a: .40, b: .70, sx: .12, sy: .10, ease: backOut(1.4) },
  razor:     { ax: 1420, ay: 1250, a: .50, b: .78, sx: .20, sy: .20, ease: backOut(1.25), rot: 20 },
};

export function initHero(sec, ctx, register) {
  const cam = sec.querySelector('.s1-cam');
  const pieces = [...sec.querySelectorAll('.piece')].map(el => {
    const cfg = PIECES[el.dataset.piece];
    el.style.setProperty('--ox', `${(cfg.ax / V) * 100}%`);
    el.style.setProperty('--oy', `${(cfg.ay / V) * 100}%`);
    return { el, cfg };
  });
  const glint = sec.querySelector('.glint');
  const glintBar = glint.querySelector('i');
  const mask = `url("${glint.dataset.mask}")`;
  glint.style.webkitMaskImage = mask; glint.style.maskImage = mask;

  // Titlul Anton umple exact cutia: font-size = înălțimea cutiei / cap-height (măsurat pe canvas)
  const fitTitle = () => {
    try {
      const c = document.createElement('canvas').getContext('2d');
      c.font = '1000px "K Display"';
      const m = c.measureText('KATANABRC');
      const cap = m.actualBoundingBoxAscent / 1000;
      if (cap > 0.5 && cap < 1) {
        sec.querySelector('.t1 text').style.fontSize = `${266 / cap}px`;
        sec.querySelector('.t2 text').style.fontSize = `${200 / cap}px`;
      }
    } catch { /* păstrăm valoarea din CSS */ }
  };
  document.fonts?.load('400 100px "K Display"', 'KATANA').then(fitTitle);

  // Reveal la încărcare (Web Animations)
  const reduced = ctx.motion.reduced;
  if (!reduced && 'animate' in Element.prototype) {
    const E = 'cubic-bezier(.2,.8,.2,1)';
    sec.querySelectorAll('.t-in').forEach((el, i) => el.animate(
      [{ transform: 'translateY(102%)' }, { transform: 'translateY(0)' }],
      { duration: 1100, delay: 150 + i * 140, easing: E, fill: 'backwards' }));
    sec.querySelector('.s1-kata').animate(
      [{ opacity: 0, transform: 'translate(-50%, calc(16 * var(--u)))' }, { opacity: 1, transform: 'translate(-50%, 0)' }],
      { duration: 900, delay: 60, easing: E, fill: 'backwards' });
    [document.querySelector('.site-nav'), ...sec.querySelectorAll('.side-label')].forEach((el, i) => el.animate(
      [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 120 + i * 25, easing: E, fill: 'backwards' }));
    sec.querySelector('.s1-stage').animate(
      [{ transform: 'translateY(6%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
      { duration: 1300, easing: E, fill: 'backwards' });
  }

  let fx = null;
  const canvas = sec.querySelector('.s1-particles');
  // petalele pornesc după încărcare, când firul principal e liber (nu concurează cu prima pictare)
  if (!reduced) {
    const start = () => { fx = createParticles(canvas, { ambient: 42, colors: ['#F3EBDD', '#FBF6EE', '#8E1712', '#B41F18'] }); };
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300));
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
  }
  const hint = sec.querySelector('.scroll-hint');

  register(sec, {
    update(p, dt, { vel, reduced }) {
      if (reduced) p = 1;
      for (const { el, cfg } of pieces) {
        const lp = win(p, cfg.a, cfg.b);
        if (lp <= 0) { el.style.opacity = '0'; el.style.transform = `scale(${cfg.sx}, ${cfg.sy})`; continue; }
        const op = clamp(lp / 0.07);                  // primele ~7 % din fereastră: fade-in
        const e = cfg.ease(lp);
        const sx = cfg.sx + (1 - cfg.sx) * e, sy = cfg.sy + (1 - cfg.sy) * e;
        const rot = cfg.rot ? ` rotate(${cfg.rot * (1 - easeOutCubic(lp))}deg)` : '';
        el.style.opacity = String(op);
        el.style.transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})${rot}`;
      }
      const c = easeInOutCubic(p);
      // pe mobil camera împinge mai puțin (scena e ancorată jos, titlul sus)
      const z = mobile.matches ? 0.12 : 0.28, ty = mobile.matches ? 0 : -4;
      cam.style.transform = `translateY(${(ty * c).toFixed(3)}%) scale(${(1 + z * c).toFixed(4)})`;
      // sclipire pe lama briciului la p > .85
      const g = win(p, 0.85, 0.97);
      glint.style.opacity = g > 0 && g < 1 ? '1' : '0';
      // lama ocupă x ≈ 61–70 % din desen: bara (6 % lățime) traversează doar zona ei
      glintBar.style.transform = `translateX(${(950 + g * 330).toFixed(1)}%) skewX(-24deg)`;
      hint.style.opacity = String(1 - clamp(p / 0.06));
      fx?.setWind(vel);
    },
  });
}
