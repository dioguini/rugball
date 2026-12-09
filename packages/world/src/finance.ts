import { COUNTRIES } from './data/countries';
import { currencyFor } from './data/currencies';
import { overall, type Club, type Tier, type World, type WorldPlayer } from './generate';
import type { SeasonResult } from './season';
import { crisisFactor, debtService, investorInjection } from './events';
import { Rng } from '../../engine/src/index';
import { continentalScores, ensureSupporters, feeShare, sponsorBonus, stadiumDemand } from './supporters';

/**
 * Finanças. Todos os valores internos estão em euros (ECU antes de 1999); o site mostra-os na moeda do país e do ano.
 * O índice de preços faz crescer receitas e salários com o tempo (inflação e crescimento do desporto).
 */
export const priceIndex = (year: number) => 1.025 ** (year - 1990);
const economy = (country: string) => COUNTRIES.find((c) => c.code === country)!.economy;
const TIER_BASE: Record<Tier, number> = { platinum: 12e6, silver: 4e6, bronze: 1.2e6 };
const SIZE: Record<Club['size'], number> = { grande: 2.2, medio: 1, pequeno: 0.6 };
export const TIER_ATT: Record<Tier, number> = { platinum: 1, silver: 0.7, bronze: 0.45 };

/** Receita potencial de um clube numa época (referência para orçamentos e salários). */
export const revenuePotential = (c: Club, year: number) => TIER_BASE[c.tier] * SIZE[c.size] * economy(c.country) ** 0.9 * priceIndex(year);

/**
 * Receita esperada: base para orçamentos e para o limite salarial. Metade vem do modelo do escalão (calibrado com as
 * contas simuladas) e metade do que o clube faturou na última época no mesmo escalão, sem vendas de jogadores.
 */
const REV_CALIB: Record<Tier, number> = { platinum: 1.0, silver: 1.0, bronze: 1.3 };
export const expectedRevenue = (c: Club, year: number) => {
  const model = revenuePotential(c, year) * REV_CALIB[c.tier];
  const last = c.lastRevenue;
  const base = !last || last.tier !== c.tier || year - last.year > 2 ? model : 0.5 * model + 0.5 * last.eur * (priceIndex(year) / priceIndex(last.year));
  // Um investidor junta a injeção anual; uma crise corta parte da receita (ver events.ts).
  return Math.max(0.3 * base, base * crisisFactor(c, year) - debtService(c, year)) + investorInjection(c, year);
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
/**
 * Base salarial: a receita esperada mais uma parte das reservas acima de meia época de receita. Um clube que acumula
 * dinheiro (por exemplo, com a venda de jogadores) pode pagar mais salários, e as reservas vão-se gastando.
 */
export const RESERVE_TO_WAGES = 0.15;
export function wageBase(c: Club, year: number): number {
  const R = expectedRevenue(c, year);
  return Math.max(0.35 * R, R + RESERVE_TO_WAGES * Math.max(0, (c.cash ?? 0) - 0.5 * R) - DEBT_WEIGHT * fixedObligations(c, year));
}

/**
 * Compromissos que vêm antes dos salários: prestação do estádio, pensões e um quarto da dívida (paga em cerca de
 * quatro anos). Pesam mais do que um euro de receita no limite salarial, para o clube conseguir mesmo pagá-los.
 */
export const DEBT_WEIGHT = 1.25;
export function fixedObligations(c: Club, year: number): number {
  const loan = c.stadium.loan && c.stadium.loan.until >= year ? c.stadium.loan.annualEUR : 0;
  const pensions = (c.pensions ?? []).filter((x) => x.until >= year).reduce((s, x) => s + x.amountEUR, 0);
  return loan + pensions + 0.25 * Math.max(0, -(c.cash ?? 0));
}

/** Nível geral dos salários pedidos (fração do valor de referência da qualidade do jogador). */
export const WAGE_LEVEL = 0.17;

export function wageOffer(c: Club, p: WorldPlayer, year: number, squad: WorldPlayer[]): number {
  const weight = (q: WorldPlayer) => Math.exp((overall(q) - 60) / 9);
  const total = squad.reduce((s, q) => s + weight(q), 0) + (squad.includes(p) ? 0 : weight(p));
  return Math.round((0.56 * wageBase(c, year) * weight(p)) / Math.max(1e-9, total) / 100) * 100;
}

/**
 * Riqueza de um clube aos olhos de um jogador e do seu empresário: receita esperada face à de um clube médio da mesma
 * divisão e país, mais uma parte das reservas acima de uma época de receita (o mercado sabe quem tem dinheiro parado).
 */
export function clubWealth(c: Club, year: number): number {
  const R = expectedRevenue(c, year);
  const ref = TIER_BASE[c.tier] * economy(c.country) ** 0.9 * priceIndex(year) * REV_CALIB[c.tier];
  return (R + 0.15 * Math.max(0, (c.cash ?? 0) - R)) / ref;
}

/**
 * Base de preço das obras e contratações de técnicos: média geométrica entre a receita do clube e a de um clube típico
 * da Platinum do país. Um centro de treinos custa mais ou menos o mesmo a toda a gente; só os ricos chegam ao topo.
 */
export function investBase(c: Club, year: number): number {
  const ref = TIER_BASE.platinum * economy(c.country) ** 0.9 * priceIndex(year);
  return Math.sqrt(Math.max(0, expectedRevenue(c, year)) * ref);
}

/** Peso da riqueza do clube no salário pedido: um clube com o dobro da receita paga cerca de 30% mais pelo mesmo jogador. */
export const wealthFactor = (c: Club, year: number) => Math.max(0.75, Math.min(1.9, clubWealth(c, year) ** 0.4));

/** Parte da folga entre o pedido e o que o clube pode oferecer que o empresário consegue para o jogador. */
export const AGENT_SHARE = 0.35;
/** Salário acordado: o que o jogador pede, mais a parte da folga que o empresário arranca; nunca acima da oferta. */
export const negotiate = (asks: number, offer: number) => Math.round((offer >= asks ? asks + AGENT_SHARE * (offer - asks) : offer) / 100) * 100;
/** Prémios de assinatura (o jogador e o empresário): metade do salário anual numa transferência livre, 15% com transferência, 20% numa renovação. */
export const SIGNING_BONUS = { livre: 0.5, definitiva: 0.15, renovacao: 0.2 };
/** Comissão do empresário numa transferência, paga pelo comprador. */
export const AGENT_FEE = 0.06;

/** Salário anual que um jogador pede a um clube, em euros. */
export function wageFor(p: WorldPlayer, club: Club, year: number): number {
  // O salário paga a qualidade atual (o potencial só conta para o valor de transferência).
  const age = year - Number(p.birthDate.slice(0, 4));
  const current = 380e3 * Math.exp((overall(p) - 60) / 8) * (age > 31 ? 0.85 ** (age - 31) : 1) * economy(club.country) ** 0.9 * priceIndex(year);
  const base = current * WAGE_LEVEL * wealthFactor(club, year);
  const floor = { platinum: 60e3, silver: 25e3, bronze: 10e3 }[club.tier] * economy(club.country) ** 0.9 * priceIndex(year);
  return Math.round(Math.max(base, floor) / 100) * 100;
}

export interface Ledger { tickets: number; transfersIn: number; transfersOut: number; fines: number; homeGames: number; attendance: number; prizes?: number; membersAttendance?: number;
  /** Prémios de assinatura e comissões de empresários. */ bonuses?: number; /** Obras e instalações pagas com as reservas (ver investments.ts). */ investments?: number; }
export const emptyLedger = (): Ledger => ({ tickets: 0, transfersIn: 0, transfersOut: 0, fines: 0, homeGames: 0, attendance: 0, prizes: 0, membersAttendance: 0, bonuses: 0, investments: 0 });

/**
 * Assistência e receita de bilheteira de um jogo em casa. Os sócios têm prioridade nos lugares; os outros adeptos
 * ficam com o que sobra. A lotação do estádio limita a assistência.
 */
export function gate(c: Club, year: number, opts: { derby: boolean; form: number; rngNext: () => number }): { attendance: number; members: number; revenue: number } {
  const k = (opts.derby ? 1.4 : 1) * (0.9 + 0.2 * opts.rngNext());
  const mWanted = c.members * 0.3 * TIER_ATT[c.tier] * (0.8 + 0.4 * opts.form) * k;
  const wanted = stadiumDemand(c, TIER_ATT[c.tier], opts.form) * k;
  const attendance = Math.round(Math.min(c.stadium.capacity, wanted));
  const members = Math.round(Math.min(attendance, mWanted));
  // Conforto (bancadas cobertas, camarotes, restauração): cada nível sobe o preço médio do bilhete 6%.
  const price = 16 * economy(c.country) ** 0.5 * TIER_ATT[c.tier] * priceIndex(year) * (1 + 0.06 * facilitiesOf(c).comfort);
  return { attendance, members, revenue: attendance * price };
}

/** Instalações do clube (criadas na primeira vez a partir da equipa técnica e do estádio). */
export function facilitiesOf(c: Club): { training: number; comfort: number } {
  if (!c.facilities) c.facilities = { training: Math.round((c.staff.adjunto + c.staff.preparadorFisico) / 2), comfort: c.stadium.covered ? 1 : 0 };
  return c.facilities;
}
/** Qualidade do treino (0 a 99): centro de treinos, adjunto e preparador físico. */
export const trainingQuality = (c: Club) => (facilitiesOf(c).training + c.staff.adjunto + c.staff.preparadorFisico) / 3;
/** Qualidade do departamento médico (0 a 99): diagnóstico e recuperação. */
export const medicalQuality = (c: Club) => (c.staff.diagnostico + c.staff.recuperacao) / 2;
/** Média da equipa técnica (adjunto, preparador físico, diagnóstico e recuperação). */
export const staffQuality = (c: Club) => (c.staff.adjunto + c.staff.preparadorFisico + c.staff.diagnostico + c.staff.recuperacao) / 4;

/** Imposto sobre o lucro do ano. */
export const PROFIT_TAX = 0.25;
/** Fundação do clube: parte da receita doada, só com reservas positivas. */
export const FOUNDATION_SHARE: Record<Tier, number> = { platinum: 0.015, silver: 0.01, bronze: 0.005 };

/** Quota anual de um sócio adulto, em euros: depende da economia do país, da divisão e da inflação. */
export const memberFee = (c: Club, year: number) => Math.round(75 * economy(c.country) ** 0.5 * TIER_ATT[c.tier] * priceIndex(year));

/** Lugares sentados mínimos para jogar na Platinum (requisito para subir). */
export const PLATINUM_MIN_SEATS = 20000;
/**
 * Custo de construir um lugar sentado (euros). A câmara municipal paga metade (é a regra habitual em obras deste tipo);
 * o clube paga a outra metade com um empréstimo a 25 anos a 4%.
 */
export const seatCost = (country: string, year: number) => 1000 * economy(country) ** 0.5 * priceIndex(year);
export const PUBLIC_SHARE = 0.5;
export const LOAN_YEARS = 25;
const LOAN_RATE = 0.04;
export const annuity = (amount: number) => (amount * LOAN_RATE) / (1 - (1 + LOAN_RATE) ** -LOAN_YEARS);

/** Prémio da federação para o campeão de cada divisão (parte dos direitos de TV). */
const FED_TITLE_PRIZE: Record<Tier, number> = { platinum: 0.025, silver: 0.006, bronze: 0.003 };

export interface Accounts {
  club: string; season: number; currency: string; perEUR: number;
  revenue: { tv: number; tickets: number; quotas: number; sponsors: number; investor: number; merchandising: number; leaguePrize: number; federationPrize: number; continentalPrizes: number; transfers: number };
  /** Investimento em obras e instalações pago com as reservas (fora do resultado: é património). */
  investments?: number;
  expenses: { wages: number; staff: number; transfers: number; signingBonuses: number; academyMedical: number; stadium: number; facilities: number; stadiumLoan: number; pensions: number; fines: number; debt: number; foundation: number; taxes: number };
  members: number; memberFee: number;
  totalRevenue: number; totalExpenses: number; result: number; cashEnd: number; wageRatio: number;
  sanctions: string[];
}

const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

/**
 * Contas da época de cada clube dos países que jogaram, e castigos financeiros:
 * acima do limite salarial (70% das receitas) ou com dívida grave, primeiro multa, depois proibição de inscrever,
 * depois perda de pontos; dívida acima de uma época de receitas dá falência e descida administrativa à Bronze.
 */
export function closeAccounts(w: World, res: SeasonResult, ledgers: Map<string, Ledger>): { accounts: Accounts[]; bankrupt: string[]; federations: FederationAccounts[] } {
  const year = res.season;
  const played = new Set(Object.keys(res.champions));
  const accounts: Accounts[] = [];
  const federations: FederationAccounts[] = [];
  const bankrupt: string[] = [];
  const cont = continentalScores(res);
  const srng = new Rng(`${w.seed}:adeptos:${year}`);
  for (const country of played) {
    const clubs = w.clubs.filter((c) => c.country === country);
    for (const c of clubs) ensureSupporters(c, year, srng.fork(c.id));
    // Direitos de transmissão vendidos em conjunto pela federação: 75% para a Platinum (metade igual, metade por mérito), 17% Silver, 8% Bronze.
    const pool = clubs.reduce((s, c) => s + revenuePotential(c, year), 0) * 0.33;
    const fx = currencyFor(country, year);
    // Federação: parte dos direitos de TV, solidariedade continental pelos clubes nas provas europeias/americanas,
    // prémios e patrocínios da seleção; paga o prémio do título, a arbitragem, a seleção e a estrutura.
    const fed: FederationAccounts = {
      country, season: year,
      revenue: { tv: pool * 0.05, continentalSolidarity: 0, nationalTeamPrizes: w.pendingFed?.[country] ?? 0, nationalTeamSponsors: pool * 0.02 },
      expenses: { titlePrizes: 0, referees: pool * 0.015, nationalTeam: pool * 0.012, operations: pool * 0.01 },
      result: 0, cashEnd: 0,
    };
    if (w.pendingFed) delete w.pendingFed[country];
    for (const tier of ['platinum', 'silver', 'bronze'] as Tier[]) {
      const table = res.tables[`${country}:${tier}`] ?? [];
      table.forEach((row, i) => {
        const c = w.clubs.find((x) => x.id === row.club)!;
        const n = table.length;
        const merit = (n - i) / ((n * (n + 1)) / 2);
        const tv = tier === 'platinum' ? pool * 0.75 * (0.5 / n + 0.5 * merit) : tier === 'silver' ? (pool * 0.17) / n : (pool * 0.08) / n;
        const L = ledgers.get(c.id) ?? emptyLedger();
        const fee = memberFee(c, year);
        const revenue = {
          tv, tickets: L.tickets,
          // Quotas anuais dos sócios.
          // Quotas: cada idade paga a sua parte (crianças, jovens e reformados pagam menos).
          quotas: c.memberAges!.reduce((s, n, b) => s + n * feeShare(b), 0) * fee,
          // Contrato de patrocínio (valor pelo prestígio, ver supporters.ts) mais prémios por objetivos na época.
          sponsors: c.sponsor!.value * priceIndex(year) * (1 + sponsorBonus(i === 0 && tier === 'platinum', cont.get(c.id) ?? 0)) * crisisFactor(c, year),
          // Injeção anual de um investidor (aumento de capital).
          investor: investorInjection(c, year),
          merchandising: c.fans * 1.2 * economy(country) ** 0.5 * TIER_ATT[tier] * priceIndex(year),
          // Prémios da liga para os 5 primeiros (o campeão leva a maior parte), prémio da federação para o campeão
          // e prémios das competições continentais.
          leaguePrize: i < 5 ? pool * LEAGUE_PRIZE_SHARE[tier] * TOP5[i] : 0,
          federationPrize: i === 0 ? pool * FED_TITLE_PRIZE[tier] : 0,
          continentalPrizes: L.prizes ?? 0,
          transfers: L.transfersIn,
        };
        fed.expenses.titlePrizes += revenue.federationPrize;
        fed.revenue.continentalSolidarity += 0.1 * revenue.continentalPrizes;
        const players = w.players.filter((p) => p.clubId === c.id);
        const wages = players.reduce((s, p) => s + p.salaryEUR, 0);
        const pensions = (c.pensions ?? []).filter((x) => x.until >= year).reduce((s, x) => s + x.amountEUR, 0);
        const R = expectedRevenue(c, year);
        const fac = facilitiesOf(c);
        const coach = w.coaches.find((k) => k.id === c.coachId);
        const expenses = {
          // Equipa técnica: o treinador (pela reputação) e o resto da equipa, mais cara quanto melhor for.
          wages, staff: R * (0.045 * (staffQuality(c) / 60) ** 1.6 + 0.015 * (0.5 + (coach?.reputation ?? 40) / 100)) * wealthFactor(c, year) ** 0.5,
          transfers: L.transfersOut,
          // Prémios de assinatura e comissões de empresários.
          signingBonuses: L.bonuses ?? 0,
          // Academia e departamento médico: cerca de 7% a 10% das receitas esperadas, conforme o investimento do clube.
          academyMedical: ((c.academy + c.staff.diagnostico + c.staff.recuperacao) / 150) * 0.075 * expectedRevenue(c, year),
          // Manutenção do estádio: mais cara com mais conforto.
          stadium: c.stadium.capacity * 5 * priceIndex(year) * (1 + 0.5 * fac.comfort),
          // Manutenção do centro de treinos.
          facilities: R * 0.012 * (fac.training / 60) ** 2,
          // Prestação do empréstimo das obras no estádio (enquanto durar, mesmo que o clube desça).
          stadiumLoan: c.stadium.loan && c.stadium.loan.until >= year ? c.stadium.loan.annualEUR : 0,
          pensions, fines: L.fines,
          // Plano de pagamento da dívida de uma crise.
          debt: debtService(c, year),
          foundation: 0, taxes: 0,
        };
        const totalRevenue = sum(revenue);
        // Fundação do clube: doa uma fatia da receita às causas do calendário, se o clube tiver reservas.
        if ((c.cash ?? 0) > 0) { expenses.foundation = totalRevenue * FOUNDATION_SHARE[tier]; c.foundation = { year, eur: expenses.foundation }; }
        // Imposto sobre o lucro do ano.
        expenses.taxes = PROFIT_TAX * Math.max(0, totalRevenue - sum(expenses));
        const totalExpenses = sum(expenses);
        const result = totalRevenue - totalExpenses;
        c.cash = (c.cash ?? 0) + result;
        c.lastRevenue = { year, tier, eur: totalRevenue - revenue.transfers - revenue.investor };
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
          club: c.id, season: year, currency: fx.code, perEUR: fx.perEUR, revenue, expenses, totalRevenue, totalExpenses, result, investments: L.investments ?? 0,
          cashEnd: c.cash, wageRatio, sanctions, members: c.members, memberFee: fee,
        });
      });
    }
    fed.result = sum(fed.revenue) - sum(fed.expenses);
    const f = w.federations.find((x) => x.country === country);
    if (f) { f.cash = (f.cash ?? 0) + fed.result; fed.cashEnd = f.cash; }
    federations.push(fed);
  }
  return { accounts, bankrupt, federations };
}

export interface FederationAccounts {
  country: string; season: number;
  revenue: { tv: number; continentalSolidarity: number; nationalTeamPrizes: number; nationalTeamSponsors: number };
  expenses: { titlePrizes: number; referees: number; nationalTeam: number; operations: number };
  result: number; cashEnd: number;
}

/**
 * Obras no estádio: um clube que sobe à Platinum sem 20 000 lugares sentados tem de os construir no defeso.
 * Faz-se uma vez: se descer, o estádio fica. A câmara paga metade; o clube paga a sua parte com um empréstimo a 25 anos.
 */
export function stadiumWorks(w: World, res: SeasonResult, year: number): { club: string; from: number; to: number; costEUR: number }[] {
  const out: { club: string; from: number; to: number; costEUR: number }[] = [];
  for (const mv of res.movements) {
    if (mv.to !== 'platinum') continue;
    const c = w.clubs.find((x) => x.id === mv.club)!;
    if (c.stadium.capacity >= PLATINUM_MIN_SEATS) continue;
    // Constrói para a procura que espera ter, com o mínimo da Platinum.
    const to = Math.max(PLATINUM_MIN_SEATS, Math.min(32000, Math.round((c.fans * 0.11) / 500) * 500));
    const cost = (to - c.stadium.capacity) * seatCost(c.country, year) * (1 - PUBLIC_SHARE);
    const prev = c.stadium.loan && c.stadium.loan.until >= year ? c.stadium.loan : null;
    c.stadium.loan = { annualEUR: Math.round(annuity(cost) + (prev?.annualEUR ?? 0)), until: year + LOAN_YEARS };
    (c.stadium.works ??= []).push({ year, from: c.stadium.capacity, to, costEUR: Math.round(cost) });
    out.push({ club: c.id, from: c.stadium.capacity, to, costEUR: Math.round(cost) });
    c.stadium.capacity = to;
  }
  return out;
}

/** Falência: o clube desce à Bronze, as dívidas são reestruturadas e os lugares vagos são ocupados pelos seguintes. */
export function applyBankruptcies(w: World, res: SeasonResult, bankrupt: string[]) {
  for (const id of bankrupt) {
    const c = w.clubs.find((x) => x.id === id)!;
    const from = c.tier;
    // Os credores perdoam parte da dívida: o clube recomeça com 10% da receita em dívida e a prestação do estádio a metade.
    c.cash = -0.1 * revenuePotential(c, res.season);
    if (c.stadium.loan) c.stadium.loan = { ...c.stadium.loan, annualEUR: Math.round(c.stadium.loan.annualEUR / 2) };
    c.strikes = 0;
    if (from === 'bronze') continue;
    c.tier = 'bronze';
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
