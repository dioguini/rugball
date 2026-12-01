import { describe, expect, it } from 'vitest';
import { evaluateGoal, type TouchRec } from '../src/laws';

const t = (o: Partial<TouchRec>): TouchRec => ({
  pid: 'a', side: 0, part: 'pe', kind: 'shot', deliberate: true, x: 0, y: 0, z: 0, t: 0, distToGoal: 45, setPiece: null, ...o,
});

describe('Lei 10 — validade do golo', () => {
  it('cabeça só vale na baliza baixa', () => {
    expect(evaluateGoal([t({ part: 'cabeca', kind: 'header', distToGoal: 8 })], 1, 'baixa').valid).toBe(true);
    expect(evaluateGoal([t({ part: 'cabeca', kind: 'header', distToGoal: 8 })], 1, 'alta').valid).toBe(false);
  });
  it('cabeçada diretamente de canto vale na baliza baixa', () => {
    const h = [t({ pid: 'k', setPiece: 'corner', kind: 'cross' }), t({ pid: 'c', part: 'cabeca', kind: 'header', distToGoal: 6 })];
    const g = evaluateGoal(h, 1, 'baixa');
    expect(g.valid).toBe(true);
    expect(g.directFrom).toBe('corner');
  });
  it('pé só vale na baliza alta e na zona de remate (a linha de terço pertence à zona de remate)', () => {
    expect(evaluateGoal([t({ distToGoal: 40 })], 1, 'alta').valid).toBe(true);
    expect(evaluateGoal([t({ distToGoal: 39.9 })], 1, 'alta').valid).toBe(false);
    expect(evaluateGoal([t({ distToGoal: 40 })], 1, 'baixa').valid).toBe(false);
  });
  it('golo direto de canto não vale', () => {
    expect(evaluateGoal([t({ setPiece: 'corner', kind: 'cross', distToGoal: 0 })], 1, 'alta').valid).toBe(false);
  });
  it('penálti vale na baliza alta', () => {
    const g = evaluateGoal([t({ setPiece: 'penalty', distToGoal: 40 })], 1, 'alta');
    expect(g.valid && g.reason === 'penalti').toBe(true);
  });
  it('desvio involuntário num defensor: conta o toque do atacante', () => {
    const header = [t({ part: 'cabeca', kind: 'header', distToGoal: 7 }), t({ pid: 'd', side: 1, kind: 'deflect', deliberate: false })];
    expect(evaluateGoal(header, 1, 'baixa')).toMatchObject({ valid: true, ownGoal: false });
    const footInHeadZone = [t({ distToGoal: 20 }), t({ pid: 'd', side: 1, kind: 'deflect', deliberate: false })];
    expect(evaluateGoal(footInHeadZone, 1, 'alta').valid).toBe(false);
  });
  it('toque intencional de um defensor é autogolo, com qualquer parte do corpo, incluindo a mão', () => {
    for (const part of ['pe', 'cabeca', 'peito', 'mao'] as const) {
      const g = evaluateGoal([t({ distToGoal: 20 }), t({ pid: 'd', side: 1, part, kind: 'clear' })], 1, 'baixa');
      expect(g).toMatchObject({ valid: true, ownGoal: true, scoringSide: 0 });
    }
  });
  it('outras partes do corpo do atacante não valem', () => {
    expect(evaluateGoal([t({ part: 'peito', kind: 'control', distToGoal: 5 })], 1, 'baixa').valid).toBe(false);
  });
  it('não se marca diretamente de lançamento lateral', () => {
    expect(evaluateGoal([t({ part: 'mao', kind: 'throw', setPiece: 'throw_in' })], 1, 'baixa').valid).toBe(false);
  });
});
