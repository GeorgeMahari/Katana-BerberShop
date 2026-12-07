// Scena 02 — 居合 „Iai”: sabia iese din teacă, manifestul apare pe lamă,
// o tăietură diagonală despică secțiunea și dezvăluie scena 03 dedesubt.
import { win, clamp, easeOutCubic, easeInOutCubic, expoOut } from '../easing.js';
import { createParticles } from '../particles.js';

const DRAW = 780 / 2048 * 100;  // translația lamei + mânerului, în % din lățimea scenei
const SPLIT_AT = 0.70;

export function initIai(sec, ctx, register) {
  const a = sec.querySelector('.s2-a');
  // a doua jumătate = clonă vizuală (fără id-uri, ascunsă cititoarelor de ecran)
  const b = a.cloneNode(true);
  b.className = 's2-half s2-b';
  b.setAttribute('aria-hidden', 'true');
  b.inert = true;
  b.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  a.after(b);
  const halves = [a, b];
  const q = sel => halves.map(h => h.querySelector(sel));
  const rots = q('.s2-rot');
  const moving = halves.map(h => [...h.querySelectorAll('.s2-rot img')].slice(0, 2));
  const engr = q('.s2-engrave');
  const slash = sec.querySelector('.s2-slash line');

  const fillWords = () => {
    const words = ctx.t('iai.manifesto');
    for (const h of halves) {
      h.querySelector('.m-words').textContent = words.join('  ·  ');
      // lista mare de cuvinte e re-randată de main.js în jumătatea a; o copiem în b
      if (h === b) b.querySelector('.manifesto').innerHTML = a.querySelector('.manifesto').innerHTML;
      if (h === b) b.querySelector('.philosophy').textContent = a.querySelector('.philosophy').textContent;
      if (h === b) b.querySelectorAll('[data-t]').forEach(el => { el.textContent = ctx.t(el.dataset.t); });
    }
  };
  fillWords();
  ctx.onLang(() => { fillWords(); state.rendered = -1; });

  const fx = ctx.motion.reduced ? null : createParticles(sec.querySelector('.s2-particles'), { kind: 'spark', colors: ['#FFFFFF', '#C9D0D3', '#CFAE5E'], gravity: 0.35 });
  let burstDone = false;
  const state = { rendered: -1 };

  register(sec, {
    update(p, dt, { reduced }) {
      if (reduced) p = 0.55;   // stare finală lizibilă: sabia scoasă, fără despicare
      const draw = easeInOutCubic(win(p, 0.0, 0.55));
      const rot = -18 * easeInOutCubic(win(p, 0.55, 0.70));
      const cut = expoOut(win(p, 0.56, 0.68));
      const split = easeInOutCubic(win(p, SPLIT_AT, 1));

      for (const imgs of moving) for (const img of imgs) img.style.transform = `translateX(${(draw * DRAW).toFixed(3)}%)`;
      for (const r of rots) r.style.transform = `rotate(${rot.toFixed(3)}deg)`;
      for (const e of engr) e.style.clipPath = `inset(0 ${((1 - draw) * 100).toFixed(2)}% 0 0)`;

      // cuvintele mari ale manifestului, câte unul, sincron cu lama
      const words = halves.map(h => [...h.querySelectorAll('.manifesto span')]);
      for (const list of words) list.forEach((w, i) => {
        const k = easeOutCubic(win(draw, i / 3 - 0.02, (i + 1) / 3));
        w.style.transform = `translateY(${((1 - k) * 135).toFixed(2)}%)`;
      });

      slash.style.strokeDashoffset = String(1 - cut);
      slash.parentElement.style.opacity = String(1 - win(p, 0.86, 0.96));

      const isSplit = p >= SPLIT_AT && !reduced;
      sec.classList.toggle('is-split', isSplit);
      // jumătățile alunecă în direcții opuse, perpendicular + de-a lungul tăieturii
      a.style.transform = isSplit ? `translate(${(-split * 22).toFixed(3)}%, ${(-split * 78).toFixed(3)}%)` : '';
      b.style.transform = isSplit ? `translate(${(split * 22).toFixed(3)}%, ${(split * 78).toFixed(3)}%)` : '';

      if (fx) {
        if (p > 0.62 && !burstDone) {
          burstDone = true;
          const r = sec.getBoundingClientRect();
          const w = r.width, h = innerHeight;
          fx.burst(w * 0.5, h * 0.51, 46, { speed: 11, size: 16, stretch: 2.4, grav: 0.6, drag: 0.95, life: 46, spread: Math.PI * 2 });
          fx.burst(w * 0.5, h * 0.51, 18, { speed: 6, size: 10, grav: 0.8, life: 60, kind: 'spark' });
        }
        if (p < 0.58) burstDone = false;
      }
    },
  });
}
