import { describe, expect, it } from 'vitest';
import { generateWorld } from '../src/index';
import { marketValue, rookieWage, wageBase, wageFor } from '../src/finance';
import { overall } from '../src/generate';

describe('finanças', () => {
  const w = generateWorld('financas');
  const plat = w.clubs.find((c) => c.country === 'PT' && c.tier === 'platinum')!;
  const squad = w.players.filter((p) => p.clubId === plat.id).sort((a, b) => overall(b) - overall(a));
  it('o valor de mercado cresce com a qualidade', () => {
    expect(marketValue(squad[0], 1990)).toBeGreaterThan(marketValue(squad[squad.length - 1], 1990));
  });
  it('o salário pedido nunca fica abaixo do mínimo da divisão', () => {
    for (const p of squad) expect(wageFor(p, plat, 1990)).toBeGreaterThanOrEqual(rookieWage(plat, 1990) - 100);
  });
  it('os clubes começam com reservas e salários abaixo do limite de 70%', () => {
    for (const c of w.clubs.slice(0, 100)) {
      const wages = w.players.filter((p) => p.clubId === c.id).reduce((s, p) => s + p.salaryEUR, 0);
      expect(c.cash).toBeGreaterThan(0);
      expect(wages / c.budgetEUR).toBeLessThan(0.7);
    }
  });
  it('a prestação do estádio e a dívida baixam o limite salarial', () => {
    const c = structuredClone(plat);
    c.cash = 0; c.stadium.loan = undefined;
    const free = wageBase(c, 1991);
    c.stadium.loan = { annualEUR: 0.2 * free, until: 2010 };
    const loaned = wageBase(c, 1991);
    c.cash = -free;
    expect(loaned).toBeLessThan(free * 0.8);
    expect(wageBase(c, 1991)).toBeLessThan(loaned);
    expect(wageBase(c, 1991)).toBeGreaterThanOrEqual(0.35 * free - 1);
  });
});
