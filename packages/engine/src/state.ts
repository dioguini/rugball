import type { Ball } from './ball';
import type { TouchRec } from './laws';
import type { BodyPart, PlayerDef, Pos, RestartType, Side } from './types';

export type Status = 'pitch' | 'bench' | 'sinbin' | 'off' | 'leaving';

export interface PlayerStats { goals: number; shots: number; headers: number; passes: number; passesOk: number; tackles: number; fouls: number; touches: number; lineSaves: number; assists: number; seconds: number; }

export interface PlayerState {
  def: PlayerDef;
  side: Side;
  pos: Pos;
  /** Índice do lugar na formação (0..10) para quem está em campo. */
  slot: number;
  x: number; y: number; vx: number; vy: number;
  status: Status;
  stamina: number;
  yellow: number; blue: number;
  sinbinLeft: number;
  vmax: number; acc: number; kickMax: number;
  /** Alcance de cabeça sem salto e com salto (altura de contacto), em metros. */
  standReach: number; contact: number;
  tx: number; ty: number; want: number;
  nextDecision: number;
  celebrateUntil: number;
  lockUntil: number;
  /** Ação de condução em curso (alvo para onde leva a bola). */
  dribbleTo: { x: number; y: number } | null;
  /** Desde quando segura a bola parado (para não ficar com ela sem fazer nada). */
  holdSince?: number | null;
  stats: PlayerStats;
}

export type OfficialRole = 'ref' | 'ar1' | 'ar2' | 'fourth';
export interface OfficialState {
  role: OfficialRole; name: string;
  x: number; y: number; vx: number; vy: number;
  vmax: number; acc: number; stamina: number;
  tx: number; ty: number;
}

export type Phase = 'setup' | 'live' | 'celebration' | 'review' | 'break' | 'end';

export interface Restart {
  type: RestartType;
  side: Side;
  x: number; y: number;
  taker: PlayerState | null;
  createdAt: number;
  minWait: number;
  maxWait: number;
  lineout?: { files: [PlayerState[], PlayerState[]]; inward: number };
  /** Golo anulado ou falha: motivo, para o relato. */
  note?: string;
}

export interface MatchEvent {
  t: number; clock: number; period: number;
  type: string;
  side?: Side; pid?: string; pid2?: string;
  data?: Record<string, unknown>;
}

export type DecisionCategory = 'falta' | 'cartao' | 'fora_de_jogo' | 'golo' | 'penalti' | 'vermelho' | 'lancamento' | 'festejo';
export interface Decision {
  t: number; clock: number; period: number;
  category: DecisionCategory;
  by: 'ref' | 'ar1' | 'ar2';
  truth: string; call: string;
  correct: boolean;
  /** Afeta um golo, um penálti ou um vermelho. */
  decisive: boolean;
  varReviewed: boolean;
  finalCall: string;
  finalCorrect: boolean;
  side?: Side; pid?: string;
}

export interface GoalRecord {
  side: Side; pid: string; kind: 'baixa' | 'alta'; part: BodyPart; ownGoal: boolean;
  clock: number; period: number; t: number; reason: string; distance: number; directFrom: RestartType | null;
  /** Velocidade da bola no remate (m/s), altura e afastamento ao centro da baliza ao entrar (m). */
  speed?: number; goalZ?: number; goalY?: number;
  /** Quem deu o golo e como (passe ou cruzamento). */
  assist?: { pid: string; kind: string };
  /** Toques seguidos do marcador antes do remate (jogada individual). */
  solo?: number;
}

export interface LineSaveRecord { side: Side; pid: string; shooter: string; clock: number; period: number; speed: number; part: BodyPart; }
export interface PlayerMatchLine { pid: string; side: Side; pos: Pos; stats: PlayerStats; }

export interface OffsideSnapshot { side: Side; t: number; margins: Map<PlayerState, number>; lineX: number; }

export interface Incident {
  kind: 'falta' | 'tatica' | 'ocasiao' | 'mao' | 'limpo';
  severity: 0 | 1 | 2 | 3;
  offender: PlayerState; victim: PlayerState | null;
  x: number; y: number; t: number;
  /** 0..1: quão evidente é o lance (para o VAR). */
  obvious: number;
  inBox: boolean;
  causedConcussion: boolean;
}

export interface Tracking {
  hz: number;
  bodies: { id: string; side: number; number: number; pos: string; name: string }[];
  /** Por frame: [bx, by, bz] em dm, depois x,y de cada corpo em dm. */
  frames: number[][];
  /** Por frame: [clock em décimas, período, golos casa, golos fora, fase]. */
  meta: number[][];
}

export interface TeamStats { possession: number; shots: number; shotsHigh: number; headers: number; crosses: number; passes: number; passesOk: number; fouls: number; corners: number; throwIns: number; offsides: number; }

export interface MatchResult {
  seed: string;
  home: string; away: string;
  score: [number, number];
  shootout: [number, number] | null;
  goals: GoalRecord[];
  lineSaves: LineSaveRecord[];
  /** Estatísticas de quem jogou. */
  players: PlayerMatchLine[];
  events: MatchEvent[];
  decisions: Decision[];
  stats: [TeamStats, TeamStats];
  cards: { yellow: [number, number]; blue: [number, number]; red: [number, number] };
  realSeconds: number;
  usefulSeconds: number;
  tracking?: Tracking;
  learn?: { dec: number[][]; touch: number[][]; goal: number[][] };
}

export type { Ball, TouchRec };
