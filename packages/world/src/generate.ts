import { generateCoach, generatePlayer, Rng, STYLES, type CoachDef, type PlayerDef, type Pos, type StyleName } from '../../engine/src/index';
import { clamp } from '../../engine/src/math';
import { COUNTRIES, type CityDef, type CountryDef, type Culture } from './data/countries';
import { CLUB_VOCAB, COLORS, FORBIDDEN_CLUB_WORDS, SYMBOLS } from './data/clubs';
import { FORBIDDEN_NAMES, NAMES } from './data/names';
import { currencyFor } from './data/currencies';
import { expectedRevenue } from './finance';

export type Tier = 'platinum' | 'silver' | 'bronze';
export type ClubSize = 'grande' | 'medio' | 'pequeno';

export interface Looks { skin: number; hair: 'preto' | 'castanho' | 'louro' | 'ruivo' | 'grisalho'; beard: boolean; }
export interface WorldPlayer extends PlayerDef {
  nationality: string;
  birthDate: string;
  clubId: string;
  hidden: { potencial: number; empenho: number; propensao: number };
  tendencies: string[];
  looks: Looks;
  salaryEUR: number;
  contractUntil: number;
  /** Jogos de paragem que passam para a época seguinte (999 = fim de carreira). */
  carryOut?: number;
  /** Empréstimo de um formado de um clube da Silver ou da Platinum a um clube da Bronze. */
  loanFrom?: string;
  draftSeason?: number;
  /** Ano da geração de ouro da academia a que pertence (fica no clube, não vai emprestado). */
  golden?: number;
}
export interface WorldCoach extends CoachDef { nationality: string; birthDate: string; clubId: string | null; reputation: number; traits: string[]; /** Ano em que deixou o último clube. */ leftClub?: number; /** Reformado: já não volta a treinar. */ retired?: boolean;
  /** Como lhe correu cada estilo (pontos por jogo acima do esperado, com esquecimento); ver adapt.ts. */
  memory?: Partial<Record<StyleName, number>>; }
export interface ClubStaff { adjunto: number; preparadorFisico: number; diagnostico: number; recuperacao: number; }
export interface Club {
  id: string; country: string; name: string; short: string; city: string; lat: number; lon: number; founded: number;
  colors: { primary: string; secondary: string; names: [string, string] }; symbol: string;
  size: ClubSize; members: number; fans: number;
  stadium: {
    name: string; capacity: number; covered: boolean;
    /** Empréstimo das obras (prestação anual até ao ano indicado) e histórico das obras. */
    loan?: { annualEUR: number; until: number }; works?: { year: number; from: number; to: number; costEUR: number }[];
  };
  tier: Tier; budgetEUR: number; budgetLocal: number; currency: string; academy: number; staff: ClubStaff;
  presidentId: string; coachId: string; rivals: string[];
  /** Reservas de tesouraria em euros (negativas = dívida). */
  cash?: number;
  /** Receita da última época (sem vendas de jogadores), para os orçamentos seguintes. */
  lastRevenue?: { year: number; tier: Tier; eur: number };
  /** Épocas seguidas acima do limite salarial ou com dívidas em atraso. */
  strikes?: number;
  /** Castigos financeiros em vigor: proibição de inscrever até à época indicada, pontos a descontar na época seguinte. */
  sanctions?: { banUntil?: number; points?: number };
  /** Pensões por exclusão (lesão na cabeça de nível 5): 50% do último salário durante 8 anos. */
  pensions?: { pid: string; amountEUR: number; until: number }[];
  /** Investidor: injeção anual (euros do primeiro ano) entre as épocas indicadas. */
  investor?: { name: string; from: number; until: number; injectionEUR: number };
  /** Política do presidente: multiplicador do orçamento de mercado e obras (0,6 a 1,6); ver adapt.ts. */
  policy?: { president: string; spend: number };
  /** Crise financeira: corte nos patrocínios entre as épocas indicadas e a dívida que a revelou. */
  crisis?: { kind: 'gestao' | 'populista'; from: number; until: number; sponsorCut: number; debtEUR: number };
  /** Sócios por idades, em faixas de 5 anos (0–4, …, 100+); `members` é o total (ver supporters.ts). */
  memberAges?: number[];
  /** Sócio n.º 1: o sócio mais antigo, com nome; quando morre, o número passa ao seguinte. */
  member1?: { name: string; birthYear: number; since: number };
  /** Adeptos de base (os de 1990) e prestígio desportivo (atual e de 1990), que puxa pelos adeptos e patrocínios. */
  fansBase?: number; prestige?: number; prestige0?: number;
  /** Contrato de patrocínio: valor anual em euros de 1990 (corrigido pela inflação) e última época do contrato. */
  sponsor?: { value: number; until: number };
  /**
   * Instalações compradas com as reservas (ver investments.ts): centro de treinos (0 a 99) e conforto do estádio
   * (0 a 5: bancadas cobertas, camarotes, restauração), que sobe o preço médio do bilhete.
   */
  facilities?: { training: number; comfort: number };
  /** Fundação do clube: fatia da receita doada às causas do calendário (ver kits.ts) no ano indicado. */
  foundation?: { year: number; eur: number };
}
export interface Referee {
  id: string; name: string; nationality: string; birthDate: string;
  role: 'arbitro' | 'assistente' | 'var'; category: Tier; estilo: number;
  attrs: Record<string, number>;
  hidden: { integridade: number };
}
export interface President {
  id: string; name: string; nationality: string; birthDate: string; personality: 'ambicioso' | 'prudente' | 'populista'; office: string; hidden: { propensao: number };
  /** Mandatos seguidos, início do mandato, ano em que saiu do cargo e de onde veio. */
  terms?: number; since?: number; leftOffice?: number; background?: string;
}
export interface Federation { country: string; name: string; presidentId: string; refereeAssociation: { name: string; presidentId: string }; cash?: number; }
export interface Entity { code: string; name: string; presidentId: string; }
export interface RetiredPlayer { id: string; name: string; nationality: string; birthDate: string; pos: string; lastClub: string; season: number; reason: string; }
export interface World {
  seed: string; season: number;
  retired?: RetiredPlayer[];
  /** Selecionador de cada país. */
  nationalCoaches?: Record<string, string>;
  /** Palmarés: campeões, vencedores das competições continentais e dos torneios de seleções. */
  honours?: { year: number; competition: string; winner: string; runnerUp?: string }[];
  /** Prémios das seleções por receber pelas federações (entram nas contas da época seguinte). */
  pendingFed?: Record<string, number>;
  /** Júri dos prémios anuais. */
  journalists?: import('./awards').Journalist[];
  /** Prémios anuais: vencedores por ano. */
  awards?: { year: number; scope: string; award: string; winner: string; name: string; club: string }[];
  /** Classificação final da época anterior por país (qualificação para as competições continentais). */
  /** Memória tática do mundo: confrontos entre estilos e modas por país (ver adapt.ts). */
  tactics?: import('./adapt').TacticsMemory;
  lastStandings?: Record<string, { platinum: string[]; silver: string[] }>;
  /** Transferências do defeso que entram nas contas da época seguinte. */
  pendingLedgers?: Record<string, { tickets: number; transfersIn: number; transfersOut: number; fines: number; homeGames: number; attendance: number }>;
  countries: Omit<CountryDef, 'cities'>[];
  entities: Entity[]; federations: Federation[];
  clubs: Club[]; players: WorldPlayer[]; coaches: WorldCoach[]; referees: Referee[]; presidents: President[];
  /** Investidores, crises e gerações de ouro, por ordem. */
  events?: import('./events').WorldEvent[];
}

export const SQUAD: Pos[] = ['G', 'G', 'G', 'G', 'G', 'L', 'L', 'L', 'L', 'M', 'M', 'M', 'M', 'M', 'P', 'P', 'P', 'E', 'E', 'E', 'E', 'C', 'C', 'C', 'C'];
const TIER_LEVEL: Record<Tier, number> = { platinum: 0, silver: -6, bronze: -12 };
const TENDENCIES: Record<Pos, string[]> = {
  G: ['defende recuado', 'ganha as bolas no ar', 'sai a jogar', 'marca de perto'],
  L: ['sobe pela linha', 'cruza cedo', 'defende recuado', 'pressiona alto'],
  M: ['arrisca o passe vertical', 'segura a bola', 'pressiona alto', 'remata de longe'],
  P: ['remata de longe', 'procura o livre', 'segura a bola', 'arrisca o passe vertical'],
  E: ['procura a linha', 'corta para dentro', 'cruza cedo', 'pressiona alto'],
  C: ['procura o cabeceamento', 'ataca o primeiro poste', 'segura a bola de costas', 'pressiona alto'],
};

const cultureOf = (rng: Rng, c: CountryDef): Culture => {
  for (const [cu, w] of c.extraCultures ?? []) if (rng.chance(w)) return cu;
  return c.culture;
};

export function personName(rng: Rng, culture: Culture): string {
  const pool = NAMES[culture];
  for (let i = 0; i < 20; i++) {
    const n = `${rng.pick(pool.first)} ${rng.pick(pool.last)}`;
    if (!FORBIDDEN_NAMES.has(n)) return n;
  }
  return `${rng.pick(pool.first)} ${rng.pick(pool.last)}-${rng.pick(pool.last)}`;
}

function birthDate(rng: Rng, season: number, age: number): string {
  const y = season - age, m = rng.int(1, 12), d = rng.int(1, 28);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function clubName(rng: Rng, culture: Culture, used: Set<string>): { name: string; core: string; stadium: string } {
  const v = CLUB_VOCAB[culture];
  for (let tries = 0; tries < 500; tries++) {
    let core: string;
    if (v.gendered) {
      const [noun, g] = rng.pick(v.gendered.a);
      const [m, f] = rng.pick(v.gendered.b);
      core = `${noun} ${g === 'm' ? m : f}`;
    } else {
      const a = rng.pick(v.core.a), b = rng.pick(v.core.b);
      core = v.core.join === 'compound' ? a + b : `${a} ${b}`;
    }
    if (used.has(core)) continue;
    const name = rng.pick(v.types).replace('{X}', core);
    if (FORBIDDEN_CLUB_WORDS.some((w) => name.toLowerCase().includes(w.toLowerCase()))) continue;
    used.add(core);
    return { name, core, stadium: rng.pick(v.stadium).replace('{X}', core) };
  }
  throw new Error(`Sem nomes de clube disponíveis para ${culture}`);
}

function shortCode(core: string, used: Set<string>): string {
  const letters = core.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();
  const words = core.split(' ');
  const cands = [
    words.length > 1 ? (words[0].slice(0, 2) + words[1][0]) : letters.slice(0, 3),
    letters.slice(0, 2) + letters.slice(-1), letters[0] + letters.slice(2, 4), letters.slice(0, 3),
  ].map((s) => s.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3));
  for (const c of cands) if (c.length === 3 && !used.has(c)) { used.add(c); return c; }
  for (let i = 0; i < 26 * 26; i++) {
    const c = letters[0] + String.fromCharCode(65 + Math.floor(i / 26)) + String.fromCharCode(65 + (i % 26));
    if (!used.has(c)) { used.add(c); return c; }
  }
  throw new Error('Sem códigos curtos');
}

/** Distribui n clubes pelas cidades em proporção a população^0,45 (pelo menos 1 e no máximo 8 por cidade). */
function allocateClubs(rng: Rng, cities: CityDef[], n: number): CityDef[] {
  const w = cities.map((c) => c.pop ** 0.45);
  const total = w.reduce((a, b) => a + b, 0);
  const counts = cities.map(() => 1);
  let left = n - cities.length;
  const quota = w.map((x) => (x / total) * left);
  quota.forEach((q, i) => { const k = Math.floor(q); counts[i] += k; left -= k; });
  for (let i = 0; i < counts.length; i++) if (counts[i] > 8) { left += counts[i] - 8; counts[i] = 8; }
  while (left > 0) { const i = rng.weighted(w.map((x, j) => (counts[j] < 8 ? x : 0))); counts[i]++; left--; }
  const out: CityDef[] = [];
  cities.forEach((c, i) => { for (let k = 0; k < counts[i]; k++) out.push(c); });
  return out;
}

function foreignNationality(rng: Rng, country: CountryDef): string {
  const pool = COUNTRIES.filter((c) => c.code !== country.code);
  const weights = pool.map((c) => (c.continental === country.continental ? 3 : 1) + (c.code === 'US' ? 2 : 0) + (c.continental === 'ERU' ? 0.5 : 0));
  return pool[rng.weighted(weights)].code;
}

function looks(rng: Rng, nationality: string, age: number): Looks {
  const c = COUNTRIES.find((x) => x.code === nationality)!;
  const latin = ['BR', 'MX', 'AR', 'PY', 'PT', 'ES', 'IT', 'FR', 'US'].includes(c.code);
  const nordic = ['NO', 'SE', 'DK', 'FI', 'GB-SCT'].includes(c.code);
  const skin = clamp(Math.round(rng.normal(latin ? 3 : nordic ? 1 : 2, latin ? 1.6 : 1.1)), 1, 6);
  const hairs: Looks['hair'][] = nordic ? ['louro', 'castanho', 'louro', 'ruivo'] : skin >= 4 ? ['preto', 'preto', 'castanho'] : ['castanho', 'preto', 'louro'];
  return { skin, hair: age > 33 && rng.chance(0.2) ? 'grisalho' : rng.pick(hairs), beard: rng.chance(0.4) };
}

function tierLevelOf(c: Club) { return TIER_LEVEL[c.tier] + (c.size === 'grande' ? 2 : c.size === 'pequeno' ? -2 : 0); }

function overall(p: PlayerDef): number {
  const keys: Record<Pos, (keyof PlayerDef['attrs'])[]> = {
    G: ['impulsao', 'cabeceamento', 'posicionamento', 'forca'], L: ['velocidade', 'resistencia', 'cruzamento', 'desarme'],
    M: ['passe', 'desarme', 'resistencia', 'visao', 'potencia_de_remate'], P: ['potencia_de_remate', 'precisao_de_pontape', 'compostura'],
    E: ['velocidade', 'aceleracao', 'drible', 'cruzamento'], C: ['cabeceamento', 'impulsao', 'forca', 'posicionamento'],
  };
  const k = keys[p.pos];
  return Math.round(k.reduce((s, a) => s + p.attrs[a], 0) / k.length);
}
export { overall };

export function generateWorld(seed = 'rugball-1990', season = 1990): World {
  const root = new Rng(seed);
  const world: World = { seed, season, countries: [], entities: [], federations: [], clubs: [], players: [], coaches: [], referees: [], presidents: [] };
  let pid = 0;
  const id = (p: string) => `${p}${(++pid).toString(36)}`;
  const president = (rng: Rng, nationality: string, culture: Culture, office: string): President => {
    const pr: President = {
      id: id('pr'), name: personName(rng, culture), nationality, birthDate: birthDate(rng, season, rng.int(42, 70)),
      personality: rng.pick(['ambicioso', 'prudente', 'populista'] as const), office, hidden: { propensao: Math.round(clamp(rng.normal(25, 15), 0, 99)) },
    };
    world.presidents.push(pr);
    return pr;
  };

  for (const country of COUNTRIES) {
    const rng = root.fork(country.code);
    const { cities, ...meta } = country;
    world.countries.push(meta);

    // Clubes: 52 por país, distribuídos pelas cidades.
    const usedNames = new Set<string>(), usedShort = new Set<string>();
    const homes = allocateClubs(rng, cities, 52);
    const maxPop = Math.max(...cities.map((c) => c.pop));
    const clubs: Club[] = homes.map((city) => {
      const culture = cultureOf(rng, country);
      const nm = clubName(rng, culture, usedNames);
      const popScore = Math.log10(city.pop + 10) / Math.log10(maxPop + 10);
      const sizeScore = popScore + rng.normal(0, 0.25);
      const size: ClubSize = 'pequeno';
      const [c1, c2] = (() => { const a = rng.pick(COLORS); let b = rng.pick(COLORS); while (b[0] === a[0]) b = rng.pick(COLORS); return [a, b]; })();
      const club: Club = {
        id: `${country.code}-${shortCode(nm.core, usedShort)}`, country: country.code, name: nm.name, short: '', city: city.name, lat: city.lat, lon: city.lon,
        founded: season, colors: { primary: c1[1], secondary: c2[1], names: [c1[0], c2[0]] }, symbol: rng.pick(SYMBOLS),
        size, members: 0, fans: 0, stadium: { name: nm.stadium, capacity: 0, covered: rng.chance(0.1) },
        tier: 'bronze', budgetEUR: 0, budgetLocal: 0, currency: '', academy: 0, staff: { adjunto: 0, preparadorFisico: 0, diagnostico: 0, recuperacao: 0 },
        presidentId: '', coachId: '', rivals: [],
      };
      club.short = club.id.split('-').pop()!;
      (club as Club & { _score: number })._score = sizeScore;
      return club;
    });
    // Divisões de 1990: os 16 maiores na Platinum, os 16 seguintes na Silver, os outros 20 na Bronze.
    // Dimensão por posição no país: 6 grandes, 16 médios, 30 pequenos.
    const ranked = [...clubs].sort((a, b) => (b as any)._score - (a as any)._score);
    ranked.forEach((c, i) => {
      c.size = i < 6 ? 'grande' : i < 22 ? 'medio' : 'pequeno';
      c.tier = i < 16 ? 'platinum' : i < 32 ? 'silver' : 'bronze';
      delete (c as any)._score;
    });
    for (const c of clubs) {
      const sizeMult = c.size === 'grande' ? 2.2 : c.size === 'medio' ? 1 : 0.6;
      const tierBase = c.tier === 'platinum' ? 12e6 : c.tier === 'silver' ? 4e6 : 1.2e6;
      c.budgetEUR = Math.round(tierBase * sizeMult * country.economy ** 0.9 * Math.exp(rng.normal(0, 0.25)) / 1000) * 1000;
      const fx = currencyFor(country.code, season);
      c.budgetLocal = Math.round(c.budgetEUR * fx.perEUR);
      c.currency = fx.code;
      c.cash = Math.round(c.budgetEUR * 0.2);
      c.members = Math.round((c.size === 'grande' ? rng.range(30e3, 120e3) : c.size === 'medio' ? rng.range(8e3, 30e3) : rng.range(1e3, 8e3)) * Math.sqrt(country.economy));
      c.fans = Math.round(c.members * rng.range(6, 14));
      c.stadium.capacity = Math.round((c.size === 'grande' ? rng.range(28e3, 60e3) : c.size === 'medio' ? rng.range(10e3, 28e3) : rng.range(2.5e3, 10e3)) / 100) * 100;
      // Na Platinum, pelo menos 20 000 lugares sentados.
      if (c.tier === 'platinum' && c.stadium.capacity < 20000) c.stadium.capacity = Math.round(rng.range(20e3, 24e3) / 100) * 100;
      const inv = () => Math.round(clamp(rng.normal(c.tier === 'platinum' ? 68 : c.tier === 'silver' ? 58 : 48, 9) + (c.size === 'grande' ? 5 : 0), 20, 95));
      c.academy = inv();
      c.staff = { adjunto: inv(), preparadorFisico: inv(), diagnostico: inv(), recuperacao: inv() };
      c.rivals = clubs.filter((o) => o !== c && o.city === c.city).map((o) => o.id);
      c.presidentId = president(rng, country.code, country.culture, c.id).id;
    }
    world.clubs.push(...clubs);

    // Treinadores e plantéis.
    for (const c of clubs) {
      const styles = Object.keys(STYLES) as StyleName[];
      const style = styles[rng.weighted(styles.map((s) => (s === 'equilibrio' ? 2.2 : 1)))];
      const base = generateCoach(rng, id('co'), style);
      const lvl = TIER_LEVEL[c.tier] / 2;
      const coach: WorldCoach = {
        ...base, name: personName(rng, country.culture),
        preparacao_tatica: Math.round(clamp(base.preparacao_tatica + lvl, 20, 99)), leitura_de_jogo: Math.round(clamp(base.leitura_de_jogo + lvl, 20, 99)),
        nationality: country.code, birthDate: birthDate(rng, season, rng.int(36, 62)), clubId: c.id,
        reputation: Math.round(clamp(rng.normal(c.tier === 'platinum' ? 60 : c.tier === 'silver' ? 45 : 32, 10), 5, 95)),
        traits: [rng.pick(['calmo', 'explosivo', 'irónico', 'paternal', 'polémico'])],
      };
      world.coaches.push(coach);
      c.coachId = coach.id;

      let foreign = 0;
      SQUAD.forEach((pos, k) => {
        const age = Math.round(clamp(rng.normal(25.5, 4), 18, 35));
        let nationality = country.code;
        if (foreign < 7 && rng.chance(0.12)) { nationality = foreignNationality(rng, country); foreign++; }
        const natCountry = COUNTRIES.find((x) => x.code === nationality)!;
        const p = generatePlayer(rng, pos, id('pl'), k + 2, tierLevelOf(c));
        const ov = overall(p);
        const growth = age < 24 ? rng.range(3, 18) * (24 - age) / 6 : rng.range(0, 3);
        const wp: WorldPlayer = {
          ...p, name: personName(rng, cultureOf(rng, natCountry)), nationality, birthDate: birthDate(rng, season, age), clubId: c.id,
          hidden: {
            potencial: Math.round(clamp(ov + growth, ov, 99)),
            empenho: Math.round(clamp(rng.normal(60, 15), 5, 99)),
            propensao: Math.round(clamp(rng.normal(25, 15), 0, 99)),
          },
          tendencies: [...new Set([rng.pick(TENDENCIES[pos]), rng.pick(TENDENCIES[pos]), ...(rng.chance(0.4) ? [rng.pick(TENDENCIES[pos])] : [])])],
          looks: looks(rng, nationality, age),
          salaryEUR: 0, contractUntil: season + rng.int(1, 4),
        };
        world.players.push(wp);
      });
      // Massa salarial: cerca de 55% da receita esperada (o orçamento gerado tem ruído), repartida pela qualidade.
      const squad = world.players.filter((p) => p.clubId === c.id);
      const weights = squad.map((p) => Math.exp((overall(p) - 60) / 9));
      const wsum = weights.reduce((a, b) => a + b, 0);
      const bill = 0.55 * Math.min(c.budgetEUR, expectedRevenue(c, season));
      squad.forEach((p, i) => { p.salaryEUR = Math.round((bill * weights[i]) / wsum / 100) * 100; });
    }

    // Árbitros da associação nacional: 40 árbitros, 80 assistentes, 20 videoárbitros.
    const refs: Referee[] = [];
    const mk = (role: Referee['role']): Referee => {
      const a = () => Math.round(clamp(rng.normal(66, 9), 30, 97));
      const attrs: Record<string, number> = role === 'arbitro' ? { leitura: a(), posicionamento: a(), conhecimento: a(), criterio: a(), gestao: a(), condicao: a(), pressao: a() }
        : role === 'assistente' ? { percecao: a(), posicionamento: a(), condicao: a(), pressao: a() }
        : { analise: a(), conhecimento: a(), pressao: a() };
      return {
        id: id('rf'), name: personName(rng, country.culture), nationality: country.code, birthDate: birthDate(rng, season, rng.int(26, 48)),
        role, category: 'bronze', estilo: Math.round(clamp(rng.normal(0.5, 0.2), 0, 1) * 100) / 100, attrs,
        hidden: { integridade: Math.round(clamp(rng.normal(80, 12), 10, 99)) },
      };
    };
    const roles: [Referee['role'], number, number, number][] = [['arbitro', 40, 14, 12], ['assistente', 80, 28, 24], ['var', 20, 8, 6]];
    for (const [role, total, plat, silv] of roles) {
      const list = Array.from({ length: total }, () => mk(role));
      const score = (r: Referee) => Object.values(r.attrs).reduce((s, v) => s + v, 0) / Object.values(r.attrs).length;
      list.sort((x, y) => score(y) - score(x)).forEach((r, i) => { r.category = i < plat ? 'platinum' : i < plat + silv ? 'silver' : 'bronze'; });
      refs.push(...list);
    }
    world.referees.push(...refs);

    world.federations.push({
      country: country.code, name: `Federação de Rugball de ${country.name}`,
      presidentId: president(rng, country.code, country.culture, `federacao:${country.code}`).id,
      refereeAssociation: { name: `Associação de Árbitros de ${country.name}`, presidentId: president(rng, country.code, country.culture, `arbitros:${country.code}`).id },
    });
  }

  const ent: [string, string][] = [
    ['WRF', 'World Rugball Federation'], ['RLB', 'Rugball Laws Board'], ['IRRF', 'International Rugball Referees Federation'],
    ['RAC', 'Rugball Arbitration Court'], ['ERU', 'European Rugball Union'], ['ARC', 'American Rugball Confederation'], ['RIAS', 'Rugball International Academy School'],
  ];
  const erng = root.fork('entidades');
  for (const [code, name] of ent) {
    const home = code === 'ARC' ? erng.pick(COUNTRIES.filter((c) => c.continental === 'ARC')) : code === 'ERU' ? erng.pick(COUNTRIES.filter((c) => c.continental === 'ERU')) : erng.pick(COUNTRIES);
    world.entities.push({ code, name, presidentId: president(erng, home.code, home.culture, `entidade:${code}`).id });
  }
  return world;
}
