import { generateCoach, Rng, STYLES, type Attributes, type Pos, type StyleName } from '../../engine/src/index';
import { clamp } from '../../engine/src/math';
import { COUNTRIES } from './data/countries';
import { currencyFor } from './data/currencies';
import { overall, personName, SQUAD, type Club, type Tier, type World, type WorldCoach, type WorldPlayer } from './generate';
import { ageAt, Squads, TIER_LEVEL } from './squads';
import { annuity, applyBankruptcies, closeAccounts, emptyLedger, expectedRevenue, LOAN_YEARS, rookieWage, seatCost, stadiumWorks, wageBase, TIER_ATT, trainingQuality, wageFor, type Accounts, type FederationAccounts, type Ledger } from './finance';
import { investReserves, type InvestmentRec } from './investments';
import { stadiumExpansions, updateSupporters, type MembersReport } from './supporters';
import { renewContracts, transferWindow, type TransferRec } from './market';
import type { SeasonResult } from './season';
import { EVENT_RATES, seasonEvents, type WorldEvent } from './events';
import { adaptCoaches, adaptPresidents, leaderLevels, learnTactics, seasonScores, styleShares, type PolicyChange, type StyleChange } from './adapt';

export interface PlayerConfig { curvas_idade_pct_pico: { idades: number[]; fisica: number[]; tecnica: number[]; mental: number[] }; }
export interface OffSeasonReport {
  season: number;
  retired: { pid: string; name: string; age: number; club: string; reason: string }[];
  draft: { pid: string; name: string; club: string; country: string; pick: number; overall: number; potencial: number }[];
  academy: { pid: string; club: string; loanedTo?: string }[];
  signings: { pid: string; club: string; overall: number }[];
  coaches: { club: string; out: string; in: string; reason: string }[];
  accounts: Accounts[];
  federations: FederationAccounts[];
  bankrupt: string[];
  /** Obras nos estádios dos clubes que subiram à Platinum sem 20 000 lugares. */
  stadiums: { club: string; from: number; to: number; costEUR: number }[];
  /** Sócios no fim da época, por clube (antes e depois). */
  members: MembersReport[];
  transfers: TransferRec[];
  /** Obras e instalações pagas com as reservas (ver investments.ts). */
  investments?: InvestmentRec[];
  /** Investidores, crises e gerações de ouro (ver events.ts). */
  events?: WorldEvent[];
  /** Treinadores que mudaram de estilo e fatia de cada estilo depois do defeso (ver adapt.ts). */
  tactics?: { changes: StyleChange[]; shares: Record<string, number> };
  /** Presidentes que mudaram a política de gastos (ver adapt.ts). */
  policies?: PolicyChange[];
  contracts: { renewed: number; released: number };
  wageCuts: { club: string; cut: number }[];
}

const FISICA: (keyof Attributes)[] = ['velocidade', 'aceleracao', 'resistencia', 'forca', 'impulsao', 'agilidade', 'equilibrio', 'robustez'];
const MENTAL: (keyof Attributes)[] = ['posicionamento', 'visao', 'compostura', 'disciplina'];
const group = (a: keyof Attributes) => (FISICA.includes(a) ? 'fisica' : MENTAL.includes(a) ? 'mental' : 'tecnica');

function curveAt(cfg: PlayerConfig, g: 'fisica' | 'tecnica' | 'mental', age: number): number {
  const c = cfg.curvas_idade_pct_pico, ages = c.idades, v = c[g];
  if (age <= ages[0]) return v[0];
  if (age >= ages[ages.length - 1]) return v[v.length - 1] - (age - ages[ages.length - 1]) * 4;
  for (let i = 0; i < ages.length - 1; i++) if (age <= ages[i + 1]) return v[i] + ((v[i + 1] - v[i]) * (age - ages[i])) / (ages[i + 1] - ages[i]);
  return v[v.length - 1];
}

export const physicalIndex = (p: WorldPlayer) =>
  (p.attrs.velocidade + p.attrs.aceleracao + p.attrs.resistencia + p.attrs.forca + p.attrs.impulsao + p.attrs.agilidade) / 6;

/**
 * Evolução anual: os jovens crescem em direção ao potencial; depois do pico, as capacidades seguem as curvas de idade.
 * A qualidade do treino do clube (0 a 99, 50 é a média) acelera o crescimento e atrasa o declínio.
 */
export function evolvePlayer(p: WorldPlayer, rng: Rng, cfg: PlayerConfig, season: number, regular: boolean, train = 50) {
  const age = ageAt(p, season);
  const emp = p.hidden.empenho / 99;
  const tq = (train - 50) / 50;
  const ov = overall(p);
  for (const a of Object.keys(p.attrs) as (keyof Attributes)[]) {
    let v = p.attrs[a];
    if (age <= 23) {
      const room = Math.max(0, p.hidden.potencial - ov) / Math.max(1, p.hidden.potencial - 30);
      v += rng.range(0, 6) * (0.5 + 0.7 * emp) * (regular ? 1 : 0.6) * Math.min(1, room * 3) * (1 + 0.2 * tq);
    } else {
      // Um empenho alto atrasa o declínio cerca de 2 anos.
      const effAge = age - 2 * (emp - 0.5) * 2 - 0.75 * tq;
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
  const report: OffSeasonReport = { season, retired: [], draft: [], academy: [], signings: [], coaches: [], accounts: [], federations: [], bankrupt: [], stadiums: [], members: [], transfers: [], contracts: { renewed: 0, released: 0 }, wageCuts: [] };
  // 0. Contas da época e castigos financeiros (antes de mexer nos plantéis).
  const ledgers = new Map<string, Ledger>(Object.entries(res.ledgers ?? {}));
  const acc = closeAccounts(w, res, ledgers);
  report.accounts = acc.accounts; report.bankrupt = acc.bankrupt; report.federations = acc.federations;
  // Classificação final (antes das falências) para a qualificação continental da época seguinte.
  w.lastStandings = { ...(w.lastStandings ?? {}) };
  for (const country of played) w.lastStandings[country] = { platinum: res.tables[`${country}:platinum`].map((r) => r.club), silver: res.tables[`${country}:silver`].map((r) => r.club) };
  applyBankruptcies(w, res, acc.bankrupt);
  // Investidores e crises (os efeitos começam na época seguinte).
  const presType = new Map(w.presidents.map((p) => [p.id, p.personality]));
  report.events = seasonEvents(w, rng.fork('acontecimentos'), played, season, (c) => expectedRevenue(c, next), (id) => presType.get(id));
  // Estádios: quem sobe à Platinum sem 20 000 lugares sentados tem de os construir.
  report.stadiums = stadiumWorks(w, res, next);
  // Contas da época seguinte que já começam no defeso (obras, prémios de renovação, transferências de verão).
  const nextLedgers = new Map<string, Ledger>();
  // Sócios (morrem, desistem, entram), adeptos, prestígio e contratos de patrocínio; aumentos de estádios cheios.
  report.members = updateSupporters(w, res, rng.fork('socios'), season);
  // Pontos por jogo acima do que a receita fazia esperar: base da adaptação de presidentes e treinadores (adapt.ts).
  const scores = seasonScores(w, res, season);
  report.policies = adaptPresidents(w, report.accounts, report.members, scores, next);
  {
    const occ = new Map<string, number>();
    for (const [id, L] of ledgers) {
      const c = w.clubs.find((x) => x.id === id);
      if (c && L.homeGames) occ.set(id, L.attendance / (L.homeGames * c.stadium.capacity));
    }
    report.stadiums.push(...stadiumExpansions(w, rng.fork('estadios'), next, occ, TIER_ATT, (id) => presType.get(id), (c) => expectedRevenue(c, next), seatCost, annuity, LOAN_YEARS));
    // Reservas acima do que o presidente quer guardar: obras e instalações (o custo sai logo da tesouraria).
    // Antes, cada presidente ajusta a política de gastos ao que viu na época; os clubes copiam as instalações dos da frente.
    report.investments = investReserves(w, rng.fork('investimentos'), played, next, occ, (id) => presType.get(id), nextLedgers, leaderLevels(w, res));
  }
  // Cláusulas de descida e prémios de subida nos contratos: quem desce ganha 40% menos, quem sobe 15% mais.
  const rank: Record<Tier, number> = { platinum: 0, silver: 1, bronze: 2 };
  for (const mv of res.movements) {
    const f = rank[mv.to] > rank[mv.from] ? 0.6 : rank[mv.to] < rank[mv.from] ? 1.15 : 1;
    if (f !== 1) for (const p of w.players) if (p.clubId === mv.club) p.salaryEUR = Math.round(p.salaryEUR * f);
  }
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  w.retired ??= [];

  // 1. Evolução (titulares habituais crescem mais).
  const squads = new Map<string, WorldPlayer[]>();
  for (const p of w.players) if (inPlay(p.clubId)) squads.set(p.clubId, [...(squads.get(p.clubId) ?? []), p]);
  for (const [, squad] of squads) {
    const regulars = new Set<string>();
    for (const pos of ['G', 'L', 'M', 'P', 'E', 'C'] as Pos[]) {
      const n = { G: 3, L: 2, M: 2, P: 1, E: 2, C: 1 }[pos];
      squad.filter((p) => p.pos === pos).sort((a, b) => overall(b) - overall(a)).slice(0, n).forEach((p) => regulars.add(p.id));
    }
    const club = clubs.get(squad[0]?.clubId ?? '');
    const train = club ? trainingQuality(club) : 50;
    for (const p of squad) evolvePlayer(p, rng, cfg, next, regulars.has(p.id), p.loanFrom ? 50 : train);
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
    // Exclusão por lesão na cabeça: o clube paga 50% do último salário durante 8 anos.
    if (reason === 'exclusao_lesao_cabeca') { const club = clubs.get(p.clubId); if (club) (club.pensions ??= []).push({ pid: p.id, amountEUR: Math.round(p.salaryEUR * 0.5), until: season + 8 }); }
    report.retired.push({ pid: p.id, name: p.name, age, club: p.clubId, reason });
    w.retired.push({ id: p.id, name: p.name, nationality: p.nationality, birthDate: p.birthDate, pos: p.pos, lastClub: p.clubId, season, reason });
  }
  w.players = w.players.filter((p) => !leaving.has(p.id));
  for (const p of w.players) if (p.carryOut === 8) p.carryOut = 4;
  // Empréstimos acabam ao fim de uma época: o jogador volta ao clube de origem.
  for (const p of w.players) if (p.loanFrom && p.draftSeason !== undefined && p.draftSeason < season) { p.clubId = p.loanFrom; p.loanFrom = undefined; }

  const sq = new Squads(w, rng, season, 'd');
  const squadOf = (id: string) => sq.of(id);
  const needPos = (id: string) => sq.needPos(id);
  const makePlayer = (pos: Pos, country: string, age: number, level: number, clubId: string, boost: number) => sq.makePlayer(pos, country, age, level, clubId, boost);
  const number = (club: string) => sq.number(club);

  for (const country of played) {
    const table = res.tables[`${country}:bronze`];
    // 3. Academias: cada clube forma 0 a 2 jogadores; os da Silver e da Platinum começam emprestados a um clube da Bronze.
    const bronzeNow = w.clubs.filter((c) => c.country === country && c.tier === 'bronze');
    for (const c of w.clubs.filter((x) => x.country === country)) {
      // Geração de ouro: rara, num clube médio ou pequeno da Platinum ou da Silver. 4 a 6 talentos que ficam juntos no clube.
      if ((c.tier === 'platinum' || c.tier === 'silver') && c.size !== 'grande' && rng.chance(EVENT_RATES.golden)) {
        const k = rng.int(4, 6);
        const pos = Array.from({ length: k }, () => rng.pick(SQUAD));
        const ids: string[] = [];
        for (const [gi, ps] of pos.entries()) {
          // Um ou dois craques e os outros bons jogadores (potencial cerca de 80 a 88).
          const p = makePlayer(ps, country, rng.int(18, 19), TIER_LEVEL.silver - 6 + (c.academy - 50) / 6, c.id, gi < 1 || (gi === 1 && rng.chance(0.4)) ? rng.range(30, 40) : rng.range(15, 25));
          p.golden = season; p.number = number(c.id); p.salaryEUR = rookieWage(c, next); p.contractUntil = next + rng.int(3, 4);
          w.players.push(p); ids.push(p.id);
          report.academy.push({ pid: p.id, club: c.id });
        }
        const best = ids.map((id) => w.players.find((p) => p.id === id)!).sort((a, b) => b.hidden.potencial - a.hidden.potencial)[0];
        (report.events ??= []).push({ kind: 'geracao_ouro', club: c.id, season, players: ids, text: `Geração de ouro na academia do ${c.name}: ${k} talentos de uma vez (o maior, ${best.name}, potencial ${best.hidden.potencial})` });
      }
      const n = rng.chance(c.academy / 120) ? (rng.chance(c.academy / 250) ? 2 : 1) : 0;
      for (let i = 0; i < n; i++) {
        const p = makePlayer(rng.pick(SQUAD), country, 18, TIER_LEVEL.bronze - 4 + (c.academy - 50) / 6, c.id, rng.range(10, 30) * (c.academy / 70));
        if (c.tier !== 'bronze' && bronzeNow.length) {
          const to = bronzeNow.sort((a, b) => squadOf(a.id).length - squadOf(b.id).length)[0];
          p.loanFrom = c.id; p.clubId = to.id;
          report.academy.push({ pid: p.id, club: c.id, loanedTo: to.id });
        } else report.academy.push({ pid: p.id, club: c.id });
        p.number = number(p.clubId);
        p.salaryEUR = rookieWage(clubs.get(p.clubId)!, next);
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
        p.salaryEUR = rookieWage(clubs.get(clubId)!, next);
        w.players.push(p);
        report.draft.push({ pid: p.id, name: p.name, club: clubId, country, pick: ++pick, overall: overall(p), potencial: p.hidden.potencial });
      }
    }
    // 5. Plantéis acima de 25 (formados, empréstimos que regressam): dispensa-se quem sobra.
    for (const c of w.clubs.filter((x) => x.country === country)) sq.trim(c.id);
    // 6. Os outros clubes completam o plantel com jogadores livres (dispensados, não escolhidos no draft e outros).
    const byTier = w.clubs.filter((c) => c.country === country).sort((a, b) => ['platinum', 'silver', 'bronze'].indexOf(a.tier) - ['platinum', 'silver', 'bronze'].indexOf(b.tier));
    for (const c of byTier) sq.fill(c.id, c.tier, (p) => wageFor(p, c, next), pool, (p) => report.signings.push({ pid: p.id, club: c.id, overall: overall(p) }));
  }

  // 7. Treinadores (antes do mercado de verão, para o plantel ser montado para quem o vai treinar).
  // Reputação pelos resultados; despedimentos face ao que a receita do clube fazia esperar; reformas; mercado de treinadores.
  learnTactics(w, res, scores);
  const styleNames = Object.keys(STYLES) as StyleName[];
  const styleRel = new Map<StyleName, { sum: number; n: number }>(styleNames.map((s) => [s, { sum: 0, n: 0 }]));
  const vacancies: Club[] = [];
  for (const [key, table] of Object.entries(res.tables)) {
    const tier = key.split(':')[1] as Tier;
    const n = table.length;
    const meanPpg = table.reduce((s2, r) => s2 + r.pts / Math.max(1, r.p), 0) / Math.max(1, n);
    const byRevenue = [...table].sort((a, b) => expectedRevenue(clubs.get(b.club)!, season) - expectedRevenue(clubs.get(a.club)!, season)).map((r) => r.club);
    table.forEach((row, i) => {
      const club = clubs.get(row.club)!;
      const coach = w.coaches.find((k) => k.id === club.coachId);
      if (!coach) return;
      const st = styleRel.get(coach.style)!; st.sum += row.pts / Math.max(1, row.p) - meanPpg; st.n++;
      coach.reputation = Math.round(clamp(coach.reputation + (i === 0 ? 6 : 0) + (tier === 'platinum' ? 1 : 0) + (n / 2 - i) * 0.4, 1, 99));
      const relegated = res.movements.some((m) => m.club === club.id && m.to !== m.from && (m.reason === 'descida' || m.reason === 'playoff') && ['platinum', 'silver', 'bronze'].indexOf(m.to) > ['platinum', 'silver', 'bronze'].indexOf(m.from));
      const bad = i >= n - 4;
      // Abaixo do esperado: um clube rico a meio da tabela despede com mais facilidade do que um pequeno no mesmo lugar.
      const below = (i - byRevenue.indexOf(row.club)) / n;
      const age = ageAt(coach, next);
      const retires = age >= 60 && rng.chance((age - 58) / 12);
      const fired = !retires && rng.chance(relegated ? 0.5 : below >= 0.4 ? 0.45 : bad ? 0.25 : below >= 0.25 ? 0.2 : 0.05);
      if (!retires && !fired) return;
      coach.clubId = null;
      coach.leftClub = season;
      if (retires) coach.retired = true;
      club.coachId = null as unknown as string;
      vacancies.push(club);
      report.coaches.push({ club: club.id, out: coach.id, in: '', reason: retires ? 'reforma' : 'despedimento' });
    });
  }
  // Os estilos que deram resultado na época são os mais copiados pelos treinadores que começam a carreira.
  const styleWeight = styleNames.map((s) => {
    const r = styleRel.get(s)!;
    return (s === 'equilibrio' ? 2.2 : 1) * Math.exp(4 * clamp(r.n ? r.sum / r.n : 0, -0.4, 0.4));
  });
  // Mercado de treinadores: os clubes mais ricos escolhem primeiro; podem ir buscar o treinador de um clube mais pequeno.
  const wealth = (c: Club) => expectedRevenue(c, next);
  const tierRank = (c: Club) => ['platinum', 'silver', 'bronze'].indexOf(c.tier);
  const queue = [...vacancies].sort((a, b) => tierRank(a) - tierRank(b) || wealth(b) - wealth(a));
  const moved = new Set<string>();
  const free = w.coaches.filter((k) => !k.clubId && !k.retired && ageAt(k, next) < 63 && (k.leftClub ?? 0) >= season - 4);
  for (let qi = 0; qi < queue.length; qi++) {
    const club = queue[qi];
    const country = COUNTRIES.find((c) => c.code === club.country)!;
    const R = wealth(club);
    const fresh = Array.from({ length: 3 }, () => {
      const base = generateCoach(rng, sq.newId('co'), styleNames[rng.weighted(styleWeight)]);
      return { ...base, name: personName(rng, country.culture), nationality: club.country, birthDate: `${next - rng.int(32, 50)}-06-01`, clubId: null, reputation: Math.round(clamp(rng.normal(35, 10), 5, 80)), traits: [rng.pick(['calmo', 'explosivo', 'irónico', 'paternal', 'polémico'])] } as WorldCoach;
    });
    // Treinadores com sucesso em clubes com menos de dois terços da receita aceitam a subida (só Platinum e Silver).
    const poachable = club.tier === 'bronze' ? [] : w.coaches.filter((k) => {
      if (!k.clubId || moved.has(k.id) || k.reputation < 55) return false;
      const from = clubs.get(k.clubId);
      return !!from && played.has(from.country) && wealth(from) < (2 / 3) * R;
    });
    const score = (k: WorldCoach) => k.reputation + rng.normal(0, 5) - (k.nationality === club.country ? 0 : 4);
    const cands: WorldCoach[] = [...free, ...poachable, ...fresh];
    let best = cands[0]; let bestScore = -Infinity;
    for (const k of cands) { const sc = score(k); if (sc > bestScore) { best = k; bestScore = sc; } }
    const fromClub = best.clubId ? clubs.get(best.clubId) : undefined;
    if (fresh.includes(best)) w.coaches.push(best);
    else if (!fromClub) free.splice(free.indexOf(best), 1);
    if (fromClub) { fromClub.coachId = null as unknown as string; queue.push(fromClub); report.coaches.push({ club: fromClub.id, out: best.id, in: '', reason: `saída para ${club.id}` }); }
    best.clubId = club.id;
    moved.add(best.id);
    club.coachId = best.id;
    const rec = report.coaches.find((r) => r.club === club.id && r.in === '');
    if (rec) rec.in = best.id;
  }
  // Quem ficou no clube revê a tática à luz da época (os que chegaram trazem o seu estilo).
  {
    const arrived = new Set(report.coaches.map((r) => r.in));
    const stayed = new Set(w.coaches.filter((k) => k.clubId && !arrived.has(k.id)).map((k) => k.id));
    report.tactics = { changes: adaptCoaches(w, rng.fork('taticas'), scores, stayed), shares: styleShares(w, played) };
  }

  // Mercado de verão: renovações, transferências e plantéis acertados.
  report.contracts = renewContracts(w, season, rng, played, nextLedgers);
  const presidents = new Map(w.presidents.map((p) => [p.id, p.personality]));
  report.transfers = transferWindow(w, season, 'verao', rng.fork('verao'), played, nextLedgers, presidents);
  // As transferências de verão contam para as contas da época seguinte.
  w.pendingLedgers = Object.fromEntries(nextLedgers);
  for (const p of w.players) if (p.salaryEUR === 0 && !p.clubId.endsWith('-LIVRE')) { const c = clubs.get(p.clubId); if (c) p.salaryEUR = wageFor(p, c, next); }
  // Ajuste salarial: quem fica acima do limite rescinde com os jogadores mais caros para a qualidade que têm
  // (primeiro os suplentes) e substitui-os por jogadores livres mais baratos.
  const sqm = new Squads(w, rng, season, 'r');
  for (const c of w.clubs.filter((x) => played.has(x.country))) {
    const cap = 0.6 * wageBase(c, next);
    let squad = sqm.of(c.id);
    let bill = squad.reduce((s2, p) => s2 + p.salaryEUR, 0);
    let guard = 0;
    while (bill > cap && guard++ < ((c.cash ?? 0) < 0 ? 6 : 3)) {
      const ovs = squad.map(overall).sort((a, b) => b - a);
      const starterCut = ovs[10] ?? 0;
      const cand = squad.filter((p) => !p.loanFrom && !(p.golden && ageAt(p, next) < 22)).sort((a, b) =>
        (b.salaryEUR / Math.exp(overall(b) / 10)) * (overall(b) < starterCut ? 2 : 1) - (a.salaryEUR / Math.exp(overall(a) / 10)) * (overall(a) < starterCut ? 2 : 1))[0];
      if (!cand) break;
      cand.clubId = `${c.country}-LIVRE`; cand.salaryEUR = 0;
      report.contracts.released++;
      sqm.fill(c.id, c.tier, (p) => Math.round(wageFor(p, c, next) * 0.8));
      squad = sqm.of(c.id);
      bill = squad.reduce((s2, p) => s2 + p.salaryEUR, 0);
    }
    // O resto do excesso resolve-se com uma redução salarial negociada com todo o plantel.
    if (bill > cap) { const f = cap / bill; for (const p of squad) p.salaryEUR = Math.round(p.salaryEUR * f); report.wageCuts.push({ club: c.id, cut: Math.round((1 - f) * 100) }); }
  }
  void emptyLedger;

  // 8. Orçamentos da nova época: receita potencial da nova divisão, na moeda e no câmbio do ano seguinte.
  for (const c of w.clubs) {
    if (!played.has(c.country)) continue;
    c.budgetEUR = Math.round(expectedRevenue(c, next) / 1000) * 1000;
    const fx = currencyFor(c.country, next);
    c.budgetLocal = Math.round(c.budgetEUR * fx.perEUR);
    c.currency = fx.code;
  }
  w.season = next;
  void inPlay;
  return report;
}
export type { Club };
