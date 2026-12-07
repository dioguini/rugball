import type { Rng } from '../../engine/src/index';
import type { Club, World } from './generate';
import { emptyLedger, expectedRevenue, facilitiesOf, investBase, seatCost, TIER_ATT, type Ledger } from './finance';
import { stadiumDemand } from './supporters';

/**
 * Investimento das reservas: um clube com dinheiro acima da reserva que o presidente quer guardar gasta parte do excesso
 * em obras e instalações. Cada melhoria tem retorno decrescente (o nível seguinte custa mais) e um preço que depende do mercado do país (investBase), não só da receita do clube, e despesa anual
 * de manutenção ou de salários (ver closeAccounts em finance.ts).
 */
export interface InvestmentRec {
  club: string;
  kind: 'ampliacao' | 'conforto' | 'centro_treinos' | 'academia' | 'equipa_tecnica';
  costEUR: number;
  detail: string;
}

/** Reserva que o presidente quer manter, em épocas de receita esperada, e fatia do excesso que investe por ano. */
const RESERVE: Record<string, number> = { prudente: 1.0, populista: 0.5, ambicioso: 0.4 };
const SHARE: Record<string, number> = { prudente: 0.3, populista: 0.5, ambicioso: 0.6 };
const STAFF_LABEL = { adjunto: 'treinador adjunto', preparadorFisico: 'preparador físico', diagnostico: 'diagnóstico médico', recuperacao: 'recuperação' } as const;

interface Option { kind: InvestmentRec['kind']; cost: number; value: number; apply: () => string }

export function investReserves(w: World, rng: Rng, played: Set<string>, next: number, occupancy: Map<string, number>,
  presidentType: (id: string) => string | undefined, ledgers: Map<string, Ledger>,
  leaders?: Map<string, { training: number; academy: number; staff: number; comfort: number }>): InvestmentRec[] {
  const out: InvestmentRec[] = [];
  for (const c of w.clubs) {
    if (!played.has(c.country)) continue;
    wear(c);
    const R = expectedRevenue(c, next);
    if (!(R > 0)) continue;
    const pt = presidentType(c.presidentId) ?? 'prudente';
    const spend = c.policy?.spend ?? 1;
    const free = (c.cash ?? 0) - (RESERVE[pt] ?? 1) / spend * R;
    if (free < 0.05 * R) continue;
    let budget = free * Math.min(0.9, (SHARE[pt] ?? 0.3) * spend);
    const options = optionsFor(c, investBase(c, next), next, occupancy.get(c.id));
    // Copiar os da frente: o que os três primeiros da liga têm a mais pesa mais na escolha.
    const lead = leaders?.get(`${c.country}:${c.tier}`);
    const fac = facilitiesOf(c);
    const own = { centro_treinos: fac.training, academia: c.academy, equipa_tecnica: (c.staff.adjunto + c.staff.preparadorFisico + c.staff.diagnostico + c.staff.recuperacao) / 4, conforto: fac.comfort * 15 } as Record<string, number>;
    const top = lead && { centro_treinos: lead.training, academia: lead.academy, equipa_tecnica: lead.staff, conforto: lead.comfort * 15 } as Record<string, number>;
    const copy = (k: string) => (top && own[k] != null ? 1 + 0.6 * Math.max(0, Math.min(1, (top[k] - own[k]) / 15)) : 1);
    // Prioridade pelo valor (o que falta mais), com o gosto de cada presidente.
    const ranked = options.map((o) => ({ o, k: o.value * copy(o.kind) * rng.range(0.6, 1.4) })).sort((a, b) => b.k - a.k).map((x) => x.o);
    let done = 0;
    for (const o of ranked) {
      if (done >= 3) break;
      if (o.cost > budget) continue;
      const detail = o.apply();
      c.cash = (c.cash ?? 0) - o.cost;
      budget -= o.cost;
      const L = ledgers.get(c.id) ?? emptyLedger();
      L.investments = (L.investments ?? 0) + o.cost;
      ledgers.set(c.id, L);
      out.push({ club: c.id, kind: o.kind, costEUR: Math.round(o.cost), detail });
      done++;
    }
  }
  return out;
}

/**
 * Desgaste anual: acima do nível normal da divisão, o centro de treinos envelhece, a academia e a equipa técnica perdem
 * gente para outros clubes. Perde-se 10% da diferença por época; manter-se no topo obriga a investir sempre.
 */
const BASELINE = { platinum: 62, silver: 52, bronze: 42 } as const;
function wear(c: Club) {
  const base = BASELINE[c.tier];
  const down = (v: number) => (v > base ? v - Math.max(1, Math.round(0.1 * (v - base))) : v);
  const fac = facilitiesOf(c);
  fac.training = down(fac.training);
  c.academy = down(c.academy);
  for (const k of Object.keys(c.staff) as (keyof Club['staff'])[]) c.staff[k] = down(c.staff[k]);
}

function optionsFor(c: Club, B: number, next: number, occ: number | undefined): Option[] {
  const fac = facilitiesOf(c);
  const seat = seatCost(c.country, next);
  const cap = c.stadium.capacity;
  const opts: Option[] = [];
  // Ampliação do estádio: só com o estádio quase sempre cheio e procura bem acima da lotação; a câmara paga um quarto.
  const demand = stadiumDemand(c, TIER_ATT[c.tier]);
  if (occ != null && occ >= 0.9 && demand >= 1.08 * cap && !(c.stadium.works ?? []).some((x) => next - x.year < 8)) {
    const to = Math.round(Math.min(90000, cap * 1.3, demand * 1.05) / 500) * 500;
    if (to > cap) {
      const cost = (to - cap) * seat * 0.75;
      opts.push({ kind: 'ampliacao', cost, value: 3, apply: () => {
        (c.stadium.works ??= []).push({ year: next, from: cap, to, costEUR: Math.round(cost) });
        c.stadium.capacity = to;
        return `estádio de ${cap} para ${to} lugares, pago com as reservas`;
      } });
    }
  }
  // Conforto: bancadas cobertas, camarotes, restauração. Cada nível sobe o preço médio do bilhete e a manutenção.
  if (fac.comfort < 5) {
    const lvl = fac.comfort + 1;
    opts.push({ kind: 'conforto', cost: cap * seat * 0.08 * lvl, value: (c.tier === 'platinum' ? 2.4 : 1.6) * (1 - fac.comfort / 6), apply: () => {
      fac.comfort = lvl;
      if (!c.stadium.covered) { c.stadium.covered = true; return 'bancadas cobertas'; }
      return lvl >= 3 ? `camarotes e zonas de hospitalidade (nível ${lvl})` : `melhorias de conforto no estádio (nível ${lvl})`;
    } });
  }
  // Centro de treinos: os jogadores evoluem melhor e declinam mais devagar (ver evolvePlayer).
  if (fac.training < 95) {
    opts.push({ kind: 'centro_treinos', cost: B * 0.04 * Math.exp((fac.training - 50) / 25), value: 2.6 * (99 - fac.training) / 50, apply: () => {
      const from = fac.training; fac.training = Math.min(99, fac.training + 8);
      return `centro de treinos (${from} para ${fac.training})`;
    } });
  }
  // Academia: mais e melhores jogadores formados no clube.
  if (c.academy < 95) {
    opts.push({ kind: 'academia', cost: B * 0.035 * Math.exp((c.academy - 50) / 25), value: 2.2 * (99 - c.academy) / 50, apply: () => {
      const from = c.academy; c.academy = Math.min(99, c.academy + 6);
      return `academia (${from} para ${c.academy})`;
    } });
  }
  // Equipa técnica: contrata melhor para o lugar mais fraco (custa mais em salários todos os anos).
  const keys = Object.keys(STAFF_LABEL) as (keyof typeof STAFF_LABEL)[];
  const low = keys.reduce((a, b) => (c.staff[b] < c.staff[a] ? b : a));
  if (c.staff[low] < 95) {
    opts.push({ kind: 'equipa_tecnica', cost: B * 0.015 * Math.exp((c.staff[low] - 50) / 25), value: 2.4 * (99 - c.staff[low]) / 50, apply: () => {
      const from = c.staff[low]; c.staff[low] = Math.min(99, from + 8);
      return `${STAFF_LABEL[low]} (${from} para ${c.staff[low]})`;
    } });
  }
  return opts;
}
