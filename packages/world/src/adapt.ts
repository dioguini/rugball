import { STYLES, type Rng, type StyleName } from '../../engine/src/index';
import { clamp } from '../../engine/src/math';
import type { Club, World, WorldCoach } from './generate';
import { expectedRevenue, facilitiesOf, type Accounts } from './finance';
import type { SeasonResult } from './season';
import type { MembersReport } from './supporters';

/**
 * Agentes que se adaptam (aprendizagem leve, sem modelos treinados). Três peças:
 * - treinadores: guardam como lhes correu cada estilo e mudam de tática quando correm mal, com teimosia e erros
 *   conforme a adaptabilidade e a leitura de jogo; olham para o que resulta na liga (modas) e contra os estilos dos
 *   rivais (antídotos);
 * - presidentes: sobem ou descem o orçamento conforme veem dinheiro parado, rivais a gastar, adeptos insatisfeitos
 *   ou contas apertadas;
 * - clubes: copiam as instalações dos que estão à frente na liga (ver leaderLevels, usado em investments.ts).
 * Tudo medido face ao que a receita fazia esperar, por isso nenhum estilo ou política se impõe para sempre:
 * quando toda a gente faz o mesmo, a vantagem desaparece.
 */

export interface TacticsMemory {
  /** Pontos por jogo de um estilo contra outro, face à média da época da equipa (todas as ligas). */
  matchup: Partial<Record<StyleName, Partial<Record<StyleName, number>>>>;
  /** Por país: pontos por jogo acima do que a receita fazia esperar, por estilo (memória com esquecimento). */
  trend: Record<string, Partial<Record<StyleName, number>>>;
}

export interface StyleChange { club: string; coach: string; from: StyleName; to: StyleName; reason: 'maus resultados' | 'moda' | 'antídoto' }
export interface PolicyChange { club: string; from: number; to: number; reasons: string[] }

const STYLE_NAMES = Object.keys(STYLES) as StyleName[];

/** Pontos por jogo acima do esperado pela receita: o clube compara-se com o lugar que a receita lhe dava na tabela. */
export function seasonScores(w: World, res: SeasonResult, year: number): Map<string, number> {
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const out = new Map<string, number>();
  for (const table of Object.values(res.tables)) {
    const ppg = table.map((r) => r.pts / Math.max(1, r.p));
    const byRevenue = [...table].sort((a, b) => expectedRevenue(clubs.get(b.club)!, year) - expectedRevenue(clubs.get(a.club)!, year)).map((r) => r.club);
    table.forEach((r, i) => out.set(r.club, ppg[i] - ppg[byRevenue.indexOf(r.club)]));
  }
  return out;
}

/** Aprende com a época: confrontos entre estilos (todas as ligas) e o que resultou em cada país; memória de cada treinador. */
export function learnTactics(w: World, res: SeasonResult, scores: Map<string, number>) {
  const mem: TacticsMemory = (w.tactics ??= { matchup: {}, trend: {} });
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const coaches = new Map(w.coaches.map((k) => [k.id, k]));
  const styleOf = (id: string) => { const c = clubs.get(id); return c ? coaches.get(c.coachId)?.style : undefined; };
  const ppg = new Map<string, number>();
  for (const t of Object.values(res.tables)) for (const r of t) ppg.set(r.club, r.pts / Math.max(1, r.p));
  // Confrontos: pontos no jogo menos a média da época da equipa (a qualidade do plantel já está na média).
  const acc = new Map<string, { s: number; n: number }>();
  for (const m of res.matches) {
    if (m.fixture.comp !== 'liga') continue;
    const [h, a] = [m.fixture.home, m.fixture.away];
    const sh = styleOf(h), sa = styleOf(a);
    if (!sh || !sa || !ppg.has(h) || !ppg.has(a)) continue;
    const [x, y] = m.score;
    const ph = x > y ? 3 : x === y ? 1 : 0, pa = y > x ? 3 : x === y ? 1 : 0;
    for (const [s, o, p, club] of [[sh, sa, ph, h], [sa, sh, pa, a]] as const) {
      const k = `${s}|${o}`; const e = acc.get(k) ?? { s: 0, n: 0 };
      e.s += p - ppg.get(club)!; e.n++; acc.set(k, e);
    }
  }
  for (const [k, e] of acc) {
    if (e.n < 20) continue;
    const [s, o] = k.split('|') as [StyleName, StyleName];
    const row = (mem.matchup[s] ??= {});
    row[o] = 0.7 * (row[o] ?? 0) + 0.3 * (e.s / e.n);
  }
  // Moda de cada país: média, por estilo, dos pontos acima do esperado.
  const byCountry = new Map<string, Map<StyleName, number[]>>();
  for (const [id, sc] of scores) {
    const c = clubs.get(id); const s = styleOf(id);
    if (!c || !s) continue;
    const m = byCountry.get(c.country) ?? new Map(); byCountry.set(c.country, m);
    m.set(s, [...(m.get(s) ?? []), sc]);
  }
  for (const [country, m] of byCountry) {
    const t = (mem.trend[country] ??= {});
    for (const s of STYLE_NAMES) {
      const v = m.get(s);
      t[s] = Math.round(1000 * (v?.length ? 0.6 * (t[s] ?? 0) + 0.4 * v.reduce((a, b) => a + b, 0) / v.length : 0.6 * (t[s] ?? 0))) / 1000;
    }
  }
  // Memória de cada treinador: como lhe correu o estilo que usou.
  for (const [id, sc] of scores) {
    const c = clubs.get(id); const k = c && coaches.get(c.coachId);
    if (!k) continue;
    const m = (k.memory ??= {});
    m[k.style] = Math.round(1000 * (m[k.style] == null ? sc : 0.5 * m[k.style]! + 0.5 * sc)) / 1000;
  }
}

/** Valor esperado de um estilo para um treinador num país: memória própria, moda da liga e antídoto contra os rivais. */
function styleValue(w: World, k: WorldCoach, country: string, freq: Map<StyleName, number>, s: StyleName) {
  const mem = w.tactics!;
  const own = k.memory?.[s] ?? 0;
  const trend = mem.trend[country]?.[s] ?? 0;
  let anti = 0, tot = 0;
  for (const [o, n] of freq) { anti += n * (mem.matchup[s]?.[o] ?? 0); tot += n; }
  return { own, trend, anti: tot ? anti / tot : 0, v: 0.5 * own + 0.5 * trend + 0.8 * (tot ? anti / tot : 0) };
}

/**
 * Treinadores que ficam no clube decidem se mudam de estilo. Correu mal: os adaptáveis mudam, os teimosos insistem.
 * Correu bem: só os muito adaptáveis vão atrás de uma moda ou de um antídoto. A leitura de jogo reduz os erros de avaliação.
 */
export function adaptCoaches(w: World, rng: Rng, scores: Map<string, number>, stayed: Set<string>): StyleChange[] {
  const out: StyleChange[] = [];
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const coaches = new Map(w.coaches.map((k) => [k.id, k]));
  // Estilos de cada liga (país e divisão) na época que acabou.
  const leagueOf = (c: Club) => `${c.country}:${c.tier}`;
  const freq = new Map<string, Map<StyleName, number>>();
  for (const c of w.clubs) {
    const k = coaches.get(c.coachId); if (!k || !scores.has(c.id)) continue;
    const m = freq.get(leagueOf(c)) ?? new Map(); freq.set(leagueOf(c), m);
    m.set(k.style, (m.get(k.style) ?? 0) + 1);
  }
  for (const [id, sc] of scores) {
    const c = clubs.get(id); const k = c && coaches.get(c.coachId);
    if (!c || !k || !stayed.has(k.id)) continue;
    const a = k.adaptabilidade / 100, read = k.leitura_de_jogo / 100;
    const p = sc < -0.25 ? 0.1 + 0.5 * a : sc < 0 ? 0.03 + 0.15 * a : 0.06 * a * a;
    if (!rng.chance(p)) continue;
    const f = freq.get(leagueOf(c)) ?? new Map();
    const noise = 0.25 * (1.1 - read);
    const cur = styleValue(w, k, c.country, f, k.style);
    let best: StyleName | null = null, bestV = cur.v + rng.normal(0, noise) + 0.05, why: StyleChange['reason'] = 'maus resultados';
    for (const s of STYLE_NAMES) {
      if (s === k.style) continue;
      const sv = styleValue(w, k, c.country, f, s);
      const v = sv.v + rng.normal(0, noise);
      if (v > bestV) { bestV = v; best = s; why = sc < 0 ? 'maus resultados' : sv.anti * 0.8 > sv.trend * 0.5 ? 'antídoto' : 'moda'; }
    }
    // Correu mal e nada parece melhor: um adaptável arrisca à mesma, por palpite.
    if (!best && sc < -0.25 && rng.chance(0.3 * a)) best = rng.pick(STYLE_NAMES.filter((s) => s !== k.style));
    if (!best) continue;
    out.push({ club: c.id, coach: k.id, from: k.style, to: best, reason: why });
    k.style = best;
  }
  return out;
}

/**
 * Política de cada presidente: multiplicador do orçamento (mercado e obras), de 0,6 a 1,6. Volta devagar ao normal e
 * recomeça em 1 quando muda o presidente.
 */
export function adaptPresidents(w: World, accounts: Accounts[], members: MembersReport[], scores: Map<string, number>, next: number): PolicyChange[] {
  const out: PolicyChange[] = [];
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const pers = new Map(w.presidents.map((p) => [p.id, p.personality]));
  const mem = new Map(members.map((m) => [m.club, m]));
  const acc = new Map(accounts.map((a) => [a.club, a]));
  // Gasto em transferências por clube, para ver os rivais a gastar.
  const spent = (id: string) => acc.get(id)?.expenses.transfers ?? 0;
  for (const [id, sc] of scores) {
    const c = clubs.get(id); const a = acc.get(id);
    if (!c || !a) continue;
    const pt = pers.get(c.presidentId) ?? 'prudente';
    const pol = c.policy && c.policy.president === c.presidentId ? c.policy : { president: c.presidentId, spend: 1 };
    const from = pol.spend;
    let s = 1 + 0.8 * (pol.spend - 1);
    const R = Math.max(1, expectedRevenue(c, next));
    const reasons: string[] = [];
    const cashY = (a.cashEnd ?? 0) / R;
    const tight = cashY < 0.2 || a.result < -0.1 * R || !!a.sanctions.length;
    if (tight) { s -= 0.15; reasons.push('contas apertadas'); }
    else {
      const idle = { prudente: 1.6, populista: 1.0, ambicioso: 0.9 }[pt] ?? 1.3;
      if (cashY > idle) { s += 0.1; reasons.push('dinheiro parado'); }
      const rivals = c.rivals.map((r) => clubs.get(r)).filter((r): r is Club => !!r && r.tier === c.tier);
      const rivalSpend = rivals.length ? Math.max(...rivals.map((r) => spent(r.id))) : 0;
      if (rivalSpend > 2 * spent(c.id) + 0.05 * R && sc < 0.1) { s += pt === 'prudente' ? 0.05 : 0.1; reasons.push('rivais a gastar'); }
      const m = mem.get(id);
      const unhappy = sc < -0.3 || (m && m.to < 0.97 * m.from);
      if (unhappy) { s += pt === 'populista' ? 0.12 : pt === 'ambicioso' ? 0.08 : 0.04; reasons.push('adeptos insatisfeitos'); }
    }
    pol.spend = Math.round(100 * clamp(s, 0.6, 1.6)) / 100;
    c.policy = pol;
    if (Math.abs(pol.spend - from) >= 0.1) out.push({ club: id, from, to: pol.spend, reasons });
  }
  return out;
}

/** Instalações dos três primeiros de cada liga (para os outros copiarem o que lhes dá certo). */
export function leaderLevels(w: World, res: SeasonResult) {
  const clubs = new Map(w.clubs.map((c) => [c.id, c]));
  const out = new Map<string, { training: number; academy: number; staff: number; comfort: number }>();
  for (const [key, t] of Object.entries(res.tables)) {
    const top = t.slice(0, 3).map((r) => clubs.get(r.club)).filter((c): c is Club => !!c);
    if (!top.length) continue;
    const avg = (f: (c: Club) => number) => top.reduce((s, c) => s + f(c), 0) / top.length;
    out.set(key, {
      training: avg((c) => facilitiesOf(c).training), academy: avg((c) => c.academy),
      staff: avg((c) => (c.staff.adjunto + c.staff.preparadorFisico + c.staff.diagnostico + c.staff.recuperacao) / 4), comfort: avg((c) => facilitiesOf(c).comfort),
    });
  }
  return out;
}

/** Fatia de cada estilo nas ligas jogadas (para o diário da história). */
export function styleShares(w: World, played: Set<string>) {
  const coaches = new Map(w.coaches.map((k) => [k.id, k]));
  const n = new Map<StyleName, number>(); let tot = 0;
  for (const c of w.clubs) {
    if (!played.has(c.country)) continue;
    const k = coaches.get(c.coachId); if (!k) continue;
    n.set(k.style, (n.get(k.style) ?? 0) + 1); tot++;
  }
  return Object.fromEntries(STYLE_NAMES.map((s) => [s, Math.round(100 * (n.get(s) ?? 0) / Math.max(1, tot))])) as Record<StyleName, number>;
}
