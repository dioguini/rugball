import { Rng } from '../../engine/src/index';
import { doubleRoundRobin, iso, seasonStart } from './calendar';
import { COUNTRIES } from './data/countries';
import { priceIndex } from './finance';
import type { Club, World } from './generate';
import { sortTable, type Fixture, type MatchRecord, type TableRow } from './season';

/** Competições continentais de clubes (documento de Clubes, Finanças e Governação). */
export interface CompDef {
  code: string; name: string; zone: 'ERU' | 'ARC';
  /** Posições da Platinum da época anterior (0 = campeão) e se entra o campeão da Silver. */
  platinum: number[]; silverChampion: boolean;
  /** Prémios em euros (preços de 1990). */
  prize: { participation: number; win: number; draw: number; first: number; second: number; rounds: Record<string, number>; winner: number };
}

const CUP_PRIZE = { participation: 1.5e6, win: 0.3e6, draw: 0.1e6, first: 0.8e6, second: 0.4e6, rounds: { r32: 0.8e6, r16: 1.2e6, qf: 2e6, sf: 3e6, final: 4e6 }, winner: 6e6 };
const TROPHY_PRIZE = { participation: 0.5e6, win: 0.1e6, draw: 0.04e6, first: 0.25e6, second: 0.12e6, rounds: { r32: 0.3e6, r16: 0.5e6, qf: 0.8e6, sf: 1.2e6, final: 1.6e6 }, winner: 2.5e6 };
const scale = (p: CompDef['prize'], k: number): CompDef['prize'] => ({
  participation: p.participation * k, win: p.win * k, draw: p.draw * k, first: p.first * k, second: p.second * k,
  rounds: Object.fromEntries(Object.entries(p.rounds).map(([r, v]) => [r, v * k])), winner: p.winner * k,
});

export const COMPETITIONS: CompDef[] = [
  { code: 'champions_cup', name: 'Rugball Champions Cup', zone: 'ERU', platinum: [0, 1], silverChampion: false, prize: CUP_PRIZE },
  { code: 'european_trophy', name: 'Rugball European Trophy', zone: 'ERU', platinum: [2, 3, 4], silverChampion: true, prize: TROPHY_PRIZE },
  { code: 'americas_cup', name: 'Rugball Americas Cup', zone: 'ARC', platinum: [0, 1], silverChampion: false, prize: scale(CUP_PRIZE, 0.8) },
  { code: 'americas_trophy', name: 'Rugball Americas Trophy', zone: 'ARC', platinum: [2, 3, 4], silverChampion: true, prize: scale(TROPHY_PRIZE, 0.8) },
];
export const INTERCONTINENTAL = { code: 'intercontinental', name: 'Rugball Intercontinental', winner: 3e6, loser: 1e6 };

/** Classificação final da época anterior, por país (para a qualificação). */
export interface Standings { platinum: string[]; silver: string[]; }

export interface CompResult {
  code: string; name: string;
  groups: Record<string, TableRow[]>;
  rounds: { stage: string; ties: { home: string; away: string; winner: string; agg: [number, number]; pens?: [number, number] }[] }[];
  winner: string | null; runnerUp: string | null;
  earnings: Record<string, number>;
}

const STAGES = ['r32', 'r16', 'qf', 'sf', 'final'];
const STAGE_FOR_SIZE: Record<number, string> = { 32: 'r32', 16: 'r16', 8: 'qf', 4: 'sf', 2: 'final' };
/** Semanas da época (a partir do 1.º sábado de agosto) para cada fase; jogos à quarta-feira. */
const GROUP_WEEKS = [5, 7, 9, 11, 13, 15];
const KO_WEEKS: Record<string, [number, number]> = { r32: [26, 27], r16: [29, 30], qf: [32, 33], sf: [35, 36], final: [39, 39] };
const wednesday = (season: number, week: number) => iso(new Date(seasonStart(season).getTime() + (week * 7 + 4) * 86400000));

/** Gere as competições continentais de uma época: sorteio, grupos, eliminatórias, final e Intercontinental. */
export class ContinentalSeason {
  readonly results: Record<string, CompResult> = {};
  private state: Record<string, {
    def: CompDef; groups: Record<string, string[]>; groupFixtures: Set<string>; koSize: number; thirds: number;
    stage: string | null; ties: { home: string; away: string; leg1?: string; leg2?: string }[];
  }> = {};
  private records = new Map<string, MatchRecord>();
  private interPlayed = false;

  constructor(private w: World, private season: number, private rng: Rng, private standings: Record<string, Standings> | undefined,
    private countries: Set<string>, private credit: (club: string, eur: number) => void) {}

  private earn(code: string, club: string, eur: number) {
    const v = Math.round(eur * priceIndex(this.season));
    this.results[code].earnings[club] = (this.results[code].earnings[club] ?? 0) + v;
    this.credit(club, v);
  }

  private clubs() { return new Map(this.w.clubs.map((c) => [c.id, c])); }

  /** Sorteio e calendário da fase de grupos. */
  initialFixtures(): Fixture[] {
    const out: Fixture[] = [];
    if (!this.standings) return out;
    const clubs = this.clubs();
    for (const def of COMPETITIONS) {
      const countries = COUNTRIES.filter((c) => c.continental === def.zone && this.countries.has(c.code) && this.standings![c.code]);
      const entrants: string[] = [];
      for (const c of countries) {
        const st = this.standings[c.code];
        for (const i of def.platinum) if (st.platinum[i]) entrants.push(st.platinum[i]);
        if (def.silverChampion && st.silver[0]) entrants.push(st.silver[0]);
      }
      if (entrants.length < 4) continue;
      const nGroups = Math.ceil(entrants.length / 4);
      let ko = 1; while (ko * 2 <= Math.floor((entrants.length * 2) / 3)) ko *= 2;
      const thirds = Math.max(0, ko - 2 * nGroups);
      // Potes pela força (orçamento); evita clubes do mesmo país no mesmo grupo.
      const sorted = [...entrants].sort((a, b) => clubs.get(b)!.budgetEUR - clubs.get(a)!.budgetEUR);
      const letters = 'ABCDEFGHIJKL'.slice(0, nGroups).split('');
      const groups: Record<string, string[]> = Object.fromEntries(letters.map((l) => [l, []]));
      for (let pot = 0; pot * nGroups < sorted.length; pot++) {
        const potClubs = sorted.slice(pot * nGroups, (pot + 1) * nGroups);
        for (let i = potClubs.length - 1; i > 0; i--) { const j = Math.floor(this.rng.next() * (i + 1)); [potClubs[i], potClubs[j]] = [potClubs[j], potClubs[i]]; }
        const free = [...letters];
        for (const club of potClubs) {
          const country = clubs.get(club)!.country;
          const ok = free.filter((l) => !groups[l].some((x) => clubs.get(x)!.country === country));
          const l = (ok.length ? ok : free)[0];
          groups[l].push(club); free.splice(free.indexOf(l), 1);
        }
      }
      this.results[def.code] = { code: def.code, name: def.name, groups: {}, rounds: [], winner: null, runnerUp: null, earnings: {} };
      const gf = new Set<string>();
      for (const l of letters) {
        const teams = groups[l].length % 2 ? [...groups[l], 'BYE'] : groups[l];
        doubleRoundRobin(teams, this.rng).forEach((games, r) => games.forEach(([home, away], k) => {
          if (home === 'BYE' || away === 'BYE') return;
          const id = `${this.season}-${def.code}-${l}-${r + 1}-${k + 1}`;
          gf.add(id);
          out.push({ id, season: this.season, comp: 'continental', competition: def.code, stage: `grupo ${l}`, country: clubs.get(home)!.country, tier: null, round: r + 1, date: wednesday(this.season, GROUP_WEEKS[r]), home, away });
        }));
        for (const c of groups[l]) this.earn(def.code, c, def.prize.participation);
      }
      this.state[def.code] = { def, groups, groupFixtures: gf, koSize: ko, thirds, stage: null, ties: [] };
    }
    return out;
  }

  /** Depois de cada data: fecha grupos e eliminatórias e marca a fase seguinte. */
  afterDate(played: MatchRecord[]): Fixture[] {
    for (const m of played) this.records.set(m.fixture.id, m);
    const out: Fixture[] = [];
    for (const st of Object.values(this.state)) {
      const def = st.def, res = this.results[def.code];
      for (const m of played) {
        if (m.fixture.competition !== def.code || !m.fixture.stage?.startsWith('grupo')) continue;
        const [h, a] = m.score;
        if (h > a) this.earn(def.code, m.fixture.home, def.prize.win); else if (a > h) this.earn(def.code, m.fixture.away, def.prize.win);
        else { this.earn(def.code, m.fixture.home, def.prize.draw); this.earn(def.code, m.fixture.away, def.prize.draw); }
      }
      if (st.stage === null && [...st.groupFixtures].every((id) => this.records.has(id))) {
        // Fim dos grupos: os 2 primeiros e os melhores terceiros seguem.
        const thirdsRows: TableRow[] = [];
        const winners: string[] = [], seconds: string[] = [];
        for (const [l, teams] of Object.entries(st.groups)) {
          const ms = [...st.groupFixtures].filter((id) => id.includes(`-${def.code}-${l}-`)).map((id) => this.records.get(id)!);
          const rows = teams.map((club) => ({ club, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, fair: 0 }));
          for (const m of ms) {
            const hr = rows.find((r) => r.club === m.fixture.home)!, ar = rows.find((r) => r.club === m.fixture.away)!;
            const [gh, ga] = m.score;
            hr.p++; ar.p++; hr.gf += gh; hr.ga += ga; ar.gf += ga; ar.ga += gh;
            if (gh > ga) { hr.w++; ar.l++; hr.pts += 3; } else if (gh < ga) { ar.w++; hr.l++; ar.pts += 3; } else { hr.d++; ar.d++; hr.pts++; ar.pts++; }
            for (const c of m.cards) (c.club === m.fixture.home ? hr : ar).fair += c.color === 'vermelho' ? 3 : c.color === 'azul' ? 2 : 1;
          }
          const sortedRows = sortTable(rows, ms.map((m) => ({ ...m, fixture: { ...m.fixture, comp: 'liga' } })) as MatchRecord[], this.rng);
          res.groups[l] = sortedRows;
          winners.push(sortedRows[0].club); seconds.push(sortedRows[1].club);
          this.earn(def.code, sortedRows[0].club, def.prize.first); this.earn(def.code, sortedRows[1].club, def.prize.second);
          if (sortedRows[2]) thirdsRows.push(sortedRows[2]);
        }
        const bestThirds = thirdsRows.sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || x.fair - y.fair || this.rng.next() - 0.5).slice(0, st.thirds).map((r) => r.club);
        const qualified = [...winners, ...seconds, ...bestThirds].slice(0, st.koSize);
        // Primeira eliminatória: vencedores de grupo (cabeças de série) contra os outros, segunda mão em casa do cabeça de série.
        const seeds = qualified.slice(0, st.koSize / 2), others = qualified.slice(st.koSize / 2);
        for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(this.rng.next() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
        st.stage = STAGE_FOR_SIZE[st.koSize];
        for (const c of qualified) this.earn(def.code, c, def.prize.rounds[st.stage] ?? 0);
        st.ties = seeds.map((s, i) => ({ home: others[i], away: s }));
        out.push(...this.koFixtures(def, st));
        continue;
      }
      // Eliminatórias: quando todas as segundas mãos (ou a final) estão jogadas, apura vencedores.
      if (st.stage && st.ties.length && st.ties.every((t) => t.leg2 && this.records.has(t.leg2))) {
        const winners: string[] = [];
        const roundRec: CompResult['rounds'][number] = { stage: st.stage, ties: [] };
        for (const t of st.ties) {
          const m2 = this.records.get(t.leg2!)!;
          const m1 = t.leg1 ? this.records.get(t.leg1)! : null;
          // Golos de cada clube no conjunto das duas mãos (ou no jogo único da final).
          const goals = (club: string, m: MatchRecord | null) => (!m ? 0 : m.fixture.home === club ? m.score[0] : m.score[1]);
          const gHome = goals(t.home, m1) + goals(t.home, m2);
          const gAway = goals(t.away, m1) + goals(t.away, m2);
          let winner = gHome > gAway ? t.home : gAway > gHome ? t.away : '';
          if (!winner && m2.shootout) winner = m2.shootout[0] > m2.shootout[1] ? m2.fixture.home : m2.fixture.away;
          if (!winner) winner = this.rng.chance(0.5) ? t.home : t.away;
          winners.push(winner);
          roundRec.ties.push({ home: t.home, away: t.away, winner, agg: [gHome, gAway], pens: m2.shootout ?? undefined });
          if (st.stage !== 'final') this.earn(def.code, winner, def.prize.rounds[STAGES[STAGES.indexOf(st.stage) + 1]] ?? 0);
        }
        res.rounds.push(roundRec);
        if (st.stage === 'final') {
          res.winner = winners[0];
          res.runnerUp = st.ties[0].home === winners[0] ? st.ties[0].away : st.ties[0].home;
          this.earn(def.code, res.winner, def.prize.winner);
          st.ties = []; st.stage = 'done';
          continue;
        }
        const next = STAGES[STAGES.indexOf(st.stage) + 1];
        for (let i = winners.length - 1; i > 0; i--) { const j = Math.floor(this.rng.next() * (i + 1)); [winners[i], winners[j]] = [winners[j], winners[i]]; }
        st.stage = next;
        st.ties = [];
        for (let i = 0; i < winners.length; i += 2) st.ties.push({ home: winners[i], away: winners[i + 1] });
        out.push(...this.koFixtures(def, st));
      }
    }
    // Intercontinental: vencedor da Champions Cup contra vencedor da Americas Cup.
    const cc = this.results['champions_cup']?.winner, ac = this.results['americas_cup']?.winner;
    if (!this.interPlayed && cc && ac) {
      this.interPlayed = true;
      const clubs = this.clubs();
      out.push({ id: `${this.season}-intercontinental`, season: this.season, comp: 'continental', competition: INTERCONTINENTAL.code, stage: 'final', country: clubs.get(cc)!.country, tier: null, round: 1, date: wednesday(this.season, 41), home: cc, away: ac, leg: 2, neutral: true });
    }
    const inter = played.find((m) => m.fixture.competition === INTERCONTINENTAL.code);
    if (inter) {
      const [h, a] = inter.score;
      const winner = h > a ? inter.fixture.home : a > h ? inter.fixture.away : inter.shootout && inter.shootout[0] > inter.shootout[1] ? inter.fixture.home : inter.fixture.away;
      const loser = winner === inter.fixture.home ? inter.fixture.away : inter.fixture.home;
      this.results[INTERCONTINENTAL.code] = { code: INTERCONTINENTAL.code, name: INTERCONTINENTAL.name, groups: {}, rounds: [{ stage: 'final', ties: [{ home: inter.fixture.home, away: inter.fixture.away, winner, agg: inter.score, pens: inter.shootout ?? undefined }] }], winner, runnerUp: loser, earnings: {} };
      this.earn(INTERCONTINENTAL.code, winner, INTERCONTINENTAL.winner);
      this.earn(INTERCONTINENTAL.code, loser, INTERCONTINENTAL.loser);
    }
    return out;
  }

  private koFixtures(def: CompDef, st: ContinentalSeason['state'][string]): Fixture[] {
    const clubs = this.clubs();
    const out: Fixture[] = [];
    const [w1, w2] = KO_WEEKS[st.stage!];
    st.ties.forEach((t, i) => {
      const base = `${this.season}-${def.code}-${st.stage}-${i + 1}`;
      if (st.stage === 'final') {
        t.leg2 = `${base}`;
        out.push({ id: t.leg2, season: this.season, comp: 'continental', competition: def.code, stage: 'final', country: clubs.get(t.home)!.country, tier: null, round: 1, date: wednesday(this.season, w2), home: t.home, away: t.away, leg: 2, neutral: true });
        return;
      }
      t.leg1 = `${base}-1`; t.leg2 = `${base}-2`;
      out.push({ id: t.leg1, season: this.season, comp: 'continental', competition: def.code, stage: st.stage!, country: clubs.get(t.home)!.country, tier: null, round: 1, date: wednesday(this.season, w1), home: t.home, away: t.away, leg: 1 });
      out.push({ id: t.leg2, season: this.season, comp: 'continental', competition: def.code, stage: st.stage!, country: clubs.get(t.away)!.country, tier: null, round: 2, date: wednesday(this.season, w2), home: t.away, away: t.home, leg: 2, firstLegOf: t.leg1 });
    });
    return out;
  }
}

export type { Club };
