import { describe, expect, it } from 'vitest';
import { beauty, ensureJournalists, generateWorld, matchRating } from '../src/index';
import { memberFee, PLATINUM_MIN_SEATS, stadiumWorks } from '../src/finance';
import type { SeasonResult } from '../src/season';

const stats = (o: Partial<Record<string, number>> = {}) => ({
  goals: 0, shots: 0, headers: 0, passes: 10, passesOk: 4, tackles: 8, fouls: 0, touches: 20, lineSaves: 0, assists: 0, seconds: 1800, ...o,
});
const noCards = { yellow: 0, blue: 0, red: 0 };

describe('nota dos jogos', () => {
  it('um jogo normal fica perto de 6,5 e um hat-trick bem acima', () => {
    const normal = matchRating(stats({ goals: 1 }), 'C', noCards, 2, 2);
    const hat = matchRating(stats({ goals: 3, assists: 1 }), 'C', noCards, 4, 1);
    expect(normal).toBeGreaterThan(5.5); expect(normal).toBeLessThan(7.5);
    expect(hat).toBeGreaterThan(8);
  });
  it('um guardião com várias defesas na linha tem nota alta', () => {
    expect(matchRating(stats({ lineSaves: 3 }), 'G', noCards, 1, 1)).toBeGreaterThan(8);
  });
  it('um vermelho baixa a nota', () => {
    expect(matchRating(stats(), 'L', { yellow: 0, blue: 0, red: 1 }, 1, 2)).toBeLessThan(5.5);
  });
});

describe('golo mais bonito', () => {
  it('um remate de 52 m ao ângulo é mais bonito do que um de 41 m ao centro', () => {
    const g = (distance: number, goalY: number, goalZ: number) => ({ pid: 'x', club: 'c', kind: 'alta', part: 'pe', ownGoal: false, clock: 0, period: 1, distance, speed: 32, goalY, goalZ });
    expect(beauty(g(52, 3.4, 6.5))).toBeGreaterThan(beauty(g(41, 0.2, 3)));
  });
});

describe('júri', () => {
  it('6 jornalistas por país, de jornais diferentes', () => {
    const w = generateWorld('juri');
    const j = ensureJournalists(w);
    expect(j).toHaveLength(18 * 6);
    const pt = j.filter((x) => x.country === 'PT');
    expect(new Set(pt.map((x) => x.outlet)).size).toBe(6);
  });
});

describe('estádios e sócios', () => {
  const w = generateWorld('estadios');
  it('todos os clubes da Platinum começam com pelo menos 20 000 lugares', () => {
    expect(w.clubs.filter((c) => c.tier === 'platinum').every((c) => c.stadium.capacity >= PLATINUM_MIN_SEATS)).toBe(true);
  });
  it('quem sobe sem 20 000 lugares faz obras uma vez; se voltar a subir, já não precisa', () => {
    const c = w.clubs.filter((x) => x.tier === 'silver').sort((a, b) => a.stadium.capacity - b.stadium.capacity)[0];
    expect(c.stadium.capacity).toBeLessThan(PLATINUM_MIN_SEATS);
    const res = { movements: [{ club: c.id, country: c.country, from: 'silver', to: 'platinum', reason: 'subida' }] } as unknown as SeasonResult;
    const works = stadiumWorks(w, res, 1991);
    expect(works).toHaveLength(1);
    expect(c.stadium.capacity).toBeGreaterThanOrEqual(PLATINUM_MIN_SEATS);
    expect(c.stadium.loan!.until).toBe(1991 + 25);
    expect(stadiumWorks(w, res, 1995)).toHaveLength(0);
  });
  it('a quota de sócio é maior na Platinum do que na Bronze', () => {
    const p = w.clubs.find((x) => x.country === 'PT' && x.tier === 'platinum')!;
    const b = w.clubs.find((x) => x.country === 'PT' && x.tier === 'bronze')!;
    expect(memberFee(p, 1990)).toBeGreaterThan(memberFee(b, 1990));
  });
});
