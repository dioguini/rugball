import { Rng } from './rng';
import { clamp } from './math';
import { formationSlots } from './tactics';
import type { Attributes, CoachDef, OfficialsDef, PlayerDef, Pos, StyleName, TeamDef, Trait, Weather } from './types';

const ATTRS: (keyof Attributes)[] = [
  'velocidade', 'aceleracao', 'resistencia', 'forca', 'impulsao', 'agilidade', 'equilibrio', 'robustez',
  'cabeceamento', 'potencia_de_remate', 'precisao_de_pontape', 'passe', 'cruzamento', 'controlo', 'drible',
  'desarme', 'lancamento', 'posicionamento', 'visao', 'compostura', 'disciplina',
];

export const KEY_ATTRS: Record<Pos, (keyof Attributes)[]> = {
  G: ['impulsao', 'cabeceamento', 'posicionamento', 'forca'],
  L: ['velocidade', 'resistencia', 'cruzamento', 'desarme'],
  M: ['passe', 'desarme', 'resistencia', 'visao', 'potencia_de_remate'],
  P: ['potencia_de_remate', 'precisao_de_pontape', 'compostura'],
  E: ['velocidade', 'aceleracao', 'drible', 'cruzamento'],
  C: ['cabeceamento', 'impulsao', 'forca', 'posicionamento'],
};

const BODY: Record<Pos, { h: number; bmi: number }> = {
  C: { h: 192, bmi: 25.0 }, G: { h: 188, bmi: 24.5 }, P: { h: 181, bmi: 24.0 },
  M: { h: 180, bmi: 23.5 }, L: { h: 178, bmi: 23.0 }, E: { h: 175, bmi: 22.5 },
};

const FIRST = ['Tiago', 'Rui', 'Duarte', 'Hugo', 'Nuno', 'Bruno', 'Vasco', 'Gonçalo', 'Martim', 'Rodrigo', 'Afonso', 'Diogo',
  'Filipe', 'Simão', 'Henrique', 'Tomás', 'Lourenço', 'Salvador', 'Gaspar', 'Leonel', 'Ivo', 'Aurélio', 'Raul', 'Telmo'];
const LAST = ['Valente', 'Arruda', 'Bettencourt', 'Coutinho', 'Falcão', 'Galvão', 'Medeiros', 'Quintela', 'Rebelo', 'Sarmento',
  'Teixeira', 'Varela', 'Amaral', 'Barreto', 'Calado', 'Dantas', 'Esteves', 'Fontes', 'Gouveia', 'Leitão', 'Morais', 'Pacheco', 'Seixas', 'Vilela'];
const TRAITS: Trait[] = ['lider', 'reservado', 'extrovertido', 'temperamental', 'profissional'];

function name(rng: Rng): string { return `${rng.pick(FIRST)} ${rng.pick(LAST)}`; }

/** level: 0 = Platinum, -6 = Silver, -12 = Bronze (desvio aplicado a todas as capacidades). */
export function generatePlayer(rng: Rng, pos: Pos, id: string, number: number, level = 0): PlayerDef {
  const body = BODY[pos];
  const heightCm = Math.round(clamp(rng.normal(body.h, 5), 165, 206));
  const bmi = rng.normal(body.bmi, 1.2);
  const weightKg = Math.round(bmi * (heightCm / 100) ** 2);
  const keys = KEY_ATTRS[pos];
  const attrs = {} as Attributes;
  for (const a of ATTRS) {
    const mean = keys.includes(a) ? rng.range(70, 80) : rng.range(45, 55);
    attrs[a] = rng.normal(mean + level, 8);
  }
  const dB = bmi - body.bmi, dH = heightCm - body.h;
  attrs.forca += 3 * dB; attrs.velocidade -= 2 * dB; attrs.aceleracao -= 2 * dB; attrs.agilidade -= 2 * dB; attrs.resistencia -= dB;
  attrs.agilidade -= 0.5 * dH; attrs.equilibrio -= 0.3 * dH;
  if (rng.chance(0.05)) attrs[rng.pick(keys)] = rng.range(90, 97);
  if (rng.chance(0.005)) { attrs[keys[0]] = rng.range(91, 98); attrs[keys[1]] = rng.range(90, 97); }
  for (const a of ATTRS) attrs[a] = Math.round(clamp(attrs[a], 1, 99));
  const traits: Trait[] = [rng.pick(TRAITS)];
  if (rng.chance(0.4)) { const t = rng.pick(TRAITS); if (!traits.includes(t)) traits.push(t); }
  const r = rng.next();
  return {
    id, name: name(rng), number, pos, heightCm, weightKg,
    foot: r < 0.75 ? 'direito' : r < 0.97 ? 'esquerdo' : 'ambidestro',
    attrs, traits,
  };
}

export function generateCoach(rng: Rng, id: string, style: StyleName): CoachDef {
  const a = () => Math.round(clamp(rng.normal(66, 10), 20, 99));
  return { id, name: name(rng), style, preparacao_tatica: a(), leitura_de_jogo: a(), adaptabilidade: a(), gestao_fisica: a(), disciplina: a() };
}

const BENCH: Pos[] = ['G', 'G', 'L', 'M', 'M', 'P', 'E', 'C', 'C'];

export function generateTeam(rng: Rng, opts: { id: string; name: string; short: string; style: StyleName; colors: { primary: string; secondary: string }; level?: number }): TeamDef {
  const slots = formationSlots(opts.style);
  const players: PlayerDef[] = [];
  let num = 1;
  const nextNum = () => { num++; return num; };
  slots.forEach((s, i) => players.push(generatePlayer(rng, s.pos, `${opts.id}-p${i}`, nextNum(), opts.level ?? 0)));
  BENCH.forEach((pos, i) => players.push(generatePlayer(rng, pos, `${opts.id}-s${i}`, nextNum(), (opts.level ?? 0) - 3)));
  return { id: opts.id, name: opts.name, short: opts.short, colors: opts.colors, coach: generateCoach(rng, `${opts.id}-coach`, opts.style), players };
}

export function generateOfficials(rng: Rng, mean = 72): OfficialsDef {
  const a = () => Math.round(clamp(rng.normal(mean, 8), 30, 99));
  return {
    referee: { id: 'ref', name: name(rng), estilo: clamp(rng.normal(0.5, 0.2), 0, 1), attrs: { leitura: a(), posicionamento: a(), conhecimento: a(), criterio: a(), gestao: a(), condicao: a(), pressao: a() } },
    assistants: [
      { id: 'ar1', name: name(rng), attrs: { percecao: a(), posicionamento: a(), condicao: a(), pressao: a() } },
      { id: 'ar2', name: name(rng), attrs: { percecao: a(), posicionamento: a(), condicao: a(), pressao: a() } },
    ],
    fourth: { id: 'fourth', name: name(rng), estilo: 0.5, attrs: { leitura: a(), posicionamento: a(), conhecimento: a(), criterio: a(), gestao: a(), condicao: a(), pressao: a() } },
    var: { id: 'var', name: name(rng), attrs: { analise: a(), conhecimento: a(), pressao: a() } },
  };
}

export const NEUTRAL_WEATHER: Weather = { covered: false, tempC: 16, humidity: 65, precipMmH: 0, windKmh: 8, windToDeg: 0 };

export function randomWeather(rng: Rng): Weather {
  const rain = rng.chance(0.25) ? rng.range(0.3, 6) : 0;
  return {
    covered: rng.chance(0.1),
    tempC: Math.round(rng.normal(14, 7)),
    humidity: Math.round(clamp(rng.normal(70, 12), 30, 100)),
    precipMmH: Math.round(rain * 10) / 10,
    windKmh: Math.round(clamp(Math.abs(rng.normal(12, 9)), 0, 70)),
    windToDeg: Math.round(rng.range(0, 360)),
  };
}
