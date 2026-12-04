/**
 * Acontecimentos que mudam o rumo de um clube: investidor que compra um clube pequeno, crise num grande (dívida
 * escondida ou presidente populista) e gerações de ouro nas academias. Dão emoção ao mundo sem o tornar aleatório:
 * são raros, têm causa e consequências que duram vários anos, e o resto (mercado, castigos) segue as regras de sempre.
 */
import { Rng } from '../../engine/src/index';
import { COUNTRIES } from './data/countries';
import { personName, type Club, type World } from './generate';

export interface WorldEvent {
  kind: 'investidor' | 'investidor_sai' | 'crise' | 'geracao_ouro';
  club: string; season: number; text: string;
  /** Jogadores da geração de ouro. */
  players?: string[];
}

/** Probabilidades por época: investidor por país, crise por clube grande (o dobro com presidente populista), geração de ouro por clube elegível. */
export const EVENT_RATES = { investor: 0.05, crisis: 0.012, golden: 0.003 };

const priceIndex = (year: number) => 1.025 ** (year - 1990);

/** Injeção anual do investidor (euros do ano). */
export function investorInjection(c: Club, year: number): number {
  const inv = c.investor;
  if (!inv || year < inv.from || year > inv.until) return 0;
  return inv.injectionEUR * (priceIndex(year) / priceIndex(inv.from));
}

/** Fator sobre os patrocínios e a receita esperada durante uma crise (os patrocinadores fogem). */
export function crisisFactor(c: Club, year: number): number {
  const k = c.crisis;
  return k && year >= k.from && year <= k.until ? 1 - k.sponsorCut : 1;
}

/** Prestação anual do plano de pagamento da dívida de uma crise (3 épocas). */
export function debtService(c: Club, year: number): number {
  const k = c.crisis;
  return k && year >= k.from && year <= k.until ? (k.debtEUR / 3) * (priceIndex(year) / priceIndex(k.from)) : 0;
}

/**
 * Sorteia os acontecimentos de um defeso (depois de fechadas as contas). `revenue(c)` é a receita esperada do clube.
 * Os efeitos começam na época seguinte (`next`).
 */
export function seasonEvents(w: World, rng: Rng, played: Set<string>, season: number, revenue: (c: Club) => number,
  presidentType: (id: string) => string | undefined): WorldEvent[] {
  const out: WorldEvent[] = [];
  const next = season + 1;
  // Candidatos a crise de todo o mundo: no máximo uma por verão, para continuar a ser um acontecimento raro.
  const crisisCands: { c: Club; populist: boolean }[] = [];
  for (const country of played) {
    const clubs = w.clubs.filter((c) => c.country === country);
    const name = COUNTRIES.find((c) => c.code === country)!;
    const plat = clubs.filter((c) => c.tier === 'platinum').map(revenue).sort((a, b) => a - b);
    const platMedian = plat[plat.length >> 1] ?? 0;
    const byRevenue = [...clubs].sort((a, b) => revenue(b) - revenue(a));
    const top4 = new Set(byRevenue.slice(0, 4).map((c) => c.id));

    // Fim do investimento: o dinheiro deixa de entrar; quem gastou à conta dele fica exposto.
    for (const c of clubs) {
      if (c.investor && c.investor.until === season) out.push({ kind: 'investidor_sai', club: c.id, season, text: `${c.investor.name} deixa o ${c.name} ao fim de ${season - c.investor.from + 1} épocas` });
      // Saída antecipada (negócios que correm mal noutro lado): rara.
      else if (c.investor && c.investor.until > season && season >= c.investor.from && rng.chance(0.04)) {
        out.push({ kind: 'investidor_sai', club: c.id, season, text: `${c.investor.name} sai de repente do ${c.name}` });
        c.investor.until = season;
      }
    }

    // Investidor: compra um clube pequeno ou médio (Platinum ou Silver), fora dos 4 mais ricos do país.
    if (rng.chance(EVENT_RATES.investor)) {
      const cands = clubs.filter((c) => (c.tier === 'platinum' || c.tier === 'silver') && c.size !== 'grande' && !top4.has(c.id)
        && !(c.investor && c.investor.until >= season - 5) && !(c.crisis && c.crisis.until >= season));
      if (cands.length) {
        const c = rng.pick(cands);
        const foreign = rng.chance(0.5);
        const from = foreign ? rng.pick(COUNTRIES.filter((x) => x.code !== country)) : name;
        const person = personName(rng, from.culture);
        const kind = rng.pick(['empresário', 'fundo de investimento', 'grupo industrial']);
        const label = kind === 'empresário' ? `o empresário ${person}${foreign ? ` (${from.name})` : ''}` : `o ${kind} ${person.split(' ').pop()} ${rng.pick(['Capital', 'Holdings', 'Partners', 'Group'])}${foreign ? ` (${from.name})` : ''}`;
        const years = rng.int(5, 9);
        const injection = rng.range(0.5, 1.0) * platMedian;
        c.investor = { name: label, from: next, until: next + years - 1, injectionEUR: injection };
        c.academy = Math.min(95, c.academy + 10);
        out.push({ kind: 'investidor', club: c.id, season, text: `${label} compra o ${c.name}: cerca de ${(injection / 1e6).toFixed(0)} M€ por época durante ${years} épocas` });
      }
    }

    // Crise num grande: dívida escondida que aparece, ou um presidente populista que gastou o que não havia.
    for (const c of byRevenue.slice(0, 3)) {
      if (c.tier !== 'platinum' || (c.crisis && c.crisis.until >= season - 6)) continue;
      const populist = presidentType(c.presidentId) === 'populista';
      if (rng.chance(EVENT_RATES.crisis * (populist ? 2 : 1))) crisisCands.push({ c, populist });
    }
  }
  if (crisisCands.length) {
    const { c, populist } = rng.pick(crisisCands);
    const R = revenue(c);
    // As reservas eram fictícias (ou foram gastas): ficam no máximo 10% de uma época de receita.
    const lost = Math.max(0, (c.cash ?? 0) - 0.1 * R);
    c.cash = (c.cash ?? 0) - lost;
    const debt = rng.range(0.6, 1.0) * R;
    c.crisis = { kind: populist ? 'populista' : 'gestao', from: next, until: next + 2, sponsorCut: rng.range(0.25, 0.4), debtEUR: debt };
    // Proibição de inscrever jogadores no verão seguinte, até haver plano de pagamento.
    c.sanctions = { ...c.sanctions, banUntil: Math.max(c.sanctions?.banUntil ?? 0, next) };
    const m = (v: number) => `${(v / 1e6).toFixed(0)} M€`;
    out.push({ kind: 'crise', club: c.id, season, text: (populist
      ? `${c.name}: o presidente gastou acima das posses`
      : `${c.name}: auditoria revela contas falsificadas`) + `; ${lost > 0 ? `${m(lost)} de reservas afinal não existem, ` : ''}dívida de ${m(debt)} a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas` });
  }
  return out;
}
