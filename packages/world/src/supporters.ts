/**
 * Sócios, adeptos, prestígio desportivo, patrocínios e lotação dos estádios.
 *
 * - Sócios por idades (faixas de 5 anos): todos os anos envelhecem, alguns morrem (mortalidade por idade), outros
 *   desistem (mais depois de uma época má) e entram novos (filhos de sócios e adeptos que se fazem sócios, mais depois
 *   de títulos e subidas). Um estádio pequeno trava as entradas: quem não tem lugar faz-se sócio menos vezes.
 * - Sócio n.º 1: o sócio mais antigo de cada clube tem nome; quando morre, o número passa para o seguinte.
 * - Adeptos: seguem o prestígio do clube, devagar, em vez de crescerem sem limite.
 * - Prestígio desportivo: memória de cerca de 3 épocas (classificação, títulos, provas continentais).
 * - Patrocínios: contratos de 3 épocas, com valor pelo prestígio (o tamanho conta menos), prémios por objetivos e
 *   cláusula de descida.
 * - Estádios: quem enche o estádio época após época pode aumentá-lo, se tiver dinheiro para isso.
 */
import { Rng } from '../../engine/src/index';
import { COUNTRIES } from './data/countries';
import { personName, type Club, type Tier, type World } from './generate';
import type { SeasonResult } from './season';

/** 21 faixas de 5 anos: 0–4, 5–9, …, 95–99, 100+. */
export const BANDS = 21;
const bandAge = (b: number) => b * 5 + 2.5;
/** Pirâmide de idades típica dos sócios de um clube em 1990. */
const PYRAMID = [5, 5, 5, 6, 7, 7, 7, 8, 8, 8, 8, 7, 6, 5, 4, 3, 2, 1, 0.5, 0.15, 0.05];
/** Mortalidade anual por idade (lei de Gompertz, aproximada a uma tabela de vida europeia). */
export const mortality = (b: number) => Math.min(0.6, 0.0004 * Math.exp(0.085 * (bandAge(b) - 20)));
/** Desistências anuais por idade, numa época normal. */
const quitRate = (b: number) => (b < 3 ? 0.02 : b < 6 ? 0.06 : b < 13 ? 0.035 : 0.015);
/** Fração da quota que cada idade paga: crianças 30%, jovens 60%, adultos 100%, reformados 50%. */
export const feeShare = (b: number) => (b < 3 ? 0.3 : b < 5 ? 0.6 : b < 13 ? 1 : 0.5);
/** Idades de quem se faz sócio (crianças inscritas pelos pais e adultos jovens, sobretudo). */
const JOIN_AGES = [0, 2, 2, 3, 4, 4, 3, 2, 2, 1, 1, 0.5, 0.3, 0.2, 0.1, 0, 0, 0, 0, 0, 0];
const JOIN_SUM = JOIN_AGES.reduce((a, b) => a + b, 0);
/** Adeptos que se fazem sócios por época, numa época normal e com lugar no estádio. */
const JOIN_BASE = 0.0062;

const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);

export function initMemberAges(total: number): number[] {
  const t = sum(PYRAMID);
  return PYRAMID.map((x) => (total * x) / t);
}

/** Garante os campos novos num clube de um mundo antigo (ou acabado de gerar). */
export function ensureSupporters(c: Club, year: number, rng: Rng) {
  if (!c.memberAges) c.memberAges = initMemberAges(c.members);
  if (c.fansBase == null) c.fansBase = c.fans;
  if (c.prestige == null) c.prestige = initialPrestige(c);
  if (c.prestige0 == null) c.prestige0 = c.prestige;
  if (!c.sponsor) c.sponsor = { value: sponsorValue(c), until: year + rng.int(0, 2) };
  if (!c.member1) c.member1 = newMember1(c, year, rng, rng.int(88, 97));
}

const initialPrestige = (c: Club) => (c.tier === 'platinum' ? { grande: 0.8, medio: 0.6, pequeno: 0.5 }[c.size] : c.tier === 'silver' ? 0.2 : 0.06);

function newMember1(c: Club, year: number, rng: Rng, age: number) {
  const culture = COUNTRIES.find((x) => x.code === c.country)!.culture;
  const since = Math.max(c.founded, year - age + rng.int(0, 6));
  return { name: personName(rng, culture), birthYear: year - age, since };
}

/** Pontuação desportiva de uma época (0 a cerca de 1,7): classificação, título e provas continentais. */
function seasonScore(tier: Tier, i: number, n: number, cont: number): number {
  const top = 1 - i / Math.max(1, n - 1);
  const league = tier === 'platinum' ? 0.35 + 0.5 * top + (i === 0 ? 0.15 : 0) : tier === 'silver' ? 0.1 + 0.2 * top + (i === 0 ? 0.05 : 0) : 0.02 + 0.06 * top;
  return league + cont;
}

/** Melhor resultado continental de cada clube na época (a segunda prova vale metade). */
export function continentalScores(res: SeasonResult): Map<string, number> {
  const ROUND: Record<string, number> = { r32: 0.08, r16: 0.12, qf: 0.2, sf: 0.3, final: 0.4 };
  const out = new Map<string, number>();
  const set = (club: string, v: number) => { if (v > (out.get(club) ?? 0)) out.set(club, v); };
  for (const [code, r] of Object.entries(res.continental ?? {})) {
    if (code === 'intercontinental') continue;
    const f = code.endsWith('_cup') ? 1 : 0.5;
    for (const g of Object.values(r.groups ?? {})) for (const row of g) set(row.club, 0.05 * f);
    for (const rd of r.rounds ?? []) for (const t of rd.ties) for (const c of [t.home, t.away]) set(c, (ROUND[rd.stage] ?? 0.05) * f);
    if (r.winner) set(r.winner, 0.6 * f);
  }
  return out;
}

// ---------------------------------------------------------------- patrocínios

const SIZE_BRAND: Record<Club['size'], number> = { grande: 1.45, medio: 1, pequeno: 0.78 };
const economy = (country: string) => COUNTRIES.find((c) => c.code === country)!.economy;
/** Peso do patrocínio pela divisão (visibilidade na TV). */
const TIER_SPONSOR: Record<Tier, number> = { platinum: 1, silver: 0.65, bronze: 0.75 };
/**
 * Valor anual de um contrato de patrocínio novo, em euros de 1990 (corrige-se com a inflação ao pagar).
 * Pesa sobretudo o prestígio (resultados das últimas épocas); o tamanho do clube e a economia do país também contam.
 */
export function sponsorValue(c: Club): number {
  const p = Math.max(0.03, c.prestige ?? initialPrestige(c));
  return 3.4e6 * economy(c.country) ** 0.9 * SIZE_BRAND[c.size] * TIER_SPONSOR[c.tier] * (p / 0.6) ** 1.2;
}

/** Prémios por objetivos previstos no contrato (fração do valor anual): título, eliminatórias continentais. */
export function sponsorBonus(champion: boolean, cont: number): number {
  return (champion ? 0.15 : 0) + 0.5 * cont;
}

// ---------------------------------------------------------------- bilheteira

/** Lotação que o clube encheria numa época normal (procura de sócios e adeptos). */
export function stadiumDemand(c: Club, tierAtt: number, form = 0.6): number {
  const fans = Math.max(0, c.fans - c.members);
  return (c.members * 0.3 + fans * 0.065) * tierAtt * (0.8 + 0.4 * form);
}

// ---------------------------------------------------------------- defeso

export interface MembersReport {
  club: string; from: number; to: number; joined: number; quit: number; died: number;
  /** Morte do sócio n.º 1 (e quem fica com o número). */
  member1?: { died: string; age: number; next: string };
}

/**
 * Atualiza prestígio, sócios, adeptos e contratos de patrocínio no fim da época `season` (efeitos na seguinte).
 */
export function updateSupporters(w: World, res: SeasonResult, rng: Rng, season: number): MembersReport[] {
  const next = season + 1;
  const out: MembersReport[] = [];
  const moved = new Map(res.movements.map((m) => [m.club, m]));
  const cont = continentalScores(res);
  const order: Tier[] = ['platinum', 'silver', 'bronze'];
  for (const [k, t] of Object.entries(res.tables)) {
    const tier = k.split(':')[1] as Tier;
    t.forEach((r, i) => {
      const c = w.clubs.find((x) => x.id === r.club)!;
      const crng = rng.fork(c.id);
      ensureSupporters(c, season, crng);
      const pct = i / Math.max(1, t.length - 1);
      const mv = moved.get(c.id);
      const up = mv && order.indexOf(mv.to) < order.indexOf(mv.from), down = mv && !up;
      const contScore = cont.get(c.id) ?? 0;

      // Prestígio: memória de cerca de 3 épocas.
      c.prestige = 0.6 * c.prestige! + 0.4 * seasonScore(tier, i, t.length, contScore);

      // Humor dos sócios: desistem mais depois de uma época má, entram mais depois de títulos e subidas.
      const quitMood = down ? 1.8 : i === 0 ? 0.6 : i < 3 ? 0.8 : pct > 0.75 ? 1.3 : 1;
      let appeal = down ? 0.5 : up ? 1.8 : i === 0 ? 2 : i < 3 ? 1.3 : pct > 0.75 ? 0.7 : 1;
      appeal += 1.5 * contScore;
      if (c.crisis && c.crisis.from <= next && c.crisis.until >= season) appeal *= 0.7;
      appeal *= Math.exp(crng.normal(0, 0.1));

      const a = c.memberAges!;
      const from = Math.round(sum(a));
      let died = 0, quit = 0;
      for (let b = 0; b < BANDS; b++) {
        const d = a[b] * mortality(b);
        const q = (a[b] - d) * quitRate(b) * quitMood;
        a[b] -= d + q; died += d; quit += q;
      }
      // Envelhecer: um quinto de cada faixa passa para a seguinte.
      for (let b = BANDS - 1; b > 0; b--) { const m = a[b - 1] / 5; a[b - 1] -= m; a[b] += m; }
      // Entradas: filhos de sócios (inscritos à nascença) e adeptos que se fazem sócios. Um estádio pequeno para o
      // número de sócios trava as entradas (não há lugares anuais para todos).
      const parents = a[5] + a[6] + a[7] + a[8];
      const births = parents * 0.012;
      const capFactor = 1 / (1 + from / (4 * Math.max(1000, c.stadium.capacity)));
      const pool = Math.max(0, c.fans - from);
      const adults = pool * JOIN_BASE * appeal * capFactor;
      a[0] += births;
      for (let b = 0; b < BANDS; b++) a[b] += (adults * JOIN_AGES[b]) / JOIN_SUM;
      const total = Math.max(300, Math.round(sum(a)));
      if (total > sum(a)) { const f = total / Math.max(1, sum(a)); for (let b = 0; b < BANDS; b++) a[b] *= f; }
      c.members = total;

      // Adeptos: seguem o prestígio, devagar (10% por época), à volta da base do clube.
      // A fundação do clube (doações às causas do calendário) traz um pouco de simpatia.
      const target = c.fansBase! * Math.min(3, Math.max(0.5, Math.exp(1.2 * (c.prestige - c.prestige0!)))) * (c.foundation?.year === season ? 1.03 : 1);
      c.fans = Math.max(c.members * 3, Math.round(c.fans + 0.1 * (target - c.fans) + c.fans * crng.normal(0, 0.015)));

      const rep: MembersReport = { club: c.id, from, to: c.members, joined: Math.round(births + adults), quit: Math.round(quit), died: Math.round(died) };

      // Sócio n.º 1.
      const m1 = c.member1!;
      const age1 = season - m1.birthYear;
      if (crng.chance(Math.min(0.9, 0.0004 * Math.exp(0.085 * (age1 - 20))))) {
        const nm = newMember1(c, next, crng, crng.int(Math.max(80, age1 - 12), Math.max(84, age1 - 3)));
        rep.member1 = { died: m1.name, age: age1, next: nm.name };
        c.member1 = nm;
      }
      out.push(rep);

      // Patrocínios: contrato novo quando acaba (3 épocas) ou quando o clube sobe; cláusula de descida corta 40%.
      const s = c.sponsor!;
      if (down) s.value *= 0.6;
      if (s.until <= season || up) c.sponsor = { value: sponsorValue({ ...c, tier: mv ? mv.to : c.tier }), until: next + 2 };
    });
  }
  return out;
}

/**
 * Aumento do estádio: quem o encheu (ocupação média acima de 95%) e tem procura bem acima da lotação pode aumentá-lo
 * (até 35% mais lugares, uma obra em cada 10 anos), se as contas o permitirem. Ambiciosos avançam mais vezes, prudentes menos.
 */
export function stadiumExpansions(w: World, rng: Rng, next: number, occupancy: Map<string, number>, tierAtt: Record<Tier, number>,
  presidentType: (id: string) => string | undefined, revenue: (c: Club) => number, seatCost: (country: string, year: number) => number,
  annuity: (amount: number) => number, loanYears: number): { club: string; from: number; to: number; costEUR: number }[] {
  const out: { club: string; from: number; to: number; costEUR: number }[] = [];
  for (const c of w.clubs) {
    const occ = occupancy.get(c.id);
    if (occ == null || occ < 0.95) continue;
    const demand = stadiumDemand(c, tierAtt[c.tier]);
    if (demand < 1.15 * c.stadium.capacity) continue;
    // Uma obra de cada vez: depois de mexer no estádio, o clube espera pelo menos 10 anos.
    if ((c.stadium.works ?? []).some((x) => next - x.year < 10)) continue;
    const pt = presidentType(c.presidentId);
    if (!rng.chance((pt === 'ambicioso' ? 0.25 : pt === 'prudente' ? 0.08 : 0.15) * (c.policy?.spend ?? 1))) continue;
    const to = Math.round(Math.min(90000, c.stadium.capacity * 1.35, demand * 1.05) / 500) * 500;
    if (to <= c.stadium.capacity) continue;
    // A câmara paga um quarto; o clube paga o resto com um empréstimo, se a prestação couber nas contas.
    const cost = (to - c.stadium.capacity) * seatCost(c.country, next) * 0.75;
    const prev = c.stadium.loan && c.stadium.loan.until >= next ? c.stadium.loan.annualEUR : 0;
    const annual = annuity(cost);
    if (prev + annual > 0.08 * revenue(c) || (c.cash ?? 0) < 0) continue;
    c.stadium.loan = { annualEUR: Math.round(prev + annual), until: next + loanYears };
    (c.stadium.works ??= []).push({ year: next, from: c.stadium.capacity, to, costEUR: Math.round(cost) });
    out.push({ club: c.id, from: c.stadium.capacity, to, costEUR: Math.round(cost) });
    c.stadium.capacity = to;
  }
  return out;
}
