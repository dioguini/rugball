export type Side = 0 | 1;
export type Pos = 'G' | 'L' | 'M' | 'P' | 'E' | 'C';
export type StyleName = 'equilibrio' | 'bombardeiro' | 'canhao' | 'carrossel' | 'cofre' | 'muralha';
export type Trait = 'lider' | 'reservado' | 'extrovertido' | 'temperamental' | 'profissional';

export interface Attributes {
  velocidade: number; aceleracao: number; resistencia: number; forca: number; impulsao: number;
  agilidade: number; equilibrio: number; robustez: number;
  cabeceamento: number; potencia_de_remate: number; precisao_de_pontape: number; passe: number;
  cruzamento: number; controlo: number; drible: number; desarme: number; lancamento: number;
  posicionamento: number; visao: number; compostura: number; disciplina: number;
}

export interface PlayerDef {
  id: string;
  name: string;
  number: number;
  pos: Pos;
  heightCm: number;
  weightKg: number;
  foot: 'direito' | 'esquerdo' | 'ambidestro';
  attrs: Attributes;
  traits: Trait[];
}

export interface CoachDef {
  id: string; name: string; style: StyleName;
  preparacao_tatica: number; leitura_de_jogo: number; adaptabilidade: number; gestao_fisica: number; disciplina: number;
}

export interface TeamDef {
  id: string; name: string; short: string;
  colors: { primary: string; secondary: string };
  coach: CoachDef;
  /** 20 jogadores: os 11 primeiros são titulares, na ordem da formação do estilo. */
  players: PlayerDef[];
}

export interface RefereeAttrs {
  leitura: number; posicionamento: number; conhecimento: number; criterio: number;
  gestao: number; condicao: number; pressao: number;
}
export interface RefereeDef { id: string; name: string; attrs: RefereeAttrs; /** 0 permissivo .. 1 rigoroso */ estilo: number; }
export interface AssistantDef { id: string; name: string; attrs: { percecao: number; posicionamento: number; condicao: number; pressao: number }; }
export interface VarDef { id: string; name: string; attrs: { analise: number; conhecimento: number; pressao: number }; }
export interface OfficialsDef { referee: RefereeDef; assistants: [AssistantDef, AssistantDef]; fourth: RefereeDef; var: VarDef; }

export interface Weather {
  covered: boolean;
  tempC: number;
  humidity: number;
  precipMmH: number;
  windKmh: number;
  /** Direção para onde o vento sopra, em graus no referencial do campo (0 = +x). */
  windToDeg: number;
}

export interface MatchSetup {
  seed: string | number;
  home: TeamDef;
  away: TeamDef;
  officials: OfficialsDef;
  weather: Weather;
  knockout: boolean;
  /** 0..1: importância do jogo (pressão). */
  importance: number;
  derby: boolean;
  recordTracking: boolean;
  /** Regista decisões, posses e golos para aprender o valor de cada zona do campo (scripts/learn-xt.ts). */
  recordLearning?: boolean;
  /** Segunda mão de uma eliminatória: golos da primeira mão [desta equipa da casa, desta equipa de fora]. */
  aggregate?: [number, number];
}

export type BodyPart = 'pe' | 'cabeca' | 'peito' | 'coxa' | 'mao';
export type RestartType = 'kickoff' | 'throw_in' | 'corner' | 'goal_kick' | 'free_kick' | 'penalty' | 'drop_ball';
