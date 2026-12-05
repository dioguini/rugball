/**
 * Equipamentos dos clubes: principal, secundário e de causa.
 * Funções puras a partir da semente e do clube: não gastam números do gerador do mundo, por isso não mudam a história.
 * Regra de ouro: as duas equipas e a arbitragem nunca se confundem, também para quem não distingue o vermelho do verde.
 */
import { Rng } from '../../engine/src/index';
import { COUNTRIES, type Culture } from './data/countries';
import type { Club } from './generate';

export type KitPattern = 'liso' | 'riscas' | 'aros' | 'metades' | 'faixa' | 'ombros';
export type KitKind = 'principal' | 'secundario' | 'causa';
export interface Kit {
  kind: KitKind;
  shirt: string; trim: string; pattern: KitPattern;
  shorts: string; socks: string;
  /** Cor dos números e do patrocinador (branco ou quase preto, a que mais contrasta com a camisola). */
  ink: string;
  /** Nome no peito: o patrocinador, ou a mensagem da causa nos jogos de causa. */
  chest: string; chestSmall?: string;
}
export interface ClubKits { principal: Kit; secundario: Kit; causa: Kit; sponsor: { name: string; sector: string } }

// ───────────── cores ─────────────

const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const unlin = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
type V3 = [number, number, number];
const mul = (m: number[], v: V3): V3 => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
// Simulação de daltonismo (Machado, Oliveira e Fernandes, 2009), severidade total, em RGB linear.
const DEUTAN = [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881];
const PROTAN = [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998];
function lab(l: V3): V3 {
  const [x, y, z] = mul([0.4124, 0.3576, 0.1805, 0.2126, 0.7152, 0.0722, 0.0193, 0.1192, 0.9505], l.map((c) => Math.min(1, Math.max(0, c))) as V3);
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const fx = f(x / 0.95047), fy = f(y), fz = f(z / 1.08883);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
const dE = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** Diferença entre duas cores para quem vê normalmente e para os dois daltonismos mais comuns (a pior das três). */
export function colorDistance(a: string, b: string): number {
  const la = hexRgb(a).map(lin) as V3, lb = hexRgb(b).map(lin) as V3;
  return Math.min(dE(lab(la), lab(lb)), dE(lab(mul(DEUTAN, la)), lab(mul(DEUTAN, lb))), dE(lab(mul(PROTAN, la)), lab(mul(PROTAN, lb))));
}
const luminance = (h: string) => { const [r, g, b] = hexRgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
/** Branco ou quase preto, o que mais contrasta com a cor dada. */
export const inkOn = (bg: string) => (luminance(bg) > 0.33 ? '#111111' : '#ffffff');
void unlin;

/** Cores que ocupam uma parte grande da camisola (é por estas que se distinguem as equipas). */
export function dominantColors(k: Kit): string[] {
  return k.pattern === 'riscas' || k.pattern === 'aros' || k.pattern === 'metades' ? [k.shirt, k.trim] : [k.shirt];
}
/** Quão diferentes são dois equipamentos: a menor diferença entre as cores dominantes das camisolas. */
export function kitDistance(a: Kit, b: Kit): number {
  let d = Infinity;
  for (const x of dominantColors(a)) for (const y of dominantColors(b)) d = Math.min(d, colorDistance(x, y));
  return d;
}
/** Abaixo disto, as camisolas confundem-se. */
export const CLASH = 38;

const WHITE = '#f8fafc', DARK = '#111827';
const PALETTE: string[] = [
  '#1d4ed8', '#dc2626', '#15803d', '#facc15', WHITE, DARK, '#f97316', '#7f1d1d', '#38bdf8', '#6d28d9', '#ca8a04', '#6b7280', '#14532d', '#1e3a8a', '#db2777', '#78350f',
  '#0f766e', '#a3e635', '#e5e7eb', '#fda4af',
];

// ───────────── causas ─────────────

export type CauseCode = 'cancro' | 'racismo' | 'paz' | 'fome' | 'saude_masculina';
/** Causas sem política: dia do ano (mês, dia) e mensagem no peito em cada cultura. Joga-se com o equipamento de causa na semana (segunda a domingo) desse dia. */
export const CAUSES: { code: CauseCode; name: string; month: number; day: number; ribbon: string; text: Record<Culture, string> }[] = [
  { code: 'cancro', name: 'Luta contra o cancro', month: 2, day: 4, ribbon: '#a78bfa', text: {
    pt: 'Contra o cancro', br: 'Contra o câncer', es: 'Contra el cáncer', latam: 'Contra el cáncer', fr: 'Contre le cancer', it: 'Contro il cancro', de: 'Gegen Krebs',
    en: 'Fight cancer', gb: 'Fight cancer', sco: 'Fight cancer', wls: 'Yn erbyn canser', no: 'Mot kreft', sv: 'Mot cancer', da: 'Mod kræft', fi: 'Syöpää vastaan' } },
  { code: 'racismo', name: 'Não ao racismo', month: 3, day: 21, ribbon: '#f5f5f4', text: {
    pt: 'Não ao racismo', br: 'Não ao racismo', es: 'No al racismo', latam: 'No al racismo', fr: 'Non au racisme', it: 'No al razzismo', de: 'Nein zu Rassismus',
    en: 'No to racism', gb: 'No to racism', sco: 'No to racism', wls: 'Na i hiliaeth', no: 'Nei til rasisme', sv: 'Nej till rasism', da: 'Nej til racisme', fi: 'Ei rasismille' } },
  { code: 'paz', name: 'Paz no mundo', month: 9, day: 21, ribbon: '#7dd3fc', text: {
    pt: 'Paz no mundo', br: 'Paz no mundo', es: 'Paz en el mundo', latam: 'Paz en el mundo', fr: 'Paix dans le monde', it: 'Pace nel mondo', de: 'Frieden für die Welt',
    en: 'World peace', gb: 'World peace', sco: 'World peace', wls: 'Heddwch yn y byd', no: 'Fred i verden', sv: 'Fred i världen', da: 'Fred i verden', fi: 'Rauhaa maailmaan' } },
  { code: 'fome', name: 'Luta contra a fome', month: 10, day: 16, ribbon: '#fbbf24', text: {
    pt: 'Contra a fome', br: 'Contra a fome', es: 'Contra el hambre', latam: 'Contra el hambre', fr: 'Contre la faim', it: 'Contro la fame', de: 'Gegen den Hunger',
    en: 'End hunger', gb: 'End hunger', sco: 'End hunger', wls: 'Yn erbyn newyn', no: 'Mot sult', sv: 'Mot hunger', da: 'Mod sult', fi: 'Nälkää vastaan' } },
  // Bigodes de novembro: os jogadores deixam crescer o bigode (dia internacional do homem, 19 de novembro).
  { code: 'saude_masculina', name: 'Saúde masculina (bigodes de novembro)', month: 11, day: 19, ribbon: '#60a5fa', text: {
    pt: 'Saúde masculina', br: 'Saúde masculina', es: 'Salud masculina', latam: 'Salud masculina', fr: 'Santé masculine', it: 'Salute maschile', de: 'Männergesundheit',
    en: "Men's health", gb: "Men's health", sco: "Men's health", wls: 'Iechyd dynion', no: 'Menns helse', sv: 'Mäns hälsa', da: 'Mænds sundhed', fi: 'Miesten terveys' } },
];

/** A causa da semana do jogo (segunda a domingo), se houver. Data no formato AAAA-MM-DD. */
export function causeOn(date: string): (typeof CAUSES)[number] | undefined {
  const d = new Date(`${date}T12:00:00Z`);
  const monday = new Date(d); monday.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  for (const c of CAUSES) {
    for (const y of [d.getUTCFullYear() - 1, d.getUTCFullYear(), d.getUTCFullYear() + 1]) {
      const cd = new Date(Date.UTC(y, c.month - 1, c.day, 12));
      const diff = (cd.getTime() - monday.getTime()) / 864e5;
      if (diff >= 0 && diff < 7) return c;
    }
  }
  return undefined;
}

// ───────────── patrocinadores ─────────────

const STEM_A = ['Lor', 'Vel', 'Tar', 'Quen', 'Brim', 'Cal', 'Dor', 'Fen', 'Gar', 'Hal', 'Ister', 'Jor', 'Kel', 'Mar', 'Nor', 'Ost', 'Pel', 'Rov', 'Sal', 'Tem', 'Ul', 'Var', 'Zen', 'Ald', 'Brev', 'Cor', 'Del', 'Elv', 'Fal', 'Grav', 'Orm', 'Tirr', 'Quil', 'Sev'];
const STEM_B = ['vexa', 'dia', 'mora', 'tix', 'lane', 'sora', 'quin', 'bro', 'rel', 'vant', 'dex', 'lio', 'mara', 'sel', 'tona', 'vir', 'zia', 'ndo', 'ssa', 'rix', 'veth', 'ton', 'aro', 'unda'];
/** Combinações que existem como marcas ou empresas reais: nunca se usam. */
const REAL = new Set(['nordex', 'corsa', 'dorel', 'calvir', 'halton', 'salton', 'corvel', 'tempora', 'deldia', 'marsel', 'maraton', 'vardex', 'zendesk', 'calton', 'garmara', 'galton', 'ulton', 'aldo', 'kelton', 'ostdia', 'norton', 'marton']);
const SECTORS: Record<Culture, string[]> = {
  pt: ['Seguros', 'Energia', 'Telecomunicações', 'Construções', 'Transportes', 'Alimentar', 'Tintas'],
  br: ['Seguros', 'Energia', 'Telecomunicações', 'Construtora', 'Transportes', 'Alimentos', 'Tintas'],
  es: ['Seguros', 'Energía', 'Telecomunicaciones', 'Construcciones', 'Transportes', 'Alimentación', 'Pinturas'],
  latam: ['Seguros', 'Energía', 'Telecomunicaciones', 'Constructora', 'Transportes', 'Alimentos', 'Pinturas'],
  fr: ['Assurances', 'Énergie', 'Télécom', 'Bâtiment', 'Transports', 'Alimentation', 'Peintures'],
  it: ['Assicurazioni', 'Energia', 'Telecomunicazioni', 'Costruzioni', 'Trasporti', 'Alimentari', 'Vernici'],
  de: ['Versicherungen', 'Energie', 'Netze', 'Bau', 'Logistik', 'Lebensmittel', 'Farben'],
  en: ['Insurance', 'Energy', 'Telecom', 'Construction', 'Logistics', 'Foods', 'Paints'],
  gb: ['Insurance', 'Energy', 'Telecom', 'Building', 'Logistics', 'Foods', 'Paints'],
  sco: ['Insurance', 'Energy', 'Telecom', 'Building', 'Logistics', 'Foods', 'Paints'],
  wls: ['Insurance', 'Energy', 'Telecom', 'Building', 'Logistics', 'Foods', 'Paints'],
  no: ['Forsikring', 'Energi', 'Telekom', 'Bygg', 'Logistikk', 'Mat', 'Maling'],
  sv: ['Försäkring', 'Energi', 'Telekom', 'Bygg', 'Logistik', 'Livs', 'Färg'],
  da: ['Forsikring', 'Energi', 'Telekom', 'Byg', 'Logistik', 'Fødevarer', 'Maling'],
  fi: ['Vakuutus', 'Energia', 'Tietoliikenne', 'Rakennus', 'Logistiikka', 'Elintarvike', 'Maalit'],
};
const cultureOf = (country: string): Culture => COUNTRIES.find((c) => c.code === country)?.culture ?? 'en';

/** Patrocinador inventado do clube para o contrato em vigor (muda quando muda o contrato, a não ser que renove). */
export function sponsorOf(seed: string, club: Club): { name: string; sector: string } {
  // Cada contrato tem a sua marca; metade das vezes renova com a mesma (a do contrato anterior).
  let until = club.sponsor?.until ?? 1990;
  while (until > 1990 && new Rng(`${seed}:patrocinador:${club.id}:${until}`).chance(0.5)) until -= 3;
  const rng = new Rng(`${seed}:patrocinador:${club.id}:marca:${until}`);
  let name = '';
  for (let i = 0; i < 20 && (!name || REAL.has(name.toLowerCase())); i++) name = rng.pick(STEM_A) + rng.pick(STEM_B);
  return { name, sector: rng.pick(SECTORS[cultureOf(club.country)]) };
}

// ───────────── equipamentos do clube ─────────────

function finish(kind: KitKind, shirt: string, trim: string, pattern: KitPattern, shorts: string, socks: string, chest: string, chestSmall?: string): Kit {
  // Números e marca: a cor que mais contrasta com a camisola (nas riscas e metades, com as duas cores).
  const ink = [inkOn(shirt), '#ffffff', '#111111'].sort((a, b) => Math.min(colorDistance(b, shirt), pattern === 'liso' ? 999 : colorDistance(b, trim)) - Math.min(colorDistance(a, shirt), pattern === 'liso' ? 999 : colorDistance(a, trim)))[0];
  return { kind, shirt, trim, pattern, shorts, socks, ink, chest, chestSmall };
}

/** Os três equipamentos de um clube (o principal nas cores do clube). */
const kitCache = new Map<string, ClubKits>();
export function clubKits(seed: string, club: Club): ClubKits {
  const key = `${seed}:${club.id}:${club.colors.primary}:${club.colors.secondary}:${club.sponsor?.until ?? 0}`;
  const hit = kitCache.get(key); if (hit) return hit;
  const out = makeKits(seed, club); kitCache.set(key, out); return out;
}
function makeKits(seed: string, club: Club): ClubKits {
  const rng = new Rng(`${seed}:equipamentos:${club.id}`);
  const sponsor = sponsorOf(seed, club);
  const p = club.colors.primary, s = club.colors.secondary;
  const pattern = rng.pick<KitPattern>(['liso', 'liso', 'liso', 'liso', 'riscas', 'riscas', 'aros', 'metades', 'faixa', 'faixa', 'ombros', 'ombros', 'ombros']);
  const principal = finish('principal', p, s, pattern, rng.chance(0.55) ? s : p, rng.chance(0.5) ? p : s, sponsor.name.toUpperCase(), sponsor.sector);

  // Secundário: muito diferente do principal. Preferência: cores trocadas, branco, escuro; senão a cor da paleta mais afastada.
  const prefs: string[] = rng.chance(0.5) ? [s, WHITE, DARK] : rng.chance(0.6) ? [WHITE, s, DARK] : [DARK, s, WHITE];
  const tryShirt = (c: string) => Math.min(colorDistance(c, p), pattern === 'liso' || pattern === 'faixa' || pattern === 'ombros' ? 999 : colorDistance(c, s));
  let sec = prefs.find((c) => tryShirt(c) >= 55) ?? [...PALETTE].sort((a, b) => tryShirt(b) - tryShirt(a))[0];
  const secTrim = colorDistance(p, sec) >= 30 ? p : colorDistance(s, sec) >= 30 ? s : inkOn(sec);
  const secPattern = rng.pick<KitPattern>(['liso', 'liso', 'faixa', 'ombros']);
  const secundario = finish('secundario', sec, secTrim, secPattern, rng.chance(0.6) ? sec : secTrim, sec, sponsor.name.toUpperCase(), sponsor.sector);

  // Causa: uma terceira cor, longe das outras duas, com o debrum na cor do clube.
  const far = (c: string) => Math.min(kitDistance({ ...principal, shirt: c, trim: c }, principal), kitDistance({ ...secundario, shirt: c, trim: c }, secundario));
  const ranked = PALETTE.filter((c) => c !== p && c !== sec).sort((a, b) => far(b) - far(a));
  const cau = ranked[rng.int(0, Math.min(2, ranked.length - 1))];
  const cauTrim = colorDistance(p, cau) >= 30 ? p : inkOn(cau);
  const causa = finish('causa', cau, cauTrim, rng.chance(0.5) ? 'liso' : 'ombros', cau, cauTrim, sponsor.name.toUpperCase(), sponsor.sector);
  return { principal, secundario, causa, sponsor };
}

// ───────────── escolha para um jogo ─────────────

/** Equipamentos da arbitragem (o árbitro e os assistentes vestem o mesmo). */
export const REFEREE_KITS: { name: string; shirt: string }[] = [
  { name: 'preto', shirt: '#151515' }, { name: 'amarelo-fluorescente', shirt: '#d4f000' }, { name: 'verde-lima', shirt: '#4ade80' },
  { name: 'rosa', shirt: '#ff5fa2' }, { name: 'azul-claro', shirt: '#4fc3f7' }, { name: 'laranja', shirt: '#ff9800' }, { name: 'cinzento', shirt: '#8a8f98' }, { name: 'roxo', shirt: '#7c3aed' },
];

export interface MatchKits {
  home: Kit; away: Kit; referee: { name: string; shirt: string; shorts: string };
  cause?: { code: CauseCode; name: string; ribbon: string; text: [string, string] };
  /** Diferença entre as camisolas das duas equipas e a menor entre a arbitragem e as equipas. */
  distance: number; refereeDistance: number;
}

/**
 * Equipamentos de um jogo: a casa veste o principal (o de causa na semana de uma causa); o visitante veste o primeiro dos seus
 * que não se confunda; se nenhum servir, a casa muda também. Na semana de uma causa, o peito leva a mensagem da causa
 * em vez do patrocinador. A arbitragem veste a cor mais afastada das duas equipas.
 */
export function chooseKits(seed: string, home: Club, away: Club, date: string): MatchKits {
  const kh = clubKits(seed, home), ka = clubKits(seed, away);
  const cause = causeOn(date);
  const order = (k: ClubKits): Kit[] => (cause ? [k.causa, k.principal, k.secundario] : [k.principal, k.secundario, k.causa]);
  const oh = order(kh), oa = order(ka);
  let best: { h: Kit; a: Kit; d: number } | undefined;
  outer: for (const h of oh) {
    for (const a of oa) {
      const d = kitDistance(h, a);
      if (d >= CLASH) { best = { h, a, d }; break outer; }
      if (!best || d > best.d) best = { h, a, d };
    }
  }
  const withCause = (k: Kit, c: Club): Kit => (cause ? { ...k, chest: cause.text[cultureOf(c.country)].toUpperCase(), chestSmall: undefined } : k);
  const homeKit = withCause(best!.h, home), awayKit = withCause(best!.a, away);
  const refDist = (r: string) => Math.min(...[...dominantColors(homeKit), ...dominantColors(awayKit)].map((c) => colorDistance(r, c)));
  const ref = [...REFEREE_KITS].sort((a, b) => refDist(b.shirt) - refDist(a.shirt))[0];
  return {
    home: homeKit, away: awayKit,
    referee: { ...ref, shorts: '#151515' },
    cause: cause && { code: cause.code, name: cause.name, ribbon: cause.ribbon, text: [cause.text[cultureOf(home.country)], cause.text[cultureOf(away.country)]] },
    distance: best!.d, refereeDistance: refDist(ref.shirt),
  };
}
