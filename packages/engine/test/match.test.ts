import { describe, expect, it } from 'vitest';
import { generateOfficials, generateTeam, NEUTRAL_WEATHER, Rng, Match } from '../src/index';
import { loadLaws } from '../src/node';

const laws = loadLaws();
function setup(seed: string, recordTracking = false) {
  const rng = new Rng(seed);
  return {
    seed, recordTracking, knockout: false, importance: 0.5, derby: false, weather: NEUTRAL_WEATHER,
    home: generateTeam(rng, { id: 'H', name: 'Casa', short: 'CAS', style: 'equilibrio' as const, colors: { primary: '#00f', secondary: '#fff' } }),
    away: generateTeam(rng, { id: 'A', name: 'Fora', short: 'FOR', style: 'muralha' as const, colors: { primary: '#f00', secondary: '#fff' } }),
    officials: generateOfficials(rng),
  };
}

describe('motor de jogo', () => {
  it('é determinístico: a mesma semente dá o mesmo jogo', () => {
    const a = new Match(setup('det'), laws).run();
    const b = new Match(setup('det'), laws).run();
    expect(a.score).toEqual(b.score);
    expect(a.events.length).toBe(b.events.length);
    expect(a.realSeconds).toBe(b.realSeconds);
  });

  it('joga 2 × 15 minutos de tempo útil e termina', () => {
    const r = new Match(setup('duracao'), laws).run();
    expect(r.usefulSeconds).toBeGreaterThanOrEqual(1800);
    expect(r.usefulSeconds).toBeLessThan(2100); // a parte acaba na primeira bola parada depois dos 15:00
    expect(r.events.at(-1)?.type).toBe('fim_do_jogo');
    expect(r.score[0] + r.score[1]).toBe(r.goals.length);
  });

  it('árbitro e assistentes são corpos no relvado: os assistentes correm fora das linhas laterais', () => {
    const m = new Match(setup('corpos', true), laws);
    const r = m.run();
    const tr = r.tracking!;
    const ref = tr.bodies.findIndex((b) => b.id === 'ref');
    const ar1 = tr.bodies.findIndex((b) => b.id === 'ar1');
    const ar2 = tr.bodies.findIndex((b) => b.id === 'ar2');
    const ys = (i: number) => tr.frames.map((f) => f[4 + i * 2] / 10);
    const xs = (i: number) => tr.frames.map((f) => f[3 + i * 2] / 10);
    expect(Math.max(...ys(ar1))).toBeLessThan(0);
    expect(Math.min(...ys(ar2))).toBeGreaterThan(laws.W);
    // O árbitro percorre o campo (não está parado num ponto).
    const rx = xs(ref);
    expect(Math.max(...rx) - Math.min(...rx)).toBeGreaterThan(30);
  });
});
