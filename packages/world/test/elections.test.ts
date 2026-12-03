import { describe, expect, it } from 'vitest';
import { Rng } from '../../engine/src/index';
import { generateWorld, holdElections, tournamentsIn } from '../src/index';

describe('torneios de seleções', () => {
  it('Europeu e Américas desde 1992, Mundial desde 1994, de 4 em 4 anos', () => {
    expect(tournamentsIn(1990)).toEqual([]);
    expect(tournamentsIn(1992)).toEqual(['europeu', 'americas']);
    expect(tournamentsIn(1994)).toEqual(['mundial']);
    expect(tournamentsIn(1995)).toEqual([]);
    expect(tournamentsIn(2026)).toEqual(['mundial']);
  });
});

describe('eleições', () => {
  const w = generateWorld('eleicoes');
  const all = new Set(w.countries.map((c) => c.code));
  const recs = holdElections(w, 1994, new Rng('e1994'), all);

  it('não há eleições antes de 1994 (mandato dos fundadores)', () => {
    const v = generateWorld('eleicoes-b');
    expect(holdElections(v, 1993, new Rng('x'), all)).toEqual([]);
  });
  it('em 1994 ainda ninguém cumpre a regra dos 10 anos: exceção dos fundadores', () => {
    const wrf = recs.find((r) => r.office === 'entidade:WRF')!;
    expect(wrf).toBeDefined();
    expect(wrf.note).toMatch(/fundadores/);
    expect(wrf.candidates.length).toBeGreaterThanOrEqual(2);
  });
  it('um quarto dos clubes vai a votos e os presidentes às vezes mudam', () => {
    const clubs = recs.filter((r) => r.office.startsWith('clube:'));
    expect(clubs.length).toBe(w.clubs.length / 4);
    const changed = clubs.filter((r) => !r.candidates.find((c) => c.personId === r.winner)?.incumbent).length / clubs.length;
    expect(changed).toBeGreaterThan(0.15);
    expect(changed).toBeLessThan(0.5);
  });
  it('o clube e a federação passam a apontar para quem ganhou', () => {
    for (const r of recs) {
      const pres = w.presidents.find((p) => p.office === r.office)!;
      expect(pres.name).toBe(r.winnerName);
      if (r.office.startsWith('clube:')) expect(w.clubs.find((c) => `clube:${c.id}` === r.office)!.presidentId).toBe(pres.id);
      if (r.office.startsWith('federacao:')) expect(w.federations.find((f) => `federacao:${f.country}` === r.office)!.presidentId).toBe(pres.id);
    }
  });
  it('nas entidades, no máximo 2 mandatos seguidos', () => {
    const office = 'entidade:WRF';
    const pres = w.presidents.find((p) => p.office === office)!;
    pres.terms = 2;
    const next = holdElections(w, 1998, new Rng('e1998'), all).find((r) => r.office === office)!;
    expect(next.candidates.some((c) => c.incumbent)).toBe(false);
    expect(w.presidents.find((p) => p.office === office)!.id).not.toBe(pres.id);
  });
});
