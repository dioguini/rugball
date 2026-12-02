import { describe, expect, it } from 'vitest';
import { Rng } from '../../engine/src/index';
import { currencyFor, doubleRoundRobin, festiveDays, leagueDates, sortTable, type MatchRecord, type TableRow } from '../src/index';

describe('calendário', () => {
  it('duas voltas: cada par joga uma vez em casa e uma vez fora', () => {
    const rr = doubleRoundRobin([...Array(20).keys()], new Rng('x'));
    expect(rr).toHaveLength(38);
    const seen = new Set<string>();
    for (const r of rr) for (const [a, b] of r) seen.add(`${a}-${b}`);
    expect(seen.size).toBe(20 * 19);
  });
  it('Natal e Ano Novo têm jornada; os países britânicos jogam também a 26 de dezembro', () => {
    expect(leagueDates('PT', 1995, 38)).toEqual(expect.arrayContaining(['1995-12-25', '1996-01-01']));
    expect(leagueDates('GB-ENG', 1995, 38)).toEqual(expect.arrayContaining(['1995-12-25', '1995-12-26', '1996-01-01']));
  });
  it('dia nacional fora da época passa para o 1.º domingo de abril', () => {
    expect(festiveDays('PT', 2000).map((d) => d.toISOString().slice(0, 10))).toContain('2001-04-01');
  });
});

describe('classificação', () => {
  it('desempata pelo confronto direto antes da diferença de golos', () => {
    const row = (club: string, pts: number, gf: number, ga: number): TableRow => ({ club, p: 2, w: 0, d: 0, l: 0, gf, ga, pts, fair: 0 });
    const m = (home: string, away: string, a: number, b: number) => ({ fixture: { comp: 'liga', home, away }, score: [a, b] }) as unknown as MatchRecord;
    const t = sortTable([row('A', 6, 10, 2), row('B', 6, 5, 4)], [m('B', 'A', 2, 1), m('A', 'B', 1, 1)], new Rng('t'));
    expect(t.map((r) => r.club)).toEqual(['B', 'A']);
  });
});

describe('câmbios históricos', () => {
  it('moedas antes do euro e mudanças de moeda', () => {
    expect(currencyFor('PT', 1995).code).toBe('PTE');
    expect(currencyFor('PT', 2005)).toMatchObject({ code: 'EUR', perEUR: 1 });
    expect(currencyFor('BR', 1991).code).toBe('BRE');
    expect(currencyFor('BR', 2010).code).toBe('BRL');
    expect(currencyFor('AR', 1995).perEUR).toBeCloseTo(1.31, 1);
  });
});
