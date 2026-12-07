// Funcții de easing și utilitare de progres. Toate primesc t ∈ [0,1].
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;

/** Progresul local al unei piese în fereastra [a, b] din progresul scenei p. */
export const win = (p, a, b) => clamp((p - a) / (b - a));

export const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
export const easeInCubic = t => t * t * t;
export const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const expoOut = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
/** backOut cu overshoot s (1.70158 = clasic). */
export const backOut = (s = 1.70158) => t => {
  const c3 = s + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
};
