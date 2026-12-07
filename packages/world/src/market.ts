import { crisisFactor } from './events';
import { formationSlots, type Pos, type Rng } from '../../engine/src/index';
import { overall, type Club, type Tier, type World, type WorldPlayer } from './generate';
import { AGENT_FEE, expectedRevenue, wageBase, marketValue, negotiate, rookieWage, SIGNING_BONUS, wageFor, wageOffer, type Ledger, emptyLedger } from './finance';
import { ageAt, countryOfClub, freeIdOf, isFree, Squads } from './squads';
import { COUNTRIES } from './data/countries';

export interface TransferRec {
  season: number; window: 'verao' | 'inverno'; pid: string; name: string; pos: string; age: number; overall: number;
  from: string; to: string; feeEUR: number; salaryEUR: number; type: 'definitiva' | 'livre';
}

const TIER_RANK: Record<Tier, number> = { platinum: 0, silver: 1, bronze: 2 };
const TIER_TARGET: Record<Tier, number> = { platinum: 74, silver: 66, bronze: 58 };
const SPEND: Record<string, number> = { ambicioso: 0.25, populista: 0.2, prudente: 0.1 };

/** Contratos que acabam: o clube renova com quem conta; os outros ficam livres (sem custo de transferência). */
export function renewContracts(w: World, year: number, rng: Rng, countries: Set<string>, ledgers?: Map<string, Ledger>): { renewed: number; released: number } {
  let renewed = 0, released = 0;
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const median = new Map<string, number>();
  for (const c of w.clubs) {
    if (!countries.has(c.country)) continue;
    const ovs = w.players.filter((p) => p.clubId === c.id).map(overall).sort((a, b) => a - b);
    median.set(c.id, ovs[Math.floor(ovs.length / 2)] ?? 50);
  }
  const wageBill = new Map<string, number>();
  const squads = new Map<string, WorldPlayer[]>();
  for (const p of w.players) { wageBill.set(p.clubId, (wageBill.get(p.clubId) ?? 0) + p.salaryEUR); squads.set(p.clubId, [...(squads.get(p.clubId) ?? []), p]); }
  for (const p of w.players) {
    const c = clubs.get(p.clubId);
    if (!c || !countries.has(c.country) || p.loanFrom || p.contractUntil > year) continue;
    const age = ageAt(p, year + 1);
    // Renova-se com quem conta para o onze, com os jovens e com quem dá profundidade a baixo custo.
    const wanted = age <= 33 && (overall(p) >= median.get(c.id)! - 8 || age < 24 || p.salaryEUR <= rookieWage(c, year + 1) * 1.6);
    // O clube oferece a fatia que pode pagar; o jogador aceita se chegar a 65% do que pede. Com folga, o empresário
    // arranca parte da diferença (ver negotiate em finance.ts).
    const asks = wageFor(p, c, year + 1);
    const offer = Math.max(rookieWage(c, year + 1), wageOffer(c, p, year + 1, squads.get(c.id) ?? []));
    const newWage = negotiate(asks, offer);
    const accepts = offer >= asks * 0.65;
    const fits = wageBill.get(c.id)! - p.salaryEUR + newWage <= 0.61 * wageBase(c, year + 1);
    if (wanted && accepts && fits && rng.chance(0.9)) {
      wageBill.set(c.id, wageBill.get(c.id)! - p.salaryEUR + newWage);
      p.salaryEUR = newWage;
      p.contractUntil = year + 1 + (age < 26 ? rng.int(2, 4) : rng.int(1, 3));
      // Prémio de renovação (conta para a época seguinte).
      if (ledgers) { const L = ledgers.get(c.id) ?? emptyLedger(); L.bonuses = (L.bonuses ?? 0) + SIGNING_BONUS.renovacao * newWage; ledgers.set(c.id, L); }
      renewed++;
    } else {
      wageBill.set(c.id, wageBill.get(c.id)! - p.salaryEUR);
      p.clubId = freeIdOf(c.country);
      p.salaryEUR = 0;
      released++;
    }
  }
  return { renewed, released };
}

/** Primeira época profissional: até lá (10 épocas amadoras, 1990/91 a 1999/2000) os clubes ricos não têm ambição extra. */
export const PRO_ERA = 2000;

/**
 * Ambição desportiva: um clube mais rico do que a mediana da sua divisão quer um onze melhor (e pode pagá-lo);
 * um mais pobre contenta-se com menos. +6 pontos de alvo por cada vez que duplica a receita da mediana.
 */
export function ambition(revenue: number, median: number): number {
  if (!(median > 0) || !(revenue > 0)) return 0;
  return Math.max(-6, Math.min(12, 6 * Math.log2(revenue / median)));
}

/** Posição mais fraca na formação do treinador do clube, titulares ou primeiro suplente (para saber onde reforçar). */
function weakestSpot(w: World, c: Club, squad: WorldPlayer[], extra = 0): { pos: Pos; ov: number } | null {
  const coach = w.coaches.find((k) => k.id === c.coachId);
  if (!coach) return null;
  const need = new Map<Pos, number>();
  for (const s of formationSlots(coach.style)) need.set(s.pos, (need.get(s.pos) ?? 0) + 1);
  let worst: { pos: Pos; ov: number; deficit: number } | null = null;
  for (const [pos, k] of need) {
    const ovs = squad.filter((p) => p.pos === pos).map(overall).sort((a, b) => b - a);
    const ov = ovs[k - 1] ?? 30;
    // O primeiro suplente também conta (lesões, cansaço e castigos), com um alvo 6 pontos abaixo.
    const depth = TIER_TARGET[c.tier] + extra - 6 - (ovs[k] ?? 30);
    const starter = TIER_TARGET[c.tier] + extra - ov;
    const deficit = Math.max(starter, depth);
    if (!worst || deficit > worst.deficit) worst = { pos, ov: starter >= depth ? ov : (ovs[k] ?? 30), deficit };
  }
  return worst && worst.deficit > -4 ? worst : null;
}

/**
 * Janela de transferências: cada clube procura reforçar a posição mais fraca do onze, dentro do orçamento e do
 * limite salarial (70% das receitas). Compra no país, no estrangeiro (até 30% do plantel) ou entre os livres.
 */
export function transferWindow(w: World, year: number, window: 'verao' | 'inverno', rng: Rng, countries: Set<string>,
  ledgers: Map<string, Ledger>, presidents: Map<string, string>): TransferRec[] {
  const recs: TransferRec[] = [];
  const sq = new Squads(w, rng, year, window === 'verao' ? 'v' : 'i');
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const effYear = window === 'verao' ? year + 1 : year;
  const ledger = (id: string) => { let l = ledgers.get(id); if (!l) { l = emptyLedger(); ledgers.set(id, l); } return l; };
  const order = w.clubs.filter((c) => countries.has(c.country) && !(c.sanctions?.banUntil && c.sanctions.banUntil >= effYear));
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  // Os clubes da Platinum vão primeiro ao mercado.
  order.sort((a, b) => TIER_RANK[a.tier] - TIER_RANK[b.tier]);
  const byClub = new Map<string, WorldPlayer[]>();
  const rebuild = () => { byClub.clear(); for (const p of w.players) byClub.set(p.clubId, [...(byClub.get(p.clubId) ?? []), p]); };
  rebuild();
  // Receita mediana de cada divisão (todos os países do mercado), para medir a ambição de cada clube.
  const medians = new Map<Tier, number>();
  for (const t of ['platinum', 'silver', 'bronze'] as Tier[]) {
    const rs = order.filter((c) => c.tier === t).map((c) => expectedRevenue(c, effYear)).sort((a, b) => a - b);
    medians.set(t, rs[Math.floor(rs.length / 2)] ?? 0);
  }

  for (const c of order) {
    const R = expectedRevenue(c, effYear);
    const extra = effYear >= PRO_ERA ? ambition(R, medians.get(c.tier)!) : 0;
    let budget = Math.max(0, (c.cash ?? 0) * 0.5) + R * (SPEND[presidents.get(c.presidentId) ?? 'prudente'] ?? 0.15) * (c.policy?.spend ?? 1);
    const maxDeals = window === 'verao' ? (extra >= 6 ? 4 : 3) : 1;
    for (let k = 0; k < maxDeals; k++) {
      const squad = byClub.get(c.id) ?? [];
      const spot = weakestSpot(w, c, squad, extra);
      if (!spot || (window === 'inverno' && TIER_TARGET[c.tier] + extra - spot.ov < 6)) break;
      const wages = squad.reduce((s, p) => s + p.salaryEUR, 0);
      const wageRoom = 0.61 * wageBase(c, effYear) - wages;
      const foreign = squad.filter((p) => p.nationality !== c.country).length;
      let best: { p: WorldPlayer; fee: number; wage: number; bonus: number; score: number } | null = null;
      for (const p of w.players) {
        if (p.pos !== spot.pos || p.clubId === c.id || p.loanFrom) continue;
        // Uma geração de ouro fica junta pelo menos duas épocas antes de os grandes a poderem comprar.
        if (p.golden && year - p.golden < 2) continue;
        const ov = overall(p);
        if (ov < spot.ov + 3) continue;
        const age = ageAt(p, effYear);
        if (age > 31) continue;
        if (p.nationality !== c.country && foreign >= 7) continue;
        const free = isFree(p);
        const fromCountry = countryOfClub(p.clubId);
        if (!countries.has(fromCountry)) continue;
        const seller = free ? null : clubs.get(p.clubId);
        if (!free && !seller) continue;
        // Fora do continente só por exceção; fora do país só se o mercado for desse país ou de um clube com mais nível.
        const sameContinent = COUNTRIES.find((x) => x.code === fromCountry)?.continental === COUNTRIES.find((x) => x.code === c.country)?.continental;
        if (!sameContinent && rng.next() > 0.15) continue;
        let fee = 0;
        let sellerMustSell = false;
        if (seller) {
          const rel = TIER_RANK[seller.tier] - TIER_RANK[c.tier];
          const sellerWages = (byClub.get(seller.id) ?? []).reduce((s2, q) => s2 + q.salaryEUR, 0);
          // Em crise, o clube tem de vender (credores e plano de pagamento da dívida).
          const mustSell = sellerWages > 0.64 * expectedRevenue(seller, effYear) || crisisFactor(seller, effYear) < 1;
          sellerMustSell = mustSell;
          fee = marketValue(p, effYear) * (rel < 0 ? 1.6 : rel === 0 ? 1.3 : 1.0) * (mustSell ? 0.75 : 1);
          // Um titular custa mais.
          const sellerSquad = byClub.get(seller.id) ?? [];
          if (sellerSquad.filter((q) => q.pos === p.pos && overall(q) > ov).length < 2) fee *= 1.25;
          // O jogador só quer ir para um clube do mesmo nível ou melhor (ou com um aumento grande).
          const offered = Math.min(wageFor(p, c, effYear), wageOffer(c, p, effYear, squad));
          if (rel < 0 && !mustSell && offered < p.salaryEUR * 1.4) continue;
        }
        // O comprador oferece o que pode pagar; o jogador aceita se chegar a 80% do que pede.
        // Um clube mais rico do que a mediana, com folga salarial, pode pagar acima da fatia normal (até 15% da receita por jogador).
        const asks = wageFor(p, c, effYear);
        const room = wageRoom + (squad.find((q) => q.pos === p.pos && overall(q) === spot.ov)?.salaryEUR ?? 0);
        const cap = Math.max(rookieWage(c, effYear), wageOffer(c, p, effYear, squad), extra > 0 ? Math.min(room, 0.15 * R) : 0);
        let wage = negotiate(asks, cap);
        if (wage > room) wage = Math.round(Math.max(0, room) / 100) * 100;
        if (wage < asks * 0.8) continue;
        // Ninguém muda de clube para ganhar menos: quem tem contrato só sai com um aumento (10%), salvo se o clube tiver de vender.
        if (seller && wage < p.salaryEUR * (sellerMustSell ? 0.9 : 1.1)) continue;
        const bonus = wage * (fee > 0 ? SIGNING_BONUS.definitiva : SIGNING_BONUS.livre) + fee * AGENT_FEE;
        if (fee + bonus > budget) continue;
        const score = (ov - spot.ov) + (age < 24 ? (p.hidden.potencial - ov) * 0.3 : 0) - fee / (R * 0.06) + rng.next();
        if (!best || score > best.score) best = { p, fee, wage, bonus, score };
      }
      if (!best) break;
      const { p, fee, wage, bonus } = best;
      const from = p.clubId;
      if (fee > 0) { ledger(c.id).transfersOut += fee; ledger(from).transfersIn += fee; budget -= fee; }
      // Prémio de assinatura e comissão do empresário.
      ledger(c.id).bonuses = (ledger(c.id).bonuses ?? 0) + bonus; budget -= bonus;
      recs.push({ season: year, window, pid: p.id, name: p.name, pos: p.pos, age: ageAt(p, effYear), overall: overall(p), from, to: c.id, feeEUR: Math.round(fee), salaryEUR: wage, type: fee > 0 ? 'definitiva' : 'livre' });
      p.clubId = c.id; p.salaryEUR = wage; p.contractUntil = effYear + rng.int(2, 5); p.number = sq.number(c.id);
      rebuild();
    }
  }
  // Plantéis acertados: quem compra dispensa excedentes, quem vende vai buscar jogadores livres.
  for (const c of w.clubs.filter((x) => countries.has(x.country))) sq.trim(c.id);
  for (const c of w.clubs.filter((x) => countries.has(x.country))) sq.fill(c.id, c.tier, (p) => wageFor(p, c, effYear));
  return recs;
}
