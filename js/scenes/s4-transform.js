// Scena 04 — 変身 „Transformarea”: părul vechi e tăiat și cade, părul nou crește.
import { win, clamp, easeInCubic, easeOutCubic, easeInOutCubic } from '../easing.js';
import { createParticles } from '../particles.js';

const V = 2048;
// bucăți vechi: centru de greutate, linia de tăietură (x1,y1,x2,y2), fereastră, direcția căderii
const OLD = {
  nape:   { c: [713, 1068],  cut: [560, 760, 1010, 1180], a: .10, b: .30, dir: -1 },
  crown:  { c: [943, 572],   cut: [480, 820, 1360, 600],  a: .22, b: .44, dir: 1 },
  sides:  { c: [935, 875],   cut: [740, 700, 1120, 1080], a: .35, b: .55, dir: -1 },
  beardA: { c: [1131, 1181], cut: [900, 1060, 1380, 1150], a: .40, b: .58, dir: 1 },
  beardB: { c: [1136, 1031], cut: [960, 960, 1330, 1060], a: .52, b: .70, dir: 1 },
};
const CUT_PART = 0.4;  // primele 40 % din fereastră: linia de tăietură trece peste bucată

export function initTransform(sec, ctx, register) {
  const stage = sec.querySelector('.s4-stage');
  const svg = sec.querySelector('.s4-cuts');
  const red = sec.querySelector('.s4-red');
  const newHair = sec.querySelector('.s4-newhair');
  const newBeard = sec.querySelector('.s4-newbeard');
  newHair.style.setProperty('--oy', `${(1000 / V) * 100}%`);
  newHair.style.transformOrigin = `${(1000 / V) * 100}% ${(1000 / V) * 100}%`;
  const lines = () => [...sec.querySelectorAll('.s4-lines li')];

  const pieces = [...sec.querySelectorAll('.s4-old')].map(el => {
    const cfg = OLD[el.dataset.old];
    el.style.setProperty('--ox', `${(cfg.c[0] / V) * 100}%`);
    el.style.setProperty('--oy', `${(cfg.c[1] / V) * 100}%`);
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    const [x1, y1, x2, y2] = cfg.cut;
    Object.entries({ x1, y1, x2, y2, pathLength: 1 }).forEach(([k, v]) => ln.setAttribute(k, v));
    svg.append(ln);
    return { el, cfg, ln, burst: false };
  });

  const fx = ctx.motion.reduced ? null : createParticles(sec.querySelector('.s4-particles'), { kind: 'hair', colors: ['#15110E', '#2A2420', '#3A332D'], gravity: 0.32 });
  let lastP = 0;

  register(sec, {
    update(p, dt, { reduced }) {
      if (reduced) p = 1;
      const forward = p >= lastP;
      lastP = p;
      const scale = stage.clientWidth / V;
      for (const pc of pieces) {
        const { cfg, el, ln } = pc;
        const lp = win(p, cfg.a, cfg.b);
        const cutK = easeOutCubic(clamp(lp / CUT_PART));
        const fall = easeInCubic(clamp((lp - CUT_PART) / (1 - CUT_PART)));
        ln.style.strokeDashoffset = String(1 - cutK);
        ln.style.opacity = String(cutK > 0 && fall < 0.35 ? 1 - fall / 0.35 : 0);
        el.style.opacity = String(1 - clamp((fall - 0.55) / 0.45));
        el.style.transform = fall > 0
          ? `translate(${(cfg.dir * fall * 9).toFixed(2)}%, ${(fall * 70).toFixed(2)}%) rotate(${(cfg.dir * fall * 38).toFixed(2)}deg)`
          : '';
        // tăietura eliberează fire de păr
        if (fx && lp >= CUT_PART && !pc.burst && forward) {
          pc.burst = true;
          const mx = ((cfg.cut[0] + cfg.cut[2]) / 2) * scale, my = ((cfg.cut[1] + cfg.cut[3]) / 2) * scale;
          fx.burst(mx, my, 34, { kind: 'hair', speed: 3.2, size: 26 * Math.max(0.5, scale * 2), stretch: 1, grav: 1, drag: 0.96, life: 90, spread: Math.PI * 1.6, spin: 0.2, jitter: 160 * scale });
        }
        if (lp < CUT_PART * 0.6) pc.burst = false;
      }
      const g = easeOutCubic(win(p, 0.55, 0.85));
      newHair.style.transform = `scaleY(${g.toFixed(4)})`;
      const bx = 985 + (1272 - 985) * easeInOutCubic(win(p, 0.70, 0.90));
      newBeard.style.clipPath = `inset(0 ${(100 - (bx / V) * 100).toFixed(2)}% 0 0)`;
      red.style.opacity = String(easeInOutCubic(win(p, 0.85, 1)));
      sec.classList.toggle('is-after', p > 0.55);
      sec.classList.toggle('is-red', p > 0.92);
      lines().forEach((li, i) => li.classList.toggle('on', p > 0.12 + i * 0.3 || reduced));
    },
  });
}
