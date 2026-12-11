import type { BodyPart, RestartType, Side } from './types';

export type TouchKind = 'pass' | 'shot' | 'cross' | 'header' | 'clear' | 'control' | 'deflect' | 'throw' | 'dribble' | 'tackle';

export interface TouchRec {
  pid: string;
  side: Side;
  part: BodyPart;
  kind: TouchKind;
  /** O toque dá a entender intenção (falso só nos desvios involuntários). */
  deliberate: boolean;
  /** Já contado como passe certo (estatística). */
  counted?: boolean;
  x: number; y: number; z: number;
  /** Velocidade da bola logo a seguir ao toque (m/s). */
  v?: number;
  t: number;
  /** Distância da bola à linha de golo adversária no momento do toque. */
  distToGoal: number;
  /** Se este toque é a execução de uma bola parada. */
  setPiece: RestartType | null;
}

export type GoalKind = 'baixa' | 'alta';

export interface GoalTruth {
  valid: boolean;
  scoringSide: Side;
  ownGoal: boolean;
  reason: string;
  /** Toque que decide a validade. */
  decisive: TouchRec | null;
  /** Para remates com o pé: distância à linha de golo no remate menos a profundidade da zona de cabeça (positivo = zona de remate). */
  lineMargin: number | null;
  /** A cabeçada ou remate veio diretamente de uma bola parada. */
  directFrom: RestartType | null;
}

/** A linha de terço pertence à zona de remate. */
export const inShootingZone = (distToGoal: number, headZone = 40) => distToGoal >= headZone;

/**
 * Validade de um golo segundo a Lei 10 (versão 1.3):
 * - cabeça só vale na baliza baixa (também diretamente de canto ou livre);
 * - pé só vale na baliza alta e com a bola na zona de remate;
 * - desvio involuntário de um defensor: conta o toque do atacante;
 * - toque intencional de um defensor: autogolo, válido em qualquer baliza e com qualquer parte do corpo.
 */
export function evaluateGoal(history: readonly TouchRec[], defendingSide: Side, kind: GoalKind, headZone = 40): GoalTruth {
  const attackingSide = (1 - defendingSide) as Side;
  const base = { scoringSide: attackingSide, ownGoal: false, lineMargin: null, directFrom: null } as const;
  if (history.length === 0) return { ...base, valid: false, reason: 'sem_toque', decisive: null };

  // Ignorar desvios involuntários: procurar o último toque intencional.
  let i = history.length - 1;
  while (i >= 0 && !history[i].deliberate) i--;
  if (i < 0) return { ...base, valid: false, reason: 'sem_toque_intencional', decisive: history[history.length - 1] };
  const d = history[i];

  if (d.side === defendingSide) {
    return { ...base, valid: true, ownGoal: true, reason: 'autogolo', decisive: d };
  }

  const prev = i > 0 ? history[i - 1] : null;
  const directFrom = prev && prev.setPiece && prev.pid !== d.pid ? prev.setPiece : null;
  const out = (valid: boolean, reason: string, extra: Partial<GoalTruth> = {}): GoalTruth =>
    ({ ...base, valid, reason, decisive: d, directFrom, ...extra });

  if (d.kind === 'throw') return out(false, 'direto_de_lancamento');
  if (d.part === 'mao') return out(false, 'mao_do_atacante');
  if (d.part === 'cabeca') {
    return kind === 'baixa' ? out(true, 'cabeca_baliza_baixa') : out(false, 'cabeca_por_cima_da_barra');
  }
  if (d.part === 'pe') {
    const margin = d.distToGoal - headZone;
    if (kind === 'baixa') return out(false, 'pe_na_baliza_baixa', { lineMargin: margin });
    if (d.setPiece === 'corner') return out(false, 'direto_de_canto', { lineMargin: margin });
    if (!inShootingZone(d.distToGoal, headZone)) return out(false, 'pe_na_zona_de_cabeca', { lineMargin: margin });
    return out(true, d.setPiece === 'penalty' ? 'penalti' : 'pe_baliza_alta', { lineMargin: margin });
  }
  return out(false, 'outra_parte_do_corpo');
}
