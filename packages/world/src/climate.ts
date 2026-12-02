import type { Rng, Weather } from '../../engine/src/index';

/**
 * Tempo plausível para uma cidade num mês, a partir da latitude (provisório: na fase do site usa-se o tempo real
 * histórico da reanálise ERA5, ver docs/07-meteorologia.md).
 */
export function climateWeather(rng: Rng, lat: number, month: number, covered: boolean): Weather {
  const a = Math.abs(lat);
  const mean = 28 - 0.4 * a;
  const amp = 0.25 * a;
  const peak = lat >= 0 ? 7 : 1;
  const temp = mean + Math.cos(((month - peak) / 12) * 2 * Math.PI) * amp + rng.normal(0, 3);
  const wet = 0.18 + (a > 45 ? 0.12 : 0) + (Math.cos(((month - peak) / 12) * 2 * Math.PI) < 0 ? 0.08 : 0);
  return {
    covered,
    tempC: Math.round(temp),
    humidity: Math.round(Math.min(100, Math.max(25, rng.normal(70, 12)))),
    precipMmH: rng.chance(wet) ? Math.round(rng.range(0.3, 5) * 10) / 10 : 0,
    windKmh: Math.round(Math.min(70, Math.abs(rng.normal(12 + (a > 50 ? 5 : 0), 8)))),
    windToDeg: Math.round(rng.range(0, 360)),
  };
}
