// Scena 06 — 道場 „Dojo”: perdeaua noren se dă în lateral, maestrul stă în ușă
// și își bagă briciul în teacă.
import { win, clamp, easeInOutCubic, easeOutCubic } from '../easing.js';

// Mișcarea briciului (coordonate în desenul maestrului, 2048²): din mână → în teaca de la brâu.
// Valorile sunt calibrate pe assets/svg/s1/5-razor.svg și assets/svg/s6/razor-saya.svg.
// vârful lamei (1299,905) se rotește 199° în jurul pumnului și ajunge în gura tecii (1240,1150) → adânc la y≈1420
export const RAZOR = { from: [1420, 1250], to: [1240, 1054], rot: 199.3 };

export function initDojo(sec, ctx, register) {
  const nl = sec.querySelector('.noren-half.nl');
  const nr = sec.querySelector('.noren-half.nr');
  const razor = sec.querySelector('.s6-razor');
  const cta = sec.querySelector('.s6-cta');
  const track = sec.querySelector('.s6-track');
  razor.style.transformOrigin = `${(RAZOR.from[0] / 2048) * 100}% ${(RAZOR.from[1] / 2048) * 100}%`;

  register(track, {
    update(p, dt, { reduced }) {
      if (reduced) p = 1;
      const k = easeInOutCubic(win(p, 0, 0.5));
      const wave = Math.sin(k * Math.PI * 3) * 4 * (1 - k);   // unduire: skew alternant
      nl.style.transform = `translateX(${(-k * 104).toFixed(2)}%) skewY(${wave.toFixed(2)}deg)`;
      nr.style.transform = `translateX(${(k * 104).toFixed(2)}%) skewY(${(-wave).toFixed(2)}deg)`;
      cta.style.opacity = String(clamp((p - 0.18) / 0.25));
      cta.style.translate = `0 ${((1 - easeOutCubic(clamp((p - 0.18) / 0.3))) * 30).toFixed(1)}px`;

      const r = easeInOutCubic(win(p, 0.6, 0.9));
      const dx = (RAZOR.to[0] - RAZOR.from[0]) / 2048 * 100 * r;
      const dy = (RAZOR.to[1] - RAZOR.from[1]) / 2048 * 100 * r;
      razor.style.transform = `translate(${dx.toFixed(3)}%, ${dy.toFixed(3)}%) rotate(${(RAZOR.rot * r).toFixed(2)}deg)`;
      // ultima parte: lama intră în teacă (dispare de sus în jos)
      const sheath = win(p, 0.8, 0.9);
      razor.style.opacity = String(1 - sheath);
    },
  });
}
