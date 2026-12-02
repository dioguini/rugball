import { describe, expect, it } from 'vitest';
import { generateWorld, validateWorld } from '../src/index';

describe('geração do mundo de 1990', () => {
  const w = generateWorld('teste');
  it('cumpre as regras dos documentos', () => {
    expect(validateWorld(w)).toEqual([]);
  });
  it('tem 18 países, 936 clubes e 23 400 jogadores', () => {
    expect(w.countries).toHaveLength(18);
    expect(w.clubs).toHaveLength(936);
    expect(w.players).toHaveLength(936 * 25);
  });
  it('é determinístico', () => {
    const b = generateWorld('teste');
    expect(b.clubs.map((c) => c.name)).toEqual(w.clubs.map((c) => c.name));
    expect(b.players[500]).toEqual(w.players[500]);
  });
});
