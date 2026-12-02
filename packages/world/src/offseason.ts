import { generateCoach, generatePlayer, Rng, STYLES, type Attributes, type Pos, type StyleName } from '../../engine/src/index';
import { clamp } from '../../engine/src/math';
import { COUNTRIES } from './data/countries';
import { currencyFor } from './data/currencies';
import { overall, personName, SQUAD, type Club, type Tier, type World, type WorldPlayer } from './generate';
import type { SeasonResult } from './season';

export interface PlayerConfig { curvas_idade_pct_pico: { idades: number[]; fisica: number[]; tecnica: number[]; mental: number[] }; }
export interface OffSeasonReport {
  season: number;
  retired: { pid: string; name: string; age: number; club: string; reason: string }[];
  draft: { pid: string; name: string; club: string; country: string; pick: number; overall: number; potencial: number }[];
  academy: { pid: string; club: string; loanedTo?: string }[];
  signings: { pid: string; club: string; overall: number }[];
  coaches: { club: string; out: string; in: string; reason: string }[];
}

const FISICA: (keyof Attributes)[] = ['velocidade', 'aceleracao', 'resistencia', 'forca', 'impulsao', 'agilidade', 'equilibrio', 'robustez'];
const MENTAL: (keyof Attributes)[] = ['posicionamento', 'visao', 'compostura', 'disciplina'];
const group = (a: keyof Attributes) => (FISICA.includes(a) ? 'fisica' : MENTAL.includes(a) ? 'mental' : 'tecnica');
const TIER_LEVEL: Record<Tier, number> = { platinum: 0, silver: -6, bronze: -12 };
const ageAt = (p: { birthDate: string }, season: number) => season - Number(p.birthDate.slice(0, 4));

function curveAt(cfg: PlayerConfig, g: 'fisica' | 'tecnica' | 'mental', age: number): number {
  const c = cfg.curvas_idade_pct_pico, ages = c.idades, v = c[g];
  if (age <= ages[0]) return v[0];
  if (age >= ages[ages.length - 1]) return v[v.length - 1] - (age - ages[ages.length - 1]) * 4;
  for (let i = 0; i < ages.length - 1; i++) if (age <= ages[i + 1]) return v[i] + ((v[i + 1] - v[i]) * (age - ages[i])) / (ages[i + 1] - ages[i]);
  return v[v.length - 1];
}

export const physicalIndex = (p: WorldPlayer) =>
  (p.attrs.velocidade + p.attrs.aceleracao + p.attrs.resistencia + p.attrs.forca + p.attrs.impulsao + p.attrs.agilidade) / 6;

/** Evolução anual: os jovens crescem em direção ao potencial; depois do pico, as capacidades seguem as curvas de idade. */
export function evolvePlayer(p: WorldPlayer, rng: Rng, cfg: PlayerConfig, season: number, regular: boolean) {
  const age = ageAt(p, season);
  const emp = p.hidden.empenho / 99;
  const ov = overall(p);
  for (const a of Object.keys(p.attrs) as (keyof Attributes)[]) {
    let v = p.attrs[a];
    if (age <= 23) {
      const room = Math.max(0, p.hidden.potencial - ov) / Math.max(1, p.hidden.potencial - 30);
      v += rng.range(0, 6) * (0.5 + 0.7 * emp) * (regular ? 1 : 0.6) * Math.min(1, room * 3);
    } else {
      // Um empenho alto atrasa o declínio cerca de 2 anos.
      const effAge = age - 2 * (emp - 0.5) * 2;
      const g = group(a);
      v *= curveAt(cfg, g, effAge + 1) / curveAt(cfg, g, effAge);
      v += rng.normal(0, 1);
    }
    p.attrs[a] = Math.round(clamp(v, 1, 99));
  }
}

const RETIRE: [number, number][] = [[32, 0.03], [33, 0.1], [35, 0.35], [37, 0.7], [40, 1]];
function retireChance(age: number): number {
  if (age < RETIRE[0][0]) return 0;
  for (let i = 0; i < RETIRE.length - 1; i++) if (age <= RETIRE[i + 1][0]) {
    const [a0, p0] = RETIRE[i], [a1, p1] = RETIRE[i + 1];
    return p0 + ((p1 - p0) * (age - a0)) / (a1 - a0);
  }
  return 1;
}

/** Fim de época para os países que jogaram esta época (os outros ficam como estavam). */
export function endOfSeason(w: World, res: SeasonResult, cfg: PlayerConfig): OffSeasonReport {
  const played = new Set(Object.keys(res.champions));
  const inPlay = (clubId: string) => played.has(clubId.split('-').slice(0, clubId.startsWith('GB-') ? 2 : 1).join('-'));
  const season = w.season;
  const next = season + 1;
  const rng = new Rng(`${w.seed}:defeso:${season}`);
  const report: OffSeasonReport = { season, retired: [], draft: [], academy: [], signings: [], coaches: [] };
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  w.retired ??= [];
  let seq = 0;
  const newId = (p: string) => `${p}${season}x${(++seq).toString(36)}`;

  // 1. Evolução (titulares habituais crescem mais).
  const squads = new Map<string, WorldPlayer[]>();
  for (const p of w.players) if (inPlay(p.clubId)) squads.set(p.clubId, [...(squads.get(p.clubId) ?? []), p]);
  for (const [, squad] of squads) {
    const regulars = new Set<string>();
    for (const pos of ['G', 'L', 'M', 'P', 'E', 'C'] as Pos[]) {
      const n = { G: 3, L: 2, M: 2, P: 1, E: 2, C: 1 }[pos];
      squad.filter((p) => p.pos === pos).sort((a, b) => overall(b) - overall(a)).slice(0, n).forEach((p) => regulars.add(p.id));
    }
    for (const p of squad) evolvePlayer(p, rng, cfg, next, regulars.has(p.id));
  }

  // 2. Reformas: lesão de exclusão, índice físico abaixo do mínimo da Bronze (45), ou vontade própria com a idade.
  const leaving = new Set<string>();
  for (const p of w.players) {
    if (!inPlay(p.clubId)) continue;
    const age = ageAt(p, next);
    let reason = '';
    if (p.carryOut === 999) reason = 'exclusao_lesao_cabeca';
    else if (physicalIndex(p) < 45 && age > 28) reason = 'indice_fisico';
    else if (rng.chance(retireChance(age) + (p.carryOut && age > 31 ? 0.15 : 0))) reason = 'voluntaria';
    if (!reason) continue;
    leaving.add(p.id);
    report.retired.push({ pid: p.id, name: p.name, age, club: p.clubId, reason });
    w.retired.push({ id: p.id, name: p.name, nationality: p.nationality, birthDate: p.birthDate, pos: p.pos, lastClub: p.clubId, season, reason });
  }
  w.players = w.players.filter((p) => !leaving.has(p.id));
  for (const p of w.players) if (p.carryOut === 8) p.carryOut = 4;
  // Empréstimos acabam ao fim de uma época: o jogador volta ao clube de origem.
  for (const p of w.players) if (p.loanFrom && p.draftSeason !== undefined && p.draftSeason < season) { p.clubId = p.loanFrom; p.loanFrom = undefined; }

  const squadOf = (id: string) => w.players.filter((p) => p.clubId === id);
  const needPos = (id: string): Pos | null => {
    const sq = squadOf(id);
    if (sq.length >= 25) return null;
    const want: Record<Pos, number> = { G: 5, L: 4, M: 5, P: 3, E: 4, C: 4 };
    for (const p of sq) want[p.pos]--;
    // Mínimos obrigatórios primeiro: 2 pontapeadores e 2 cabeceadores.
    if (want.P > 1) return 'P';
    if (want.C > 2) return 'C';
    const missing = (Object.keys(want) as Pos[]).filter((k) => want[k] > 0).sort((a, b) => want[b] - want[a]);
    return missing[0] ?? 'M';
  };
  const makePlayer = (pos: Pos, country: string, age: number, level: number, clubId: string, potentialBoost: number): WorldPlayer => {
    const c = COUNTRIES.find((x) => x.code === country)!;
    const base = generatePlayer(rng, pos, newId('pl'), 0, level);
    const ov = overall(base);
    // Potencial: raramente acima de 92 (um geracional em cada 200).
    const cap = rng.chance(0.005) ? 98 : 92;
    return {
      ...base, name: personName(rng, c.culture), nationality: country, birthDate: `${next - age}-${String(rng.int(1, 12)).padStart(2, '0')}-${String(rng.int(1, 28)).padStart(2, '0')}`,
      clubId, hidden: { potencial: Math.round(clamp(ov + potentialBoost, ov, Math.max(ov, cap))), empenho: Math.round(clamp(rng.normal(60, 15), 5, 99)), propensao: Math.round(clamp(rng.normal(25, 15), 0, 99)) },
      tendencies: [], looks: { skin: clamp(Math.round(rng.normal(2.5, 1.3)), 1, 6), hair: rng.pick(['preto', 'castanho', 'louro'] as const), beard: rng.chance(0.3) },
      salaryEUR: 0, contractUntil: next + rng.int(1, 3), draftSeason: season,
    };
  };
  const number = (club: string) => { const used = new Set(squadOf(club).map((p) => p.number)); let k = 2; while (used.has(k)) k++; return k; };

  for (const country of played) {
    const table = res.tables[`${country}:bronze`];
    // 3. Academias: cada clube forma 0 a 2 jogadores; os da Silver e da Platinum começam emprestados a um clube da Bronze.
    const bronzeNow = w.clubs.filter((c) => c.country === country && c.tier === 'bronze');
    for (const c of w.clubs.filter((x) => x.country === country)) {
      const n = rng.chance(c.academy / 120) ? (rng.chance(c.academy / 250) ? 2 : 1) : 0;
      for (let i = 0; i < n; i++) {
        const p = makePlayer(rng.pick(SQUAD), country, 18, TIER_LEVEL.bronze - 4 + (c.academy - 50) / 6, c.id, rng.range(10, 30) * (c.academy / 70));
        if (c.tier !== 'bronze' && bronzeNow.length) {
          const to = bronzeNow.sort((a, b) => squadOf(a.id).length - squadOf(b.id).length)[0];
          p.loanFrom = c.id; p.clubId = to.id;
          report.academy.push({ pid: p.id, club: c.id, loanedTo: to.id });
        } else report.academy.push({ pid: p.id, club: c.id });
        p.number = number(p.clubId);
        w.players.push(p);
      }
    }
    // 4. Draft nacional: atletas universitários do país; escolhem os clubes da Bronze, pela ordem inversa da classificação.
    const pool: WorldPlayer[] = Array.from({ length: 40 }, () => makePlayer(rng.pick(SQUAD), country, rng.int(18, 22), TIER_LEVEL.bronze - 2, '', rng.range(5, 25)));
    // Pela ordem inversa da classificação da Bronze; os clubes que desceram da Silver escolhem a seguir.
    const stayed = table ? [...table].reverse().map((r) => r.club).filter((id) => clubs.get(id)?.tier === 'bronze') : [];
    const relegated = w.clubs.filter((c) => c.country === country && c.tier === 'bronze' && !stayed.includes(c.id)).map((c) => c.id);
    const order = [...stayed, ...relegated];
    let pick = 0;
    for (let round = 0; round < 6; round++) {
      for (const clubId of order) {
        const pos = needPos(clubId);
        if (!pos || !pool.length) continue;
        pool.sort((a, b) => (b.pos === pos ? 10 : 0) + b.hidden.potencial - ((a.pos === pos ? 10 : 0) + a.hidden.potencial));
        const p = pool.shift()!;
        p.clubId = clubId; p.number = number(clubId);
        w.players.push(p);
        report.draft.push({ pid: p.id, name: p.name, club: clubId, country, pick: ++pick, overall: overall(p), potencial: p.hidden.potencial });
      }
    }
    // 5. Plantéis acima de 25 (formados, empréstimos que regressam): dispensa-se quem sobra nas posições com excesso.
    const freeId = `${country}-LIVRE`;
    const want: Record<Pos, number> = { G: 5, L: 4, M: 5, P: 3, E: 4, C: 4 };
    for (const c of w.clubs.filter((x) => x.country === country)) {
      let sq = squadOf(c.id);
      const missing = () => Math.max(0, 2 - sq.filter((p) => p.pos === 'P').length) + Math.max(0, 2 - sq.filter((p) => p.pos === 'C').length);
      while (sq.length > 25 - missing()) {
        const count = (pos: Pos) => sq.filter((p) => p.pos === pos).length;
        const value = (p: WorldPlayer) => overall(p) + (ageAt(p, next) < 23 ? (p.hidden.potencial - overall(p)) * 0.5 : 0) - (count(p.pos) > want[p.pos] ? 0 : 1000);
        const cand = sq.filter((p) => !p.loanFrom).sort((a, b) => value(a) - value(b))[0];
        if (!cand) break;
        cand.clubId = freeId;
        sq = squadOf(c.id);
      }
    }
    // 6. Os outros clubes completam o plantel com jogadores livres (dispensados, não escolhidos no draft e outros).
    const byTier = w.clubs.filter((c) => c.country === country).sort((a, b) => ['platinum', 'silver', 'bronze'].indexOf(a.tier) - ['platinum', 'silver', 'bronze'].indexOf(b.tier));
    for (const c of byTier) {
      let pos: Pos | null;
      while ((pos = needPos(c.id))) {
        const minOv = 40 + TIER_LEVEL[c.tier];
        const free = w.players.filter((x) => x.clubId === freeId && x.pos === pos && overall(x) >= minOv).sort((a, b) => overall(b) - overall(a))[0];
        let p = free ?? pool.find((x) => x.pos === pos && overall(x) >= minOv);
        if (p && !free) pool.splice(pool.indexOf(p), 1);
        if (!p) p = makePlayer(pos, country, rng.int(22, 29), TIER_LEVEL[c.tier] - 3, c.id, rng.range(0, 5));
        const isNew = !free;
        p.clubId = c.id; p.number = number(c.id);
        if (isNew) w.players.push(p);
        report.signings.push({ pid: p.id, club: c.id, overall: overall(p) });
      }
    }
  }

  // 7. Treinadores: reputação pelos resultados; despedimentos e reformas.
  for (const [key, table] of Object.entries(res.tables)) {
    const tier = key.split(':')[1] as Tier;
    table.forEach((row, i) => {
      const club = clubs.get(row.club)!;
      const coach = w.coaches.find((k) => k.id === club.coachId);
      if (!coach) return;
      const n = table.length;
      coach.reputation = Math.round(clamp(coach.reputation + (i === 0 ? 6 : 0) + (tier === 'platinum' ? 1 : 0) + (n / 2 - i) * 0.4, 1, 99));
      const relegated = res.movements.some((m) => m.club === club.id && m.to !== m.from && (m.reason === 'descida' || m.reason === 'playoff') && ['platinum', 'silver', 'bronze'].indexOf(m.to) > ['platinum', 'silver', 'bronze'].indexOf(m.from));
      const bad = i >= n - 4;
      const age = ageAt(coach, next);
      const retires = age >= 60 && rng.chance((age - 58) / 12);
      const fired = !retires && rng.chance(relegated ? 0.5 : bad ? 0.25 : 0.05);
      if (!retires && !fired) return;
      const styles = Object.keys(STYLES) as StyleName[];
      const country = COUNTRIES.find((c) => c.code === club.country)!;
      const base = generateCoach(rng, newId('co'), styles[rng.weighted(styles.map((s) => (s === 'equilibrio' ? 2.2 : 1)))]);
      const nc = { ...base, name: personName(rng, country.culture), nationality: club.country, birthDate: `${next - rng.int(32, 50)}-06-01`, clubId: club.id, reputation: Math.round(clamp(rng.normal(35, 10), 5, 80)), traits: [rng.pick(['calmo', 'explosivo', 'irónico', 'paternal', 'polémico'])] };
      coach.clubId = null;
      w.coaches.push(nc);
      club.coachId = nc.id;
      report.coaches.push({ club: club.id, out: coach.id, in: nc.id, reason: retires ? 'reforma' : 'despedimento' });
    });
  }

  // 8. Orçamentos pela nova divisão e câmbio do novo ano.
  for (const c of w.clubs) {
    if (!played.has(c.country)) continue;
    const target = (c.tier === 'platinum' ? 12e6 : c.tier === 'silver' ? 4e6 : 1.2e6) * (c.size === 'grande' ? 2.2 : c.size === 'medio' ? 1 : 0.6) *
      (COUNTRIES.find((x) => x.code === c.country)!.economy ** 0.9);
    c.budgetEUR = Math.round((c.budgetEUR * 0.6 + target * 0.4 * Math.exp(rng.normal(0, 0.1))) / 1000) * 1000;
    const fx = currencyFor(c.country, next);
    c.budgetLocal = Math.round(c.budgetEUR * fx.perEUR);
    c.currency = fx.code;
  }
  w.season = next;
  void inPlay;
  return report;
}
export type { Club };
