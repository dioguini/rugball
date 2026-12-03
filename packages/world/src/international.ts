import { formationSlots, generateCoach, Rng, type LawParams, type MatchResult, type MatchSetup, type Pos, type TeamDef } from '../../engine/src/index';
import { createPool } from '../../engine/scripts/pool';
import { officialsFor } from './bridge';
import { climateWeather } from './climate';
import { COUNTRIES } from './data/countries';
import { overall, personName, type World, type WorldCoach, type WorldPlayer } from './generate';
import { priceIndex } from './finance';

/** Competições de seleções (documento de Clubes, Finanças e Governação). */
export type TournamentCode = 'mundial' | 'europeu' | 'americas';
export const TOURNAMENT_NAMES: Record<TournamentCode, string> = { mundial: 'Mundial de Rugball', europeu: 'Europeu de Rugball', americas: 'Campeonato das Américas' };

/** Em que anos há cada torneio (em junho): Mundial desde 1994, Europeu e Américas desde 1992, de 4 em 4 anos. */
export function tournamentsIn(year: number): TournamentCode[] {
  if (year >= 1994 && year % 4 === 2) return ['mundial'];
  if (year >= 1992 && year % 4 === 0) return ['europeu', 'americas'];
  return [];
}

/** Cores das seleções (inspiradas nas cores nacionais). */
const NATIONAL_COLORS: Record<string, [string, string]> = {
  US: ['#1e3a8a', '#dc2626'], CA: ['#dc2626', '#ffffff'], MX: ['#15803d', '#ffffff'], BR: ['#facc15', '#15803d'], AR: ['#38bdf8', '#ffffff'],
  PY: ['#dc2626', '#1e3a8a'], PT: ['#991b1b', '#15803d'], ES: ['#dc2626', '#facc15'], FR: ['#1e3a8a', '#ffffff'], IT: ['#2563eb', '#ffffff'],
  DE: ['#ffffff', '#111827'], FI: ['#ffffff', '#1d4ed8'], 'GB-ENG': ['#ffffff', '#dc2626'], 'GB-SCT': ['#1e3a8a', '#ffffff'],
  'GB-WLS': ['#dc2626', '#15803d'], NO: ['#dc2626', '#1e3a8a'], SE: ['#facc15', '#1d4ed8'], DK: ['#dc2626', '#ffffff'],
};

export interface IntlMatch { stage: string; home: string; away: string; score: [number, number]; shootout: [number, number] | null; scorers: { pid: string; country: string }[]; }
export interface TournamentResult {
  code: TournamentCode; name: string; year: number; host: string;
  squads: Record<string, { coach: string; players: string[] }>;
  groups: Record<string, { team: string; p: number; w: number; d: number; l: number; gf: number; ga: number; pts: number }[]>;
  matches: IntlMatch[];
  winner: string | null; runnerUp: string | null;
}

/** Selecionador: o treinador do país com mais reputação (sem clube, se houver algum à altura). */
export function nationalCoach(w: World, country: string, rng: Rng): WorldCoach {
  w.nationalCoaches ??= {};
  const current = w.coaches.find((c) => c.id === w.nationalCoaches![country]);
  if (current && current.clubId === null) return current;
  const pool = w.coaches.filter((c) => c.nationality === country && c.clubId === null && c.id !== current?.id);
  const best = pool.sort((a, b) => b.reputation - a.reputation)[0];
  let coach = best;
  if (!coach || coach.reputation < 40) {
    const c = COUNTRIES.find((x) => x.code === country)!;
    const base = generateCoach(rng, `sel-${country}-${w.season}`, 'equilibrio');
    coach = { ...base, name: personName(rng, c.culture), nationality: country, birthDate: `${w.season - rng.int(45, 62)}-03-01`, clubId: null, reputation: 60, traits: ['calmo'] };
    w.coaches.push(coach);
  }
  w.nationalCoaches[country] = coach.id;
  return coach;
}

/** Os 20 melhores jogadores do país para a formação do selecionador. */
function nationalTeam(w: World, country: string, coach: WorldCoach): { team: TeamDef; players: WorldPlayer[] } {
  const pool = w.players.filter((p) => p.nationality === country && p.carryOut !== 999 && !(p.carryOut && p.carryOut > 3));
  const used = new Set<string>();
  const pick = (pos: Pos) => {
    const p = pool.filter((q) => !used.has(q.id) && q.pos === pos).sort((a, b) => overall(b) - overall(a))[0]
      ?? pool.filter((q) => !used.has(q.id)).sort((a, b) => overall(b) - overall(a))[0];
    if (p) used.add(p.id);
    return p;
  };
  const starters = formationSlots(coach.style).map((s) => pick(s.pos)).filter(Boolean) as WorldPlayer[];
  const bench = (['G', 'G', 'L', 'M', 'M', 'P', 'E', 'C', 'C'] as Pos[]).map(pick).filter(Boolean) as WorldPlayer[];
  const players = [...starters, ...bench];
  const c = COUNTRIES.find((x) => x.code === country)!;
  const [primary, secondary] = NATIONAL_COLORS[country] ?? ['#111827', '#ffffff'];
  return {
    players,
    team: {
      id: `SEL-${country}`, name: c.name, short: country.replace('GB-', '').slice(0, 3), colors: { primary, secondary }, coach,
      players: players.map((p, i) => ({ id: p.id, name: p.name, number: i + 1, pos: p.pos, heightCm: p.heightCm, weightKg: p.weightKg, foot: p.foot, attrs: p.attrs, traits: p.traits })),
    },
  };
}

/** Joga um torneio de seleções. Só entram os países dados (todos, numa história completa). */
export async function playTournament(w: World, code: TournamentCode, year: number, laws: LawParams, countries: string[], threads?: number): Promise<TournamentResult | null> {
  const zone = code === 'europeu' ? 'ERU' : code === 'americas' ? 'ARC' : null;
  const teams = COUNTRIES.filter((c) => (!zone || c.continental === zone) && countries.includes(c.code)).map((c) => c.code);
  if (teams.length < 4) return null;
  const rng = new Rng(`${w.seed}:${code}:${year}`);
  // Anfitrião: roda pelos membros, pela ordem da lista.
  const host = teams[Math.floor((year - 1990) / 4) % teams.length];
  const hostCity = COUNTRIES.find((c) => c.code === host)!.cities[0];
  const squads: TournamentResult['squads'] = {};
  const defs = new Map<string, TeamDef>();
  const strength = new Map<string, number>();
  for (const t of teams) {
    const coach = nationalCoach(w, t, rng);
    const { team, players } = nationalTeam(w, t, coach);
    defs.set(t, team);
    squads[t] = { coach: coach.id, players: players.map((p) => p.id) };
    strength.set(t, players.slice(0, 11).reduce((s, p) => s + overall(p), 0) / 11);
  }
  const result: TournamentResult = { code, name: TOURNAMENT_NAMES[code], year, host, squads, groups: {}, matches: [], winner: null, runnerUp: null };
  const pool = createPool(laws, threads);
  let day = 0;
  const play = async (pairs: [string, string, string, boolean][]) => {
    const setups: MatchSetup[] = pairs.map(([h, a, stage, ko], i) => {
      const r = new Rng(`${code}-${year}-${stage}-${i}`);
      return {
        seed: `${code}-${year}-${stage}-${i}`, home: defs.get(h)!, away: defs.get(a)!,
        officials: officialsFor(w, r, { exclude: [h, a], category: 'platinum' }),
        weather: climateWeather(r, hostCity.lat, 6, false), knockout: ko, importance: ko ? 1 : 0.85, derby: false, recordTracking: false,
      };
    });
    day++;
    const res: MatchResult[] = await pool.run(setups);
    return res.map((r, i) => {
      const [h, a, stage] = pairs[i];
      const m: IntlMatch = { stage, home: h, away: a, score: r.score, shootout: r.shootout, scorers: r.goals.filter((g) => !g.ownGoal && g.pid).map((g) => ({ pid: g.pid, country: g.side === 0 ? h : a })) };
      result.matches.push(m);
      return m;
    });
  };
  const winnerOf = (m: IntlMatch) => (m.score[0] > m.score[1] ? m.home : m.score[1] > m.score[0] ? m.away : m.shootout && m.shootout[0] > m.shootout[1] ? m.home : m.away);
  const table = (group: string[], ms: IntlMatch[]) => {
    const rows = group.map((team) => ({ team, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }));
    for (const m of ms) {
      const h = rows.find((r) => r.team === m.home)!, a = rows.find((r) => r.team === m.away)!;
      h.p++; a.p++; h.gf += m.score[0]; h.ga += m.score[1]; a.gf += m.score[1]; a.ga += m.score[0];
      if (m.score[0] > m.score[1]) { h.w++; a.l++; h.pts += 3; } else if (m.score[0] < m.score[1]) { a.w++; h.l++; a.pts += 3; } else { h.d++; a.d++; h.pts++; a.pts++; }
    }
    return rows.sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || rng.next() - 0.5);
  };
  const roundRobin = (g: string[]) => {
    const list = g.length % 2 ? [...g, 'BYE'] : [...g];
    const n = list.length, rounds: [string, string][][] = [];
    for (let r = 0; r < n - 1; r++) {
      const round: [string, string][] = [];
      for (let i = 0; i < n / 2; i++) { const a = list[i], b = list[n - 1 - i]; if (a !== 'BYE' && b !== 'BYE') round.push(r % 2 ? [b, a] : [a, b]); }
      rounds.push(round);
      list.splice(1, 0, list.pop()!);
    }
    return rounds;
  };
  try {
    if (code === 'americas') {
      // Liga a uma volta e final entre o 1.º e o 2.º.
      const ms: IntlMatch[] = [];
      for (const round of roundRobin(teams)) ms.push(...await play(round.map(([h, a]) => [h, a, 'liga', false])));
      const t = table(teams, ms);
      result.groups['liga'] = t;
      const [f] = await play([[t[0].team, t[1].team, 'final', true]]);
      result.winner = winnerOf(f); result.runnerUp = result.winner === f.home ? f.away : f.home;
      return result;
    }
    // Grupos por potes de força (anfitrião cabeça de série), a uma volta.
    const nGroups = Math.max(1, Math.round(teams.length / (code === 'mundial' ? 6 : 4)));
    const sorted = [...teams].sort((a, b) => (b === host ? 1 : 0) - (a === host ? 1 : 0) || strength.get(b)! - strength.get(a)!);
    const letters = 'ABCDEF'.slice(0, nGroups).split('');
    const groups: Record<string, string[]> = Object.fromEntries(letters.map((l) => [l, []]));
    for (let pot = 0; pot * nGroups < sorted.length; pot++) {
      const potTeams = sorted.slice(pot * nGroups, (pot + 1) * nGroups);
      if (pot > 0) for (let i = potTeams.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [potTeams[i], potTeams[j]] = [potTeams[j], potTeams[i]]; }
      potTeams.forEach((t, i) => groups[letters[i]].push(t));
    }
    const groupMatches = new Map<string, IntlMatch[]>(letters.map((l) => [l, []]));
    const schedules = letters.map((l) => roundRobin(groups[l]));
    const maxRounds = Math.max(...schedules.map((s) => s.length));
    for (let r = 0; r < maxRounds; r++) {
      const pairs: [string, string, string, boolean][] = [];
      letters.forEach((l, gi) => (schedules[gi][r] ?? []).forEach(([h, a]) => pairs.push([h, a, `grupo ${l}`, false])));
      const ms = await play(pairs);
      for (const m of ms) groupMatches.get(m.stage.slice(-1))!.push(m);
    }
    const winners: string[] = [], seconds: string[] = [], thirds: ReturnType<typeof table> = [];
    for (const l of letters) {
      const t = table(groups[l], groupMatches.get(l)!);
      result.groups[l] = t;
      winners.push(t[0].team); seconds.push(t[1].team); if (t[2]) thirds.push(t[2]);
    }
    let ko = 1; while (ko * 2 <= winners.length + seconds.length + thirds.length && ko * 2 <= 8) ko *= 2;
    const bestThirds = thirds.sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf).slice(0, Math.max(0, ko - 2 * nGroups)).map((r) => r.team);
    let alive = [...winners, ...seconds, ...bestThirds].slice(0, ko);
    // Cruzamentos: os melhores contra os piores apurados.
    const stageName = (n: number) => (n === 8 ? 'quartos' : n === 4 ? 'meias' : 'final');
    while (alive.length > 1) {
      const pairs: [string, string, string, boolean][] = [];
      const half = alive.length / 2;
      for (let i = 0; i < half; i++) pairs.push([alive[i], alive[alive.length - 1 - i], stageName(alive.length), true]);
      const ms = await play(pairs);
      alive = ms.map(winnerOf);
      if (alive.length === 1) { result.winner = alive[0]; result.runnerUp = ms[0].home === alive[0] ? ms[0].away : ms[0].home; }
    }
    return result;
  } finally {
    await pool.close();
    void day;
  }
}

/** Prémios das seleções (milhões de euros de 1990, para a federação): participação, vitórias, empates e ronda alcançada. */
const NT_SCALE: Record<TournamentCode, number> = { mundial: 1, europeu: 0.6, americas: 0.4 };
const NT_STAGE: Record<string, number> = { quartos: 0.5, meias: 1.0, final: 1.5 };

export function nationalTeamPrizes(w: World, t: TournamentResult): Record<string, number> {
  const k = NT_SCALE[t.code] * priceIndex(t.year) * 1e6;
  const out: Record<string, number> = {};
  for (const team of Object.keys(t.squads)) {
    let v = 1.0;
    for (const m of t.matches) {
      if (m.home !== team && m.away !== team) continue;
      const [a, b] = m.home === team ? m.score : [m.score[1], m.score[0]];
      v += a > b ? 0.25 : a === b ? 0.1 : 0;
    }
    // Ronda mais alta alcançada (nas Américas, a final).
    const reached = t.matches.filter((m) => (m.home === team || m.away === team) && NT_STAGE[m.stage]).map((m) => NT_STAGE[m.stage]);
    if (reached.length) v += Math.max(...reached);
    if (t.winner === team) v += 3;
    out[team] = Math.round(v * k);
    (w.pendingFed ??= {})[team] = (w.pendingFed[team] ?? 0) + out[team];
  }
  return out;
}
