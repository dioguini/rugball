import { COUNTRIES } from './data/countries';
import { currencyFor } from './data/currencies';
import { overall, type Club, type Tier, type World, type WorldPlayer } from './generate';
import type { SeasonResult } from './season';

/**
 * Finanças. Todos os valores internos estão em euros (ECU antes de 1999); o site mostra-os na moeda do país e do ano.
 * O índice de preços faz crescer receitas e salários com o tempo (inflação e crescimento do desporto).
 */
export const priceIndex = (year: number) => 1.025 ** (year - 1990);
const economy = (country: string) => COUNTRIES.find((c) => c.code === country)!.economy;
const TIER_BASE: Record<Tier, number> = { platinum: 12e6, silver: 4e6, bronze: 1.2e6 };
const SIZE: Record<Club['size'], number> = { grande: 2.2, medio: 1, pequeno: 0.6 };
const TIER_ATT: Record<Tier, number> = { platinum: 1, silver: 0.7, bronze: 0.45 };

/** Receita potencial de um clube numa época (referência para orçamentos e salários). */
export const revenuePotential = (c: Club, year: number) => TIER_BASE[c.tier] * SIZE[c.size] * economy(c.country) ** 0.9 * priceIndex(year);

/**
 * Receita esperada: base para orçamentos e para o limite salarial. Metade vem do modelo do escalão (calibrado com as
 * contas simuladas) e metade do que o clube faturou na última época no mesmo escalão, sem vendas de jogadores.
 */
const REV_CALIB: Record<Tier, number> = { platinum: 0.95, silver: 1.0, bronze: 1.3 };
export const expectedRevenue = (c: Club, year: number) => {
  const model = revenuePotential(c, year) * REV_CALIB[c.tier];
  const last = c.lastRevenue;
  if (!last || last.tier !== c.tier || year - last.year > 2) return model;
  return 0.5 * model + 0.5 * last.eur * (priceIndex(year) / priceIndex(last.year));
};

/** Valor de mercado de um jogador, em euros. */
export function marketValue(p: WorldPlayer, year: number): number {
  const age = year - Number(p.birthDate.slice(0, 4));
  const ov = overall(p);
  let f = Math.exp((ov - 60) / 8);
  if (age < 24) f *= 1 + Math.max(0, p.hidden.potencial - ov) / 35;
  if (age > 29) f *= 0.82 ** (age - 29);
  if (p.pos === 'P' || p.pos === 'C') f *= 1.15;
  const country = p.clubId.split('-').slice(0, p.clubId.startsWith('GB-') ? 2 : 1).join('-');
  const eco = COUNTRIES.find((c) => c.code === country)?.economy ?? 1;
  return Math.round((380e3 * f * eco ** 0.9 * priceIndex(year)) / 1000) * 1000;
}

/** Salário mínimo de uma divisão (contratos de formação de quem entra pelo draft ou pela academia). */
export const rookieWage = (club: Club, year: number) => Math.round({ platinum: 60e3, silver: 25e3, bronze: 10e3 }[club.tier] * economy(club.country) ** 0.9 * priceIndex(year) / 100) * 100;

/** Prémios da liga: parte do valor dos direitos de TV do país, repartida pelos 5 primeiros de cada divisão. */
const LEAGUE_PRIZE_SHARE: Record<Tier, number> = { platinum: 0.12, silver: 0.03, bronze: 0.01 };
const TOP5 = [0.36, 0.24, 0.17, 0.13, 0.1];

/**
 * Salário que o clube pode oferecer a um jogador: a fatia que lhe cabe numa massa salarial de 60% da receita esperada,
 * repartida pela qualidade dos jogadores do plantel.
 */
export function wageOffer(c: Club, p: WorldPlayer, year: number, squad: WorldPlayer[]): number {
  const weight = (q: WorldPlayer) => Math.exp((overall(q) - 60) / 9);
  const total = squad.reduce((s, q) => s + weight(q), 0) + (squad.includes(p) ? 0 : weight(p));
  return Math.round((0.56 * expectedRevenue(c, year) * weight(p)) / Math.max(1e-9, total) / 100) * 100;
}

/** Salário anual que um jogador pede a um clube, em euros. */
export function wageFor(p: WorldPlayer, club: Club, year: number): number {
  // O salário paga a qualidade atual (o potencial só conta para o valor de transferência).
  const age = year - Number(p.birthDate.slice(0, 4));
  const current = 380e3 * Math.exp((overall(p) - 60) / 8) * (age > 31 ? 0.85 ** (age - 31) : 1) * economy(club.country) ** 0.9 * priceIndex(year);
  const base = current * 0.14 * (0.85 + 0.15 * SIZE[club.size]);
  const floor = { platinum: 60e3, silver: 25e3, bronze: 10e3 }[club.tier] * economy(club.country) ** 0.9 * priceIndex(year);
  return Math.round(Math.max(base, floor) / 100) * 100;
}

export interface Ledger { tickets: number; transfersIn: number; transfersOut: number; fines: number; homeGames: number; attendance: number; prizes?: number; }
export const emptyLedger = (): Ledger => ({ tickets: 0, transfersIn: 0, transfersOut: 0, fines: 0, homeGames: 0, attendance: 0, prizes: 0 });

/** Assistência e receita de bilheteira de um jogo em casa. */
export function gate(c: Club, year: number, opts: { derby: boolean; form: number; rngNext: () => number }): { attendance: number; revenue: number } {
  const wanted = c.fans * 0.09 * TIER_ATT[c.tier] * (0.8 + 0.4 * opts.form) * (opts.derby ? 1.4 : 1) * (0.9 + 0.2 * opts.rngNext());
  const attendance = Math.round(Math.min(c.stadium.capacity, wanted));
  const price = 16 * economy(c.country) ** 0.5 * TIER_ATT[c.tier] * priceIndex(year);
  return { attendance, revenue: attendance * price };
}

export interface Accounts {
  club: string; season: number; currency: string; perEUR: number;
  revenue: { tv: number; tickets: number; members: number; sponsors: number; merchandising: number; prizes: number; transfers: number };
  expenses: { wages: number; staff: number; transfers: number; academyMedical: number; stadium: number; pensions: number; fines: number };
  totalRevenue: number; totalExpenses: number; result: number; cashEnd: number; wageRatio: number;
  sanctions: string[];
}

const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

/**
 * Contas da época de cada clube dos países que jogaram, e castigos financeiros:
 * acima do limite salarial (70% das receitas) ou com dívida grave, primeiro multa, depois proibição de inscrever,
 * depois perda de pontos; dívida acima de uma época de receitas dá falência e descida administrativa à Bronze.
 */
export function closeAccounts(w: World, res: SeasonResult, ledgers: Map<string, Ledger>): { accounts: Accounts[]; bankrupt: string[] } {
  const year = res.season;
  const played = new Set(Object.keys(res.champions));
  const accounts: Accounts[] = [];
  const bankrupt: string[] = [];
  for (const country of played) {
    const clubs = w.clubs.filter((c) => c.country === country);
    // Direitos de transmissão vendidos em conjunto pela federação: 75% para a Platinum (metade igual, metade por mérito), 17% Silver, 8% Bronze.
    const pool = clubs.reduce((s, c) => s + revenuePotential(c, year), 0) * 0.33;
    const fx = currencyFor(country, year);
    for (const tier of ['platinum', 'silver', 'bronze'] as Tier[]) {
      const table = res.tables[`${country}:${tier}`] ?? [];
      table.forEach((row, i) => {
        const c = w.clubs.find((x) => x.id === row.club)!;
        const R = revenuePotential(c, year);
        const n = table.length;
        const merit = (n - i) / ((n * (n + 1)) / 2);
        const tv = tier === 'platinum' ? pool * 0.75 * (0.5 / n + 0.5 * merit) : tier === 'silver' ? (pool * 0.17) / n : (pool * 0.08) / n;
        const L = ledgers.get(c.id) ?? emptyLedger();
        const form = 1 - i / n;
        const revenue = {
          tv, tickets: L.tickets,
          members: c.members * 55 * economy(country) ** 0.5 * TIER_ATT[tier] * priceIndex(year),
          sponsors: R * 0.16 * (0.8 + 0.4 * form),
          merchandising: c.fans * 1.2 * economy(country) ** 0.5 * TIER_ATT[tier] * priceIndex(year),
          // Prémios da liga para os 5 primeiros (o campeão leva a maior parte) e prémios das competições continentais.
          prizes: (i < 5 ? pool * LEAGUE_PRIZE_SHARE[tier] * TOP5[i] : 0) + (L.prizes ?? 0),
          transfers: L.transfersIn,
        };
        const players = w.players.filter((p) => p.clubId === c.id);
        const wages = players.reduce((s, p) => s + p.salaryEUR, 0);
        const pensions = (c.pensions ?? []).filter((x) => x.until >= year).reduce((s, x) => s + x.amountEUR, 0);
        const expenses = {
          wages, staff: wages * 0.18, transfers: L.transfersOut,
          // Academia e departamento médico: cerca de 7% a 10% das receitas esperadas, conforme o investimento do clube.
          academyMedical: ((c.academy + c.staff.diagnostico + c.staff.recuperacao) / 150) * 0.075 * expectedRevenue(c, year),
          stadium: c.stadium.capacity * 5 * priceIndex(year), pensions, fines: L.fines,
        };
        const totalRevenue = sum(revenue), totalExpenses = sum(expenses);
        const result = totalRevenue - totalExpenses;
        c.cash = (c.cash ?? 0) + result;
        c.lastRevenue = { year, tier, eur: totalRevenue - revenue.transfers };
        const wageRatio = wages / Math.max(1, totalRevenue);
        const sanctions: string[] = [];
        const overCap = wageRatio > 0.7 || c.cash < -0.3 * totalRevenue;
        if (overCap) {
          c.strikes = (c.strikes ?? 0) + 1;
          if (c.strikes === 1) { const fine = totalRevenue * 0.02; c.cash -= fine; sanctions.push(`multa de ${Math.round(fine)} €`); }
          else if (c.strikes === 2) { c.sanctions = { ...c.sanctions, banUntil: year + 1 }; sanctions.push('proibição de inscrever jogadores'); }
          else { c.sanctions = { ...c.sanctions, points: 6 }; sanctions.push('perda de 6 pontos na época seguinte'); }
        } else c.strikes = 0;
        if (c.cash < -1.0 * totalRevenue) { bankrupt.push(c.id); sanctions.push('falência: descida administrativa à Bronze'); }
        accounts.push({
          club: c.id, season: year, currency: fx.code, perEUR: fx.perEUR, revenue, expenses, totalRevenue, totalExpenses, result,
          cashEnd: c.cash, wageRatio, sanctions,
        });
      });
    }
  }
  return { accounts, bankrupt };
}

/** Falência: o clube desce à Bronze, as dívidas são reestruturadas e os lugares vagos são ocupados pelos seguintes. */
export function applyBankruptcies(w: World, res: SeasonResult, bankrupt: string[]) {
  for (const id of bankrupt) {
    const c = w.clubs.find((x) => x.id === id)!;
    const from = c.tier;
    if (from === 'bronze') { c.cash = -0.3 * revenuePotential(c, res.season); continue; }
    c.tier = 'bronze';
    c.cash = -0.3 * revenuePotential(c, res.season);
    c.strikes = 0;
    res.movements.push({ club: id, country: c.country, from, to: 'bronze', reason: 'falencia' });
    // Sobe quem ficou logo atrás dos lugares de subida em cada divisão abaixo.
    const fillFrom = (tier: Tier, below: Tier) => {
      const table = res.tables[`${c.country}:${below}`].map((r) => r.club);
      const cand = table.find((cid) => w.clubs.find((x) => x.id === cid)!.tier === below && cid !== id);
      if (cand) { w.clubs.find((x) => x.id === cand)!.tier = tier; res.movements.push({ club: cand, country: c.country, from: below, to: tier, reason: 'vaga_por_falencia' }); }
      return cand;
    };
    if (from === 'platinum') { fillFrom('platinum', 'silver'); fillFrom('silver', 'bronze'); }
    else fillFrom('silver', 'bronze');
  }
}
