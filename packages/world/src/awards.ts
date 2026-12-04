import { Rng, type PlayerStats, type Pos } from '../../engine/src/index';
import { COUNTRIES, type Culture } from './data/countries';
import { personName, type Tier, type World } from './generate';
import type { Accounts } from './finance';
import type { MatchRecord, SeasonResult, TableRow } from './season';

/**
 * Prémios anuais (votados por jornalistas e pelas federações):
 * - globais: só contam as ligas Platinum de todos os países, em conjunto;
 * - nacionais: os mesmos prémios em cada liga de cada país.
 */
export type AwardCode = 'jogador' | 'defesa' | 'golo' | 'momento' | 'treinador' | 'gestao' | 'talento';
export const AWARD_NAMES: Record<AwardCode, string> = {
  jogador: 'Melhor jogador', defesa: 'Melhor defesa na linha de golo', golo: 'Golo mais bonito', momento: 'Golo ou defesa mais importante',
  treinador: 'Melhor treinador', gestao: 'Melhor gestão financeira', talento: 'Futuro talento',
};

/** Números de um jogador na liga, numa época. */
export interface PlayerSeason {
  club: string; league: string; pos: Pos; apps: number; seconds: number;
  goals: number; footGoals: number; assists: number; lineSaves: number; tackles: number; passes: number; passesOk: number; fouls: number;
  yellow: number; blue: number; red: number; ratingSum: number; rated: number;
}

export interface Journalist { id: string; name: string; country: string; outlet: string; homer: number; taste: 'golos' | 'jogo' | 'numeros'; }
export interface Finalist { id: string; name: string; club: string; points: number; detail?: string }
export interface AwardRec {
  award: AwardCode; name: string; scope: string; scopeName: string;
  winner: Finalist; finalists: Finalist[];
  jury: { journalists: number; federations: number };
}

// ───────── nota de cada jogo ─────────

/** Contribuição bruta de um jogador num jogo (golos, assistências, defesas na linha, disputas, passes, faltas, cartões, resultado). */
export function contribution(s: PlayerStats, pos: Pos, cards: { yellow: number; blue: number; red: number }, scored: number, conceded: number): number {
  let r = s.goals * (pos === 'C' || pos === 'P' ? 1 : 1.3) + s.assists * 0.6 + s.lineSaves * 0.8 + s.tackles * 0.02;
  r += s.passesOk * 0.04 - (s.passes - s.passesOk) * 0.01 - s.fouls * 0.12;
  r -= cards.yellow * 0.3 + cards.blue * 0.8 + cards.red * 1.5;
  r += scored > conceded ? 0.5 : scored < conceded ? -0.5 : 0;
  if (pos === 'G' || pos === 'L') r += 0.15 * (3 - conceded);
  return r;
}

/** Média e desvio da contribuição por posição (medidos em 120 jogos da Platinum), para a nota ser comparável entre posições. */
const POS_BASE: Record<Pos, [number, number]> = { G: [0.63, 0.97], L: [0.25, 0.68], M: [0.9, 0.79], E: [0.39, 0.73], C: [1.08, 1.39], P: [1.28, 1.04] };

/** Nota de 3 a 10 de um jogador num jogo: 6,5 é um jogo normal para a posição. */
export function matchRating(s: PlayerStats, pos: Pos, cards: { yellow: number; blue: number; red: number }, scored: number, conceded: number): number {
  const [m, sd] = POS_BASE[pos];
  const z = (contribution(s, pos, cards, scored, conceded) - m) / sd;
  // Quem jogou pouco tem uma nota mais perto da média.
  const f = Math.min(1, s.seconds / 1500);
  return Math.max(3, Math.min(10, 6.5 + 0.9 * z * f));
}

export function emptySeason(club: string, league: string, pos: Pos): PlayerSeason {
  return { club, league, pos, apps: 0, seconds: 0, goals: 0, footGoals: 0, assists: 0, lineSaves: 0, tackles: 0, passes: 0, passesOk: 0, fouls: 0, yellow: 0, blue: 0, red: 0, ratingSum: 0, rated: 0 };
}

// ───────── júri ─────────

const OUTLET: Partial<Record<Culture, { words: string[]; make: (w: string) => string[] }>> = {
  pt: { words: ['Tribuna', 'Gazeta', 'Correio', 'Eco', 'Folha', 'Crónica'], make: (w) => [`${w} Oval`, `${w} do Rugball`] },
  br: { words: ['Tribuna', 'Gazeta', 'Correio', 'Eco', 'Folha', 'Crônica'], make: (w) => [`${w} Oval`, `${w} do Rugball`] },
  es: { words: ['Crónica', 'Gaceta', 'Tribuna', 'Eco', 'Heraldo', 'Correo'], make: (w) => [`${w} Oval`, `${w} del Rugball`] },
  latam: { words: ['Crónica', 'Gaceta', 'Tribuna', 'Eco', 'Heraldo', 'Correo'], make: (w) => [`${w} Oval`, `${w} del Rugball`] },
  fr: { words: ['Tribune', 'Gazette', 'Écho', 'Courrier', 'Chronique', 'Journal'], make: (w) => [`${w} Ovale`, `${w} du Rugball`] },
  it: { words: ['Tribuna', 'Gazzetta', 'Eco', 'Corriere', 'Cronaca', 'Giornale'], make: (w) => [`${w} Ovale`, `${w} del Rugball`] },
  de: { words: ['Rundschau', 'Kurier', 'Echo', 'Tribüne', 'Anzeiger', 'Blatt'], make: (w) => [`Rugball-${w}`, `Oval-${w}`] },
  en: { words: ['Herald', 'Courier', 'Echo', 'Tribune', 'Chronicle', 'Gazette'], make: (w) => [`The Oval ${w}`, `Rugball ${w}`] },
  no: { words: ['tidende', 'posten', 'bladet', 'avisen'], make: (w) => [`Rugball${w}`, `Oval${w}`] },
  sv: { words: ['posten', 'bladet', 'tidningen', 'kuriren'], make: (w) => [`Rugball${w}`, `Oval${w}`] },
  da: { words: ['avisen', 'bladet', 'posten', 'tidende'], make: (w) => [`Rugball${w}`, `Oval${w}`] },
  fi: { words: ['Sanomat', 'Lehti', 'Uutiset', 'Viesti'], make: (w) => [`Rugball-${w}`, `Soikio-${w}`] },
};
const OUTLET_ALIAS: Partial<Record<Culture, Culture>> = { gb: 'en', sco: 'en', wls: 'en' };

/** Seis jornalistas por país, de jornais diferentes (criados uma vez e guardados no mundo). */
export function ensureJournalists(w: World): Journalist[] {
  if (w.journalists?.length) return w.journalists;
  const rng = new Rng(`${w.seed}:jornalistas`);
  const out: Journalist[] = [];
  for (const c of COUNTRIES) {
    const o = OUTLET[OUTLET_ALIAS[c.culture] ?? c.culture] ?? OUTLET.en!;
    const names = [...new Set(o.words.flatMap(o.make))];
    for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
    for (let i = 0; i < 6; i++) {
      out.push({
        id: `jor-${c.code}-${i + 1}`, name: personName(rng, c.culture), country: c.code, outlet: names[i % names.length],
        homer: Math.round(rng.range(0, 0.3) * 100) / 100, taste: rng.pick(['golos', 'jogo', 'numeros'] as const),
      });
    }
  }
  w.journalists = out;
  return out;
}

interface Cand { id: string; name: string; club: string; country: string; score: number; goals?: number; detail?: string }

/**
 * Votação: cada jornalista e cada federação escolhe 3 (5, 3 e 1 pontos). Os jornalistas valem 50% e as federações 50%.
 * Os jornalistas têm gostos e puxam um pouco pelos do seu país; as federações olham mais para os números.
 */
function vote(rng: Rng, cands: Cand[], journalists: Journalist[], federations: string[], global: boolean): Finalist[] {
  if (!cands.length) return [];
  const top = [...cands].sort((a, b) => b.score - a.score).slice(0, 12);
  const mean = top.reduce((s, c) => s + c.score, 0) / top.length;
  const sd = Math.sqrt(top.reduce((s, c) => s + (c.score - mean) ** 2, 0) / top.length) || 1;
  const pts = new Map(top.map((c) => [c.id, 0]));
  const ballot = (weight: number, noise: number, bias: (c: Cand) => number) => {
    const ranked = top.map((c) => ({ c, v: c.score + bias(c) * sd + rng.normal(0, noise * sd) })).sort((a, b) => b.v - a.v);
    [5, 3, 1].forEach((p, i) => { if (ranked[i]) pts.set(ranked[i].c.id, pts.get(ranked[i].c.id)! + p * weight); });
  };
  const jw = journalists.length ? 0.5 / journalists.length : 0, fw = federations.length ? 0.5 / federations.length : 0;
  for (const j of journalists) ballot(jw, 0.45, (c) => (global && c.country === j.country ? j.homer : 0) + (j.taste === 'golos' && c.goals ? 0.02 * c.goals : 0));
  for (const f of federations) ballot(fw, 0.25, (c) => (global && c.country === f ? 0.1 : 0));
  const total = [...pts.values()].reduce((a, b) => a + b, 0) || 1;
  return top.map((c) => ({ id: c.id, name: c.name, club: c.club, points: Math.round((1000 * pts.get(c.id)!) / total) / 10, detail: c.detail }))
    .sort((a, b) => b.points - a.points).slice(0, 3);
}

// ───────── importância e beleza ─────────

/** Fronteiras da tabela que contam (título, Europa/Américas, subida, descida) e o seu peso. */
const BOUNDARIES: Record<Tier, (n: number) => [number, number][]> = {
  platinum: (n) => [[0, 1], [1, 0.5], [n - 4, 0.8], [n - 3, 0.8]],
  silver: (n) => [[0, 0.4], [1, 0.9], [2, 0.6], [n - 4, 0.7]],
  bronze: () => [[0, 0.3], [2, 0.8]],
};

/** O que estava em jogo para cada clube no fim da época (0 a 1) e se uns pontos a menos mudavam a sua posição numa fronteira. */
function stakes(table: TableRow[], tier: Tier) {
  const pos = new Map(table.map((r, i) => [r.club, i]));
  const bnd = BOUNDARIES[tier](table.length);
  const f = (gap: number) => (gap <= 1 ? 1 : gap <= 3 ? 0.7 : gap <= 6 ? 0.35 : 0.05);
  return {
    stake: (club: string) => {
      const i = pos.get(club)!, p = table[i].pts;
      return Math.max(...bnd.map(([b, wt]) => wt * f(i <= b ? p - table[b + 1].pts : table[b].pts - p)));
    },
    /** Sem estes pontos, o clube ficava do outro lado de uma fronteira? */
    pivotal: (club: string, swing: number) => {
      const i = pos.get(club)!, p = table[i].pts;
      return bnd.some(([b]) => i <= b && p - swing <= table[b + 1].pts);
    },
  };
}

const minuteOf = (period: number, clock: number) => (period - 1) * 15 + clock / 60;
const late = (min: number) => 0.5 + 0.5 * Math.min(1, min / 30) ** 2;

type Moment = Cand & { kind: 'golo' | 'defesa' };

function moments(m: MatchRecord, st: ReturnType<typeof stakes>, name: (id: string) => string, nat: (id: string) => string): Moment[] {
  const out: Moment[] = [];
  const { home, away } = m.fixture;
  const goals = [...m.goals].sort((a, b) => minuteOf(a.period, a.clock) - minuteOf(b.period, b.clock));
  const final = { [home]: m.score[0], [away]: m.score[1] } as Record<string, number>;
  const run = { [home]: 0, [away]: 0 } as Record<string, number>;
  for (const g of goals) {
    const t = g.club, o = t === home ? away : home;
    run[t]++;
    let swing = 0;
    if (final[t] > final[o] && run[t] === final[o] + 1) swing = 2;
    else if (final[t] === final[o] && run[t] === final[t] && run[o] === final[t]) swing = 1;
    if (!swing || g.ownGoal || !g.pid) continue;
    const min = minuteOf(g.period, g.clock);
    const score = swing * late(min) * (0.3 + st.stake(t)) * (st.pivotal(t, swing) ? 2 : 1);
    out.push({ id: `${m.fixture.id}:g:${g.pid}:${Math.round(min * 60)}`, name: name(g.pid), club: t, country: nat(g.pid), score, kind: 'golo',
      detail: `golo aos ${Math.ceil(min)}' (${swing === 2 ? 'vitória' : 'empate'})` });
  }
  for (const s of m.saves ?? []) {
    const t = s.club, o = t === home ? away : home;
    const margin = final[t] - final[o];
    const swing = margin === 1 ? 2 : margin === 0 ? 1 : 0;
    if (!swing) continue;
    const min = minuteOf(s.period, s.clock);
    const score = swing * late(min) * (0.3 + st.stake(t)) * (st.pivotal(t, swing) ? 2 : 1) * 0.9;
    out.push({ id: `${m.fixture.id}:d:${s.pid}:${Math.round(min * 60)}`, name: name(s.pid), club: t, country: nat(s.pid), score, kind: 'defesa',
      detail: `defesa na linha aos ${Math.ceil(min)}' (${swing === 2 ? 'segurou a vitória' : 'segurou o empate'})` });
  }
  return out;
}

const GOAL_HALF = 7.32 / 2, BAR = 2.2, POSTS = 7;
/** Beleza de um golo: distância, força, colocação (ângulo e altura), livre direto, jogada individual. */
export function beauty(g: MatchRecord['goals'][number]): number {
  const y = (g.goalY ?? 0) / GOAL_HALF, sp = g.speed ?? 0, d = g.distance ?? 0;
  let b: number;
  if (g.part === 'pe') b = 0.05 * (d - 30) + 0.04 * (sp - 24) + 0.5 * y + 0.4 * Math.max(0, ((g.goalZ ?? BAR) - BAR) / (POSTS - BAR));
  else b = 0.07 * (Math.min(d, 30) - 6) + 0.04 * (sp - 13) + 0.5 * y + (g.assistKind === 'cross' ? 0.1 : 0);
  if (g.directFrom === 'free_kick' && g.part === 'pe') b += 0.3;
  if ((g.solo ?? 1) >= 2) b += 0.25 * Math.min(3, (g.solo ?? 1) - 1);
  return b;
}

// ───────── prémios de uma época ─────────

export function seasonAwards(w: World, res: SeasonResult, accounts: Accounts[]): AwardRec[] {
  const journalists = ensureJournalists(w);
  const rng = new Rng(`${w.seed}:premios:${res.season}`);
  const pl = new Map(w.players.map((p) => [p.id, p]));
  const ret = new Map((w.retired ?? []).map((p) => [p.id, p]));
  const name = (id: string) => pl.get(id)?.name ?? ret.get(id)?.name ?? id;
  const nat = (id: string) => pl.get(id)?.nationality ?? ret.get(id)?.nationality ?? '';
  const birth = (id: string) => Number((pl.get(id)?.birthDate ?? ret.get(id)?.birthDate ?? '1900').slice(0, 4));
  const clubById = new Map(w.clubs.map((c) => [c.id, c]));
  const coachById = new Map(w.coaches.map((c) => [c.id, c]));
  const acc = new Map(accounts.map((a) => [a.club, a]));
  const leagues = Object.keys(res.tables);
  const recs: AwardRec[] = [];

  // Nos prémios globais, o nível da liga e as provas continentais contam: brilhar numa liga mais forte
  // ou ganhar a Champions Cup pesa mais do que os mesmos números numa liga mais fraca.
  const leagueLevel = new Map<string, number>();
  for (const k of leagues.filter((x) => x.endsWith(':platinum'))) {
    const v = res.tables[k].map((r) => res.strength?.[r.club]).filter((x): x is number => x != null);
    if (v.length) leagueLevel.set(k, v.reduce((a, b) => a + b, 0) / v.length);
  }
  const lv = [...leagueLevel.values()], lm = lv.reduce((a, b) => a + b, 0) / Math.max(1, lv.length);
  const lsd = Math.sqrt(lv.reduce((a, b) => a + (b - lm) ** 2, 0) / Math.max(1, lv.length)) || 1;
  const leagueZ = (league: string) => (leagueLevel.has(league) ? (leagueLevel.get(league)! - lm) / lsd : 0);
  const cont = new Map<string, { bonus: number; label: string }>();
  const ROUND_BONUS: Record<string, number> = { r32: 0, r16: 0.05, qf: 0.15, sf: 0.25, final: 0.4 };
  const ROUND_LABEL: Record<string, string> = { r16: 'oitavos', qf: 'quartos', sf: 'meias-finais', final: 'final' };
  for (const [code, r] of Object.entries(res.continental ?? {})) {
    const f = code.endsWith('_cup') ? 1 : code === 'intercontinental' ? 0 : 0.5;
    const set = (club: string, bonus: number, label: string) => { if (bonus * f > (cont.get(club)?.bonus ?? 0)) cont.set(club, { bonus: bonus * f, label: `${label} da ${r.name}` }); };
    for (const rd of r.rounds ?? []) for (const t of rd.ties) for (const c of [t.home, t.away]) set(c, ROUND_BONUS[rd.stage] ?? 0, ROUND_LABEL[rd.stage] ?? rd.stage);
    if (r.winner) set(r.winner, 0.6, 'vencedor');
    if (code === 'intercontinental' && r.winner) { const c = cont.get(r.winner); if (c) c.bonus += 0.1; }
  }
  const contBonus = (club: string) => cont.get(club)?.bonus ?? 0;
  const contLabel = (club: string) => (cont.get(club) ? `, ${cont.get(club)!.label}` : '');

  const award = (scope: string, scopeName: string, keys: string[], global: boolean, country?: string) => {
    const inScope = new Set(keys);
    const tableOf = new Map<string, { table: TableRow[]; tier: Tier; i: number }>();
    for (const k of keys) res.tables[k].forEach((r, i) => tableOf.set(r.club, { table: res.tables[k], tier: k.split(':')[1] as Tier, i }));
    const champions = new Set(keys.map((k) => res.tables[k][0]?.club));
    const juryJ = global ? journalists : journalists.filter((j) => j.country === country);
    const juryF = global ? [...new Set(keys.map((k) => k.split(':')[0]))] : [country!];
    const add = (code: AwardCode, cands: Cand[]) => {
      const finalists = vote(rng.fork(`${scope}:${code}`), cands, juryJ, juryF, global);
      if (finalists.length) recs.push({ award: code, name: AWARD_NAMES[code], scope, scopeName, winner: finalists[0], finalists, jury: { journalists: juryJ.length, federations: juryF.length } });
    };
    const players = Object.entries(res.players ?? {}).filter(([, s]) => inScope.has(s.league));
    const games = (league: string) => 2 * (res.tables[league].length - 1);
    const regular = players.filter(([, s]) => s.seconds >= 0.4 * games(s.league) * 1800 && s.rated);
    // Comparar cada jogador com os da sua posição evita que só os marcadores ganhem.
    const byPos = new Map<Pos, number[]>();
    for (const [, s] of regular) byPos.set(s.pos, [...(byPos.get(s.pos) ?? []), s.ratingSum / s.rated]);
    const z = (s: PlayerSeason) => {
      const v = byPos.get(s.pos)!, m = v.reduce((a, b) => a + b, 0) / v.length;
      const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) || 1;
      return (s.ratingSum / s.rated - m) / sd;
    };
    add('jogador', regular.map(([id, s]) => ({
      id, name: name(id), club: s.club, country: nat(id), goals: s.goals,
      score: 0.6 * z(s) + 0.8 * (s.ratingSum / s.rated - 6.5) + 0.01 * (s.goals + s.assists + s.lineSaves) + (champions.has(s.club) ? 0.3 : 0)
        + (global ? 0.45 * leagueZ(s.league) + 1.2 * contBonus(s.club) : 0),
      detail: `nota ${(s.ratingSum / s.rated).toFixed(2)}, ${s.goals} golos, ${s.assists} assistências, ${s.lineSaves} defesas na linha${champions.has(s.club) ? ', campeão' : ''}${global ? contLabel(s.club) : ''}`,
    })));
    add('defesa', players.filter(([, s]) => s.lineSaves > 0).map(([id, s]) => ({
      id, name: name(id), club: s.club, country: nat(id), score: s.lineSaves / 10 + (s.rated ? 0.3 * (s.ratingSum / s.rated - 6.5) : 0) + (global ? 0.3 * leagueZ(s.league) + 0.6 * contBonus(s.club) : 0),
      detail: `${s.lineSaves} defesas em cima da linha em ${s.apps} jogos`,
    })));
    const leagueMatches = res.matches.filter((m) => m.fixture.comp === 'liga' && m.fixture.tier && inScope.has(`${m.fixture.country}:${m.fixture.tier}`));
    const goalCands: Cand[] = [];
    for (const m of leagueMatches) for (const g of m.goals) if (!g.ownGoal && g.pid) {
      const min = Math.ceil(minuteOf(g.period, g.clock));
      goalCands.push({ id: `${m.fixture.id}:${g.pid}:${min}`, name: name(g.pid), club: g.club, country: nat(g.pid), score: beauty(g),
        detail: `${g.part === 'pe' ? 'pontapé' : 'cabeça'} a ${Math.round(g.distance ?? 0)} m${g.speed ? `, ${Math.round(g.speed * 3.6)} km/h` : ''}${g.directFrom === 'free_kick' ? (g.part === 'pe' ? ', livre direto' : ', na sequência de um livre') : ''} (${clubById.get(m.fixture.home)?.short}-${clubById.get(m.fixture.away)?.short}, ${min}')` });
    }
    // Golos de pé e de cabeça são comparados com os do mesmo tipo, para os dois terem hipótese.
    for (const part of ['pe', 'cabeca']) {
      const g = goalCands.filter((c) => c.detail!.startsWith(part === 'pe' ? 'pontapé' : 'cabeça'));
      const m = g.reduce((a, c) => a + c.score, 0) / Math.max(1, g.length);
      const sd = Math.sqrt(g.reduce((a, c) => a + (c.score - m) ** 2, 0) / Math.max(1, g.length)) || 1;
      for (const c of g) c.score = (c.score - m) / sd;
    }
    add('golo', goalCands);
    const mom: Moment[] = [];
    const st = new Map(keys.map((k) => [k, stakes(res.tables[k], k.split(':')[1] as Tier)]));
    for (const m of leagueMatches) mom.push(...moments(m, st.get(`${m.fixture.country}:${m.fixture.tier}`)!, name, nat));
    add('momento', mom);
    // Treinador: classificação contra o que o plantel prometia; o título pesa.
    const coachCands: Cand[] = [];
    for (const k of keys) {
      const t = res.tables[k];
      const exp = [...t].sort((a, b) => (res.strength?.[b.club] ?? 0) - (res.strength?.[a.club] ?? 0)).map((r) => r.club);
      t.forEach((r, i) => {
        const cid = res.coaches?.[r.club];
        const coach = cid ? coachById.get(cid) : undefined;
        if (!coach) return;
        const over = (exp.indexOf(r.club) - i) / t.length;
        coachCands.push({ id: coach.id, name: coach.name, club: r.club, country: coach.nationality, score: 2 * over + (i === 0 ? 0.6 : 0) + r.pts / (3 * Math.max(1, r.p)) + (global ? 0.3 * leagueZ(k) + 1.2 * contBonus(r.club) : 0),
          detail: `${i + 1}.º lugar com o ${exp.indexOf(r.club) + 1}.º plantel da liga${global ? contLabel(r.club) : ''}` });
      });
    }
    add('treinador', coachCands);
    // Gestão financeira: margem, salários controlados e resultados desportivos acima do que gasta; sem castigos.
    const finCands: Cand[] = [];
    for (const k of keys) {
      const t = res.tables[k];
      const wages = t.map((r) => acc.get(r.club)?.expenses.wages ?? 0);
      const wageRank = (club: string) => [...t].sort((a, b) => (acc.get(b.club)?.expenses.wages ?? 0) - (acc.get(a.club)?.expenses.wages ?? 0)).findIndex((r) => r.club === club);
      void wages;
      t.forEach((r, i) => {
        const a = acc.get(r.club);
        if (!a || a.sanctions.length) return;
        const margin = Math.max(-0.5, Math.min(0.5, a.result / Math.max(1, a.totalRevenue)));
        const eff = (wageRank(r.club) - i) / t.length;
        finCands.push({ id: r.club, name: clubById.get(r.club)?.name ?? r.club, club: r.club, country: r.club.split('-').slice(0, -1).join('-'),
          score: 1.2 * margin + 0.8 * (0.7 - a.wageRatio) + eff,
          detail: `resultado ${(a.result / 1e6).toFixed(1)} M€, salários ${Math.round(100 * a.wageRatio)}% das receitas, ${i + 1}.º lugar` });
      });
    }
    add('gestao', finCands);
    // Futuro talento: até 21 anos, vindo das camadas jovens, com minutos na liga.
    add('talento', players.filter(([id, s]) => res.season + 1 - birth(id) <= 21 && s.seconds >= 0.25 * games(s.league) * 1800 && s.rated).map(([id, s]) => ({
      id, name: name(id), club: s.club, country: nat(id), goals: s.goals,
      score: (byPos.has(s.pos) ? 0.6 * z(s) : 0) + 0.8 * (s.ratingSum / s.rated - 6.5) + 0.15 * (21 - (res.season + 1 - birth(id))) + s.seconds / (games(s.league) * 1800)
        + (global ? 0.3 * leagueZ(s.league) + 0.5 * contBonus(s.club) : 0),
      detail: `${res.season + 1 - birth(id)} anos, nota ${(s.ratingSum / s.rated).toFixed(2)}, ${s.apps} jogos`,
    })));
  };

  // Globais: só as ligas Platinum, em conjunto.
  award('global', 'Prémios Rugball (ligas Platinum)', leagues.filter((k) => k.endsWith(':platinum')), true);
  // Nacionais: cada liga de cada país.
  for (const k of leagues) {
    const [country, tier] = k.split(':');
    const cname = COUNTRIES.find((c) => c.code === country)?.name ?? country;
    award(k, `${cname} — ${tier[0].toUpperCase()}${tier.slice(1)}`, [k], false, country);
  }
  return recs;
}
