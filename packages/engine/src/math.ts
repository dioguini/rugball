export const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
/** Math.hypot é lento no V8; estas versões são equivalentes para os nossos valores. */
export const hyp = (x: number, y: number) => Math.sqrt(x * x + y * y);
export const hyp3 = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z);
export const dist = (ax: number, ay: number, bx: number, by: number) => { const dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); };
/** Atributo 0..99 normalizado para 0..1. */
export const n = (v: number) => clamp(v, 0, 99) / 99;

export function erf(x: number): number {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
/** Probabilidade de |N(0,sd)| < tol. */
export const pWithin = (tol: number, sd: number) => (sd <= 0 ? 1 : erf(tol / (sd * Math.SQRT2)));
/** Função de distribuição da normal padrão. */
export const phi = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2));

/** Distância de um ponto P a um segmento AB e parâmetro t (0..1) do ponto mais próximo. */
export function pointSeg(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : clamp(((px - ax) * dx + (py - ay) * dy) / len2, 0, 1);
  return { d: hyp(px - (ax + t * dx), py - (ay + t * dy)), t };
}
