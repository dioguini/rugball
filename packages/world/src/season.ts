import { Rng, type LawParams, type MatchResult, type MatchSetup, type TeamStats, type Weather } from '../../engine/src/index';
import { createPool } from '../../engine/scripts/pool';
import { matchSetup, teamFromClub } from './bridge';
import { doubleRoundRobin, leagueDates } from './calendar';
import { climateWeather } from './climate';
import type { Club, Tier, World, WorldPlayer } from './generate';
import { emptyLedger, gate, medicalQuality, type Ledger } from './finance';
import { transferWindow, type TransferRec } from './market';
import { ContinentalSeason, type CompResult } from './continental';
import { emptySeason, matchRating, type PlayerSeason } from './awards';
import { overall } from './generate';

export interface Fixture {
  id: string; season: number; comp: 'liga' | 'playoff_descida' | 'continental'; country: string; tier: Tier | null;
  round: number; date: string; home: string; away: string; leg?: 1 | 2; aggregate?: [number, number];
  /** Competições continentais: código, fase (grupo A, r16, final…), campo neutro e primeira mão. */
  competition?: string; stage?: string; neutral?: boolean; firstLegOf?: string;
}
export interface MatchRecord {
  fixture: Fixture; score: [number, number]; shootout: [number, number] | null;
  goals: {
    pid: string; club: string; kind: string; part: string; ownGoal: boolean; clock: number; period: number;
    distance?: number; speed?: number; goalY?: number; goalZ?: number; assist?: string; assistKind?: string; solo?: number; directFrom?: string | null;
  }[];
  /** Defesas em cima da linha de golo. */
  saves?: { pid: string; club: string; clock: number; period: number; speed: number }[];
  cards: { pid: string; club: string; color: string }[];
  injuries: { pid: string; club: string; kind: 'lesao' | 'concussao'; out: number; level?: number }[];
  referee: string; weather: Weather; stats: [TeamStats, TeamStats]; realSeconds: number;
}
export interface TableRow { club: string; p: number; w: number; d: number; l: number; gf: number; ga: number; pts: number; fair: number; }
export interface SeasonResult {
  season: number;
  tables: Record<string, TableRow[]>;
  matches: MatchRecord[];
  champions: Record<string, string>;
  movements: { club: string; country: string; from: Tier; to: Tier; reason: string }[];
  topScorers: Record<string, { pid: string; club: string; goals: number }[]>;
  /** Movimentos de dinheiro da época por clube (bilheteira, transferências). */
  ledgers: Record<string, Ledger>;
  transfers: TransferRec[];
  continental: Record<string, CompResult>;
  /** Números de cada jogador na liga (para os prémios). */
  players?: Record<string, PlayerSeason>;
  /** Força de cada plantel no início da época e treinador no fim (para o prémio de treinador). */
  strength?: Record<string, number>;
  coaches?: Record<string, string>;
}

/** Estado de cada jogador durante a época (castigos, lesões, cartões acumulados). */
export interface Availability { out: number; reason?: string; yellows: number; blues: number; }

const keyOf = (country: string, tier: Tier) => `${country}:${tier}`;
const CARD_POINTS: Record<string, number> = { amarelo: 1, azul: 2, vermelho: 3 };

/** Classificação com os desempates aprovados: pontos, confronto direto, diferença de golos, golos marcados, fair-play, sorteio. */
export function sortTable(rows: TableRow[], matches: MatchRecord[], rng: Rng): TableRow[] {
  const draw = new Map(rows.map((r) => [r.club, rng.next()]));
  const h2h = (group: string[]) => {
    const pts = new Map(group.map((c) => [c, 0])), gd = new Map(group.map((c) => [c, 0]));
    for (const m of matches) {
      const { home, away } = m.fixture;
      if (!pts.has(home) || !pts.has(away) || m.fixture.comp !== 'liga') continue;
      const [a, b] = m.score;
      pts.set(home, pts.get(home)! + (a > b ? 3 : a === b ? 1 : 0)); pts.set(away, pts.get(away)! + (b > a ? 3 : a === b ? 1 : 0));
      gd.set(home, gd.get(home)! + a - b); gd.set(away, gd.get(away)! + b - a);
    }
    return { pts, gd };
  };
  const byPts = new Map<number, string[]>();
  for (const r of rows) byPts.set(r.pts, [...(byPts.get(r.pts) ?? []), r.club]);
  const h2hCache = new Map<number, ReturnType<typeof h2h>>();
  return [...rows].sort((x, y) => {
    if (x.pts !== y.pts) return y.pts - x.pts;
    let h = h2hCache.get(x.pts);
    if (!h) { h = h2h(byPts.get(x.pts)!); h2hCache.set(x.pts, h); }
    return (h.pts.get(y.club)! - h.pts.get(x.club)!) || (h.gd.get(y.club)! - h.gd.get(x.club)!) ||
      ((y.gf - y.ga) - (x.gf - x.ga)) || (y.gf - x.gf) || (x.fair - y.fair) || (draw.get(x.club)! - draw.get(y.club)!);
  });
}

function emptyRow(club: string): TableRow { return { club, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, fair: 0 }; }

/** Duração da paragem por lesão, em jogos. Lesões na cabeça pela tabela do Modelo de Jogador. */
function injuryOut(rng: Rng, kind: 'lesao' | 'concussao'): { out: number; level?: number } {
  if (kind === 'lesao') return { out: Math.max(1, Math.round(Math.exp(rng.normal(0.8, 0.7)))) };
  const r = rng.next();
  if (r < 0.55) return { out: 1, level: 1 };
  if (r < 0.85) return { out: rng.int(2, 4), level: 2 };
  if (r < 0.95) return { out: rng.int(4, 12), level: 3 };
  if (r < 0.99) return { out: 99, level: 4 };
  return { out: 999, level: 5 };
}

export interface SeasonOptions {
  countries?: string[];
  threads?: number;
  onDate?: (date: string, done: number, total: number) => void;
}

export async function playSeason(w: World, laws: LawParams, opts: SeasonOptions = {}): Promise<SeasonResult> {
  const season = w.season;
  const rng = new Rng(`${w.seed}:epoca:${season}`);
  const countries = opts.countries ?? w.countries.map((c) => c.code);
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const playersByClub = new Map<string, WorldPlayer[]>();
  const rebuildSquads = () => { playersByClub.clear(); for (const p of w.players) playersByClub.set(p.clubId, [...(playersByClub.get(p.clubId) ?? []), p]); };
  rebuildSquads();
  const availMap = new Map<string, Availability>(w.players.map((p) => [p.id, { out: 0, yellows: 0, blues: 0 }]));
  const avail = { get: (id: string) => { let a = availMap.get(id); if (!a) { a = { out: 0, yellows: 0, blues: 0 }; availMap.set(id, a); } return a; } };
  const ledgers = new Map<string, Ledger>(Object.entries(w.pendingLedgers ?? {}));
  w.pendingLedgers = undefined;
  const ledger = (id: string) => { let l = ledgers.get(id); if (!l) { l = emptyLedger(); ledgers.set(id, l); } return l; };
  // Lesões longas que passam de uma época para a outra.
  for (const p of w.players) if (p.carryOut) avail.get(p.id).out = p.carryOut;

  const pool = createPool(laws, opts.threads);
  const result: SeasonResult = { season, tables: {}, matches: [], champions: {}, movements: [], topScorers: {}, ledgers: {}, transfers: [], continental: {}, players: {}, strength: {}, coaches: {} };
  for (const [id, squad] of playersByClub) {
    if (!clubs.has(id)) continue;
    const ovs = squad.map(overall).sort((a, b) => b - a).slice(0, 18);
    result.strength![id] = Math.round((10 * ovs.reduce((s2, x) => s2 + x, 0)) / Math.max(1, ovs.length)) / 10;
  }
  const fixtures: Fixture[] = [];
  for (const country of countries) {
    for (const tier of ['platinum', 'silver', 'bronze'] as Tier[]) {
      const ids = w.clubs.filter((c) => c.country === country && c.tier === tier).map((c) => c.id);
      // Castigo financeiro: pontos descontados no início da época.
      result.tables[keyOf(country, tier)] = ids.map((id) => { const r = emptyRow(id); const c = clubs.get(id)!; if (c.sanctions?.points) { r.pts = -c.sanctions.points; c.sanctions = { ...c.sanctions, points: undefined }; } return r; });
      const rounds = doubleRoundRobin(ids, rng.fork(`${country}:${tier}`));
      const dates = leagueDates(country, season, rounds.length);
      rounds.forEach((games, r) => games.forEach(([home, away], k) => fixtures.push({
        id: `${season}-${country}-${tier[0]}-${r + 1}-${k + 1}`, season, comp: 'liga', country, tier, round: r + 1, date: dates[r], home, away,
      })));
    }
  }

  const play = async (batch: Fixture[]) => {
    const setups: MatchSetup[] = batch.map((f) => {
      const home = clubs.get(f.home)!, away = clubs.get(f.away)!;
      const out = new Set<string>();
      for (const id of [f.home, f.away]) for (const p of playersByClub.get(id) ?? []) if (avail.get(p.id).out > 0) out.add(p.id);
      const frng = new Rng(`${f.id}:tempo`);
      const weather = climateWeather(frng, home.lat, Number(f.date.slice(5, 7)), home.stadium.covered);
      const totalRounds = f.tier === 'bronze' ? 38 : 30;
      const importance = f.comp === 'liga' ? 0.25 + 0.5 * (f.round / totalRounds) : f.stage === 'final' ? 1 : 0.9;
      if (f.firstLegOf) {
        const m1 = result.matches.find((m) => m.fixture.id === f.firstLegOf);
        if (m1) f.aggregate = [m1.fixture.home === f.home ? m1.score[0] : m1.score[1], m1.fixture.home === f.home ? m1.score[1] : m1.score[0]];
      }
      const s = matchSetup(w, home, away, f.id, weather, { importance, knockout: f.leg === 2, aggregate: f.aggregate });
      // Jogadores indisponíveis (castigados ou lesionados) ficam de fora da convocatória.
      if (out.size) { s.home = teamFromClub(w, home, out); s.away = teamFromClub(w, away, out); }
      return s;
    });
    const results = await pool.run(setups);
    results.forEach((r, i) => apply(batch[i], r, setups[i]));
  };

  const apply = (f: Fixture, r: MatchResult, s: MatchSetup) => {
    // Quem estava indisponível cumpriu este jogo.
    for (const id of [f.home, f.away]) for (const p of playersByClub.get(id) ?? []) { const a = avail.get(p.id); if (a.out > 0 && a.out < 900) a.out--; }
    const pidClub = (pid: string) => (s.home.players.some((p) => p.id === pid) ? f.home : f.away);
    const rec: MatchRecord = {
      fixture: f, score: r.score, shootout: r.shootout,
      goals: r.goals.map((g) => ({
        pid: g.pid, club: g.side === 0 ? f.home : f.away, kind: g.kind, part: g.part, ownGoal: g.ownGoal, clock: Math.round(g.clock), period: g.period,
        distance: g.distance, speed: g.speed, goalY: g.goalY, goalZ: g.goalZ, assist: g.assist?.pid, assistKind: g.assist?.kind, solo: g.solo, directFrom: g.directFrom,
      })),
      saves: r.lineSaves.map((x) => ({ pid: x.pid, club: x.side === 0 ? f.home : f.away, clock: x.clock, period: x.period, speed: x.speed })),
      cards: [], injuries: [], referee: s.officials.referee.id, weather: s.weather, stats: r.stats, realSeconds: r.realSeconds,
    };
    for (const e of r.events) {
      if (e.type === 'cartao' && e.pid) {
        const color = String(e.data!.color);
        rec.cards.push({ pid: e.pid, club: pidClub(e.pid), color });
        const a = avail.get(e.pid);
        if (!a) continue;
        if (color === 'vermelho') { a.out = Math.max(a.out, 1); a.reason = 'castigo'; }
        else if (color === 'azul') { a.blues++; if (a.blues >= 3) { a.blues = 0; a.out = Math.max(a.out, 1); a.reason = 'castigo'; } }
        else { a.yellows++; if (a.yellows >= 5) { a.yellows = 0; a.out = Math.max(a.out, 1); a.reason = 'castigo'; } }
      }
      if ((e.type === 'lesao' || e.type === 'concussao') && e.pid) {
        const kind = e.type as 'lesao' | 'concussao';
        const inj = injuryOut(rng, kind);
        // Departamento médico: um bom diagnóstico e uma boa recuperação encurtam as lesões (não as concussões, que seguem o protocolo).
        const injClub = kind === 'lesao' ? clubs.get(pidClub(e.pid)) : undefined;
        if (injClub) inj.out = Math.max(1, Math.round(inj.out * (1.25 - 0.5 * medicalQuality(injClub) / 100)));
        rec.injuries.push({ pid: e.pid, club: pidClub(e.pid), kind, ...inj });
        const a = avail.get(e.pid);
        if (a) { a.out = Math.max(a.out, inj.out); a.reason = kind; }
      }
    }
    result.matches.push(rec);
    // Números dos jogadores na liga, com a nota de cada jogo.
    if (f.comp === 'liga' && f.tier) {
      const league = keyOf(f.country, f.tier);
      const cardsOf = (pid: string) => ({
        yellow: rec.cards.filter((c) => c.pid === pid && c.color === 'amarelo').length,
        blue: rec.cards.filter((c) => c.pid === pid && c.color === 'azul').length,
        red: rec.cards.filter((c) => c.pid === pid && c.color === 'vermelho').length,
      });
      for (const line of r.players) {
        const club = line.side === 0 ? f.home : f.away;
        const ps = (result.players![line.pid] ??= emptySeason(club, league, line.pos));
        ps.club = club; ps.league = league;
        const st = line.stats, cd = cardsOf(line.pid);
        ps.apps++; ps.seconds += st.seconds; ps.goals += st.goals; ps.assists += st.assists; ps.lineSaves += st.lineSaves; ps.tackles += st.tackles;
        ps.passes += st.passes; ps.passesOk += st.passesOk; ps.fouls += st.fouls; ps.yellow += cd.yellow; ps.blue += cd.blue; ps.red += cd.red;
        ps.footGoals += r.goals.filter((g) => g.pid === line.pid && !g.ownGoal && g.part === 'pe').length;
        if (st.seconds >= 600) {
          ps.ratingSum += matchRating(st, line.pos, cd, r.score[line.side], r.score[1 - line.side]);
          ps.rated++;
        }
      }
    }
    // Bilheteira do clube da casa.
    const homeClub = clubs.get(f.home)!;
    const row = f.tier ? result.tables[keyOf(f.country, f.tier)].find((x) => x.club === f.home) : null;
    if (!f.neutral) {
      const g = gate(homeClub, season, { derby: s.derby, form: f.comp === 'continental' ? 1 : row && row.p ? Math.max(0, row.pts) / (3 * row.p) : 0.5, rngNext: () => rng.next() });
      const L = ledger(f.home); L.tickets += g.revenue; L.homeGames++; L.attendance += g.attendance; L.membersAttendance = (L.membersAttendance ?? 0) + g.members;
    }
    if (f.comp !== 'liga' || !f.tier) return;
    const table = result.tables[keyOf(f.country, f.tier)];
    const h = table.find((x) => x.club === f.home)!, a = table.find((x) => x.club === f.away)!;
    const [gh, ga] = r.score;
    h.p++; a.p++; h.gf += gh; h.ga += ga; a.gf += ga; a.ga += gh;
    if (gh > ga) { h.w++; a.l++; h.pts += 3; } else if (gh < ga) { a.w++; h.l++; a.pts += 3; } else { h.d++; a.d++; h.pts++; a.pts++; }
    for (const c of rec.cards) (c.club === f.home ? h : a).fair += CARD_POINTS[c.color] ?? 1;
  };

  // Competições continentais (qualificação pela época anterior).
  const cont = new ContinentalSeason(w, season, rng.fork('continental'), w.lastStandings, new Set(countries), (club, eur) => { const L = ledger(club); L.prizes = (L.prizes ?? 0) + eur; });
  fixtures.push(...cont.initialFixtures());

  // Jornadas por data (todas as ligas, países e competições em paralelo); as eliminatórias vão sendo marcadas.
  const byDate = new Map<string, Fixture[]>();
  const addFixtures = (fs: Fixture[]) => { for (const f of fs) byDate.set(f.date, [...(byDate.get(f.date) ?? []), f]); };
  addFixtures(fixtures);
  const dates: string[] = [];
  let done = 0;
  let winterDone = false;
  const presidents = new Map(w.presidents.map((p) => [p.id, p.personality]));
  const total = () => [...byDate.values()].reduce((s2, x) => s2 + x.length, 0);
  while (byDate.size) {
    const d = [...byDate.keys()].sort()[0];
    dates.push(d);
    // Janela de inverno: em janeiro, antes da primeira jornada do ano.
    if (!winterDone && d.slice(5, 7) === '01') {
      winterDone = true;
      result.transfers.push(...transferWindow(w, season, 'inverno', rng.fork('inverno'), new Set(countries), ledgers, presidents));
      rebuildSquads();
    }
    const batch = byDate.get(d)!;
    byDate.delete(d);
    const before = result.matches.length;
    await play(batch);
    addFixtures(cont.afterDate(result.matches.slice(before)));
    done += batch.length;
    opts.onDate?.(d, done, done + total());
  }
  result.continental = cont.results;

  // Classificações finais.
  const trng = rng.fork('desempate');
  for (const k of Object.keys(result.tables)) result.tables[k] = sortTable(result.tables[k], result.matches.filter((m) => m.fixture.tier && keyOf(m.fixture.country, m.fixture.tier) === k), trng);

  // Playoff de descida: 14.º da Platinum contra 3.º da Silver, a duas mãos, a segunda em casa do clube da Platinum.
  const lastDate = fixtures.filter((f) => f.comp === 'liga').map((f) => f.date).sort().at(-1)!;
  const pDate = (n: number) => new Date(Date.parse(lastDate) + n * 86400000).toISOString().slice(0, 10);
  const playoffs: { country: string; plat: string; silv: string }[] = countries.map((country) => ({
    country, plat: result.tables[keyOf(country, 'platinum')][13].club, silv: result.tables[keyOf(country, 'silver')][2].club,
  }));
  const leg1 = playoffs.map((p) => ({ id: `${season}-${p.country}-po-1`, season, comp: 'playoff_descida' as const, country: p.country, tier: null, round: 1, date: pDate(7), home: p.silv, away: p.plat, leg: 1 as const }));
  await play(leg1);
  const firstLeg = (country: string) => result.matches.find((m) => m.fixture.id === `${season}-${country}-po-1`)!;
  const leg2 = playoffs.map((p) => {
    const m1 = firstLeg(p.country);
    return { id: `${season}-${p.country}-po-2`, season, comp: 'playoff_descida' as const, country: p.country, tier: null, round: 2, date: pDate(14), home: p.plat, away: p.silv, leg: 2 as const,
      aggregate: [m1.score[1], m1.score[0]] as [number, number] };
  });
  await play(leg2);
  await pool.close();
  result.ledgers = Object.fromEntries(ledgers);

  // Campeões, subidas e descidas.
  for (const country of countries) {
    const T = (t: Tier) => result.tables[keyOf(country, t)].map((r) => r.club);
    const plat = T('platinum'), silv = T('silver'), bron = T('bronze');
    result.champions[country] = plat[0];
    const m2 = result.matches.find((m) => m.fixture.id === `${season}-${country}-po-2`)!;
    const m1 = firstLeg(country);
    const platGoals = m2.score[0] + m1.score[1], silvGoals = m2.score[1] + m1.score[0];
    const platWins = platGoals > silvGoals || (platGoals === silvGoals && !!m2.shootout && m2.shootout[0] > m2.shootout[1]);
    const move = (club: string, from: Tier, to: Tier, reason: string) => { result.movements.push({ club, country, from, to, reason }); clubs.get(club)!.tier = to; };
    move(plat[14], 'platinum', 'silver', 'descida'); move(plat[15], 'platinum', 'silver', 'descida');
    move(silv[0], 'silver', 'platinum', 'subida'); move(silv[1], 'silver', 'platinum', 'subida');
    if (!platWins) { move(plat[13], 'platinum', 'silver', 'playoff'); move(silv[2], 'silver', 'platinum', 'playoff'); }
    for (const c of silv.slice(-3)) move(c, 'silver', 'bronze', 'descida');
    for (const c of bron.slice(0, 3)) move(c, 'bronze', 'silver', 'subida');
    // Melhores marcadores da Platinum.
    const goals = new Map<string, { pid: string; club: string; goals: number }>();
    for (const m of result.matches) if (m.fixture.country === country && m.fixture.tier === 'platinum') for (const g of m.goals) if (!g.ownGoal && g.pid) {
      const x = goals.get(g.pid) ?? { pid: g.pid, club: g.club, goals: 0 }; x.goals++; goals.set(g.pid, x);
    }
    result.topScorers[country] = [...goals.values()].sort((a, b) => b.goals - a.goals).slice(0, 10);
  }
  for (const c of w.clubs) if (countries.includes(c.country)) result.coaches![c.id] = c.coachId;
  // Lesões que continuam na época seguinte.
  for (const p of w.players) { const a = avail.get(p.id); p.carryOut = a.out >= 99 ? (a.out >= 999 ? 999 : 8) : 0; }
  return result;
}

export type { Club };
