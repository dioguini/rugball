import { describe, expect, it } from 'vitest';
import { Rng } from '../../engine/src/index';
import { generateWorld } from '../src/index';
import { adaptCoaches, adaptPresidents } from '../src/adapt';
import type { Accounts } from '../src/finance';

describe('agentes que se adaptam', () => {
  it('treinadores adaptáveis mudam mais de estilo depois de maus resultados do que os teimosos', () => {
    const changes = (adapt: number) => {
      const w = generateWorld('adapt');
      w.tactics = { matchup: {}, trend: {} };
      const clubs = w.clubs.filter((c) => c.country === 'PT');
      const scores = new Map(clubs.map((c) => [c.id, -0.6]));
      for (const k of w.coaches) { k.adaptabilidade = adapt; k.leitura_de_jogo = 70; }
      return adaptCoaches(w, new Rng('a'), scores, new Set(w.coaches.map((k) => k.id))).length;
    };
    expect(changes(95)).toBeGreaterThan(changes(10) * 2);
  });

  it('presidentes com dinheiro parado gastam mais e com contas apertadas gastam menos, entre 0,6 e 1,6', () => {
    const w = generateWorld('adapt');
    const [rich, poor] = w.clubs.filter((c) => c.country === 'PT' && c.tier === 'platinum');
    const acc = (club: string, cashEnd: number, result: number) => ({ club, cashEnd, result, sanctions: [], expenses: { transfers: 0 } }) as unknown as Accounts;
    const scores = new Map([[rich.id, 0], [poor.id, 0]]);
    for (let i = 0; i < 12; i++) adaptPresidents(w, [acc(rich.id, rich.budgetEUR * 5, 0), acc(poor.id, 0, -rich.budgetEUR)], [], scores, 1991);
    expect(rich.policy!.spend).toBeGreaterThan(1.2);
    expect(rich.policy!.spend).toBeLessThanOrEqual(1.6);
    expect(poor.policy!.spend).toBeLessThan(0.8);
    expect(poor.policy!.spend).toBeGreaterThanOrEqual(0.6);
    // Um presidente novo recomeça do normal.
    poor.presidentId = 'outro';
    adaptPresidents(w, [acc(poor.id, poor.budgetEUR, 0)], [], scores, 1991);
    expect(poor.policy!.spend).toBeGreaterThan(0.9);
  });
});
