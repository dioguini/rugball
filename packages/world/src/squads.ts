import { generatePlayer, Rng, type Pos } from '../../engine/src/index';
import { clamp } from '../../engine/src/math';
import { COUNTRIES } from './data/countries';
import { overall, personName, type Tier, type World, type WorldPlayer } from './generate';
import { expectedRevenue } from './finance';

export const TIER_LEVEL: Record<Tier, number> = { platinum: 0, silver: -6, bronze: -12 };
export const WANT: Record<Pos, number> = { G: 5, L: 4, M: 5, P: 3, E: 4, C: 4 };
export const ageAt = (p: { birthDate: string }, season: number) => season - Number(p.birthDate.slice(0, 4));
export const freeIdOf = (country: string) => `${country}-LIVRE`;
export const isFree = (p: WorldPlayer) => p.clubId.endsWith('-LIVRE');
export const countryOfClub = (clubId: string) => clubId.split('-').slice(0, clubId.startsWith('GB-') ? 2 : 1).join('-');

/** Ferramentas partilhadas pelo defeso e pelo mercado para manter plantéis de 25 com as posições certas. */
export class Squads {
  private seq = 0;
  constructor(readonly w: World, readonly rng: Rng, readonly season: number, private tag: string) {}
  get next() { return this.season + 1; }
  newId(p: string) { return `${p}${this.season}${this.tag}${(++this.seq).toString(36)}`; }
  of(id: string) { return this.w.players.filter((p) => p.clubId === id); }
  number(club: string) { const used = new Set(this.of(club).map((p) => p.number)); let k = 2; while (used.has(k)) k++; return k; }

  /** Posição em falta (primeiro os mínimos: 2 pontapeadores e 2 cabeceadores), ou null se o plantel está completo. */
  needPos(id: string): Pos | null {
    const sq = this.of(id);
    if (sq.length >= 25) return null;
    const want = { ...WANT };
    for (const p of sq) want[p.pos]--;
    if (want.P > 1) return 'P';
    if (want.C > 2) return 'C';
    const missing = (Object.keys(want) as Pos[]).filter((k) => want[k] > 0).sort((a, b) => want[b] - want[a]);
    return missing[0] ?? 'M';
  }

  makePlayer(pos: Pos, country: string, age: number, level: number, clubId: string, potentialBoost: number): WorldPlayer {
    const rng = this.rng;
    const c = COUNTRIES.find((x) => x.code === country)!;
    const base = generatePlayer(rng, pos, this.newId('pl'), 0, level);
    const ov = overall(base);
    // Potencial: raramente acima de 92 (um geracional em cada 200). Acima de 84 o potencial aproxima-se de 92 aos poucos
    // (teto suave), para não amontoar jogadores exatamente no limite.
    const cap = rng.chance(0.005) ? 98 : 92;
    const raw = ov + potentialBoost;
    const soft = cap === 92 && raw > 84 ? 84 + 8 * (1 - Math.exp(-(raw - 84) / 8)) : raw;
    return {
      ...base, name: personName(rng, c.culture), nationality: country,
      birthDate: `${this.next - age}-${String(rng.int(1, 12)).padStart(2, '0')}-${String(rng.int(1, 28)).padStart(2, '0')}`,
      clubId, hidden: { potencial: Math.round(clamp(soft, ov, Math.max(ov, cap))), empenho: Math.round(clamp(rng.normal(60, 15), 5, 99)), propensao: Math.round(clamp(rng.normal(25, 15), 0, 99)) },
      tendencies: [], looks: { skin: clamp(Math.round(rng.normal(2.5, 1.3)), 1, 6), hair: rng.pick(['preto', 'castanho', 'louro'] as const), beard: rng.chance(0.3) },
      salaryEUR: 0, contractUntil: this.next + rng.int(1, 3), draftSeason: this.season,
    };
  }

  /** Dispensa quem sobra acima de 25 (nas posições com excesso), para os livres do país. */
  trim(clubId: string, onRelease?: (p: WorldPlayer) => void) {
    const country = countryOfClub(clubId);
    let sq = this.of(clubId);
    const missing = () => Math.max(0, 2 - sq.filter((p) => p.pos === 'P').length) + Math.max(0, 2 - sq.filter((p) => p.pos === 'C').length);
    while (sq.length > 25 - missing()) {
      const count = (pos: Pos) => sq.filter((p) => p.pos === pos).length;
      const value = (p: WorldPlayer) => overall(p) + (ageAt(p, this.next) < 23 ? (p.hidden.potencial - overall(p)) * 0.5 : 0) - (count(p.pos) > WANT[p.pos] ? 0 : 1000);
      const kept = (p: WorldPlayer) => !!p.golden && ageAt(p, this.next) < 22;
      const cand = sq.filter((p) => !p.loanFrom && !kept(p)).sort((a, b) => value(a) - value(b))[0];
      if (!cand) break;
      cand.clubId = freeIdOf(country);
      cand.salaryEUR = 0;
      onRelease?.(cand);
      sq = this.of(clubId);
    }
    // Excesso numa posição (mais de 2 acima do que o plantel precisa): sai o menos valioso, para abrir vaga onde falta.
    for (const pos of Object.keys(WANT) as Pos[]) {
      let same = sq.filter((p) => p.pos === pos && !p.loanFrom && !(p.golden && ageAt(p, this.next) < 22));
      while (same.length > WANT[pos] + 2) {
        const value = (p: WorldPlayer) => overall(p) + (ageAt(p, this.next) < 23 ? (p.hidden.potencial - overall(p)) * 0.5 : 0);
        const cand = same.sort((a, b) => value(a) - value(b))[0];
        cand.clubId = freeIdOf(country);
        cand.salaryEUR = 0;
        onRelease?.(cand);
        same = same.filter((p) => p !== cand);
      }
    }
  }

  /**
   * Completa o plantel com jogadores livres do país (ou de uma lista extra), ou gera um jogador livre,
   * dentro do que o clube pode pagar: um livre aceita até metade do salário que pede.
   */
  fill(clubId: string, tier: Tier, wage: (p: WorldPlayer) => number, extra: WorldPlayer[] = [], onSign?: (p: WorldPlayer, fromFree: boolean) => void) {
    const country = countryOfClub(clubId);
    const club = this.w.clubs.find((c) => c.id === clubId)!;
    let pos: Pos | null;
    while ((pos = this.needPos(clubId))) {
      const minOv = 40 + TIER_LEVEL[tier];
      const squad = this.of(clubId);
      const room = 0.58 * expectedRevenue(club, this.next) - squad.reduce((s, p) => s + p.salaryEUR, 0);
      // Salário máximo por vaga: o que falta até ao limite, dividido pelas vagas (nunca abaixo de um mínimo simbólico).
      const allowance = Math.max(room / Math.max(1, 25 - squad.length), 5000);
      // Os livres do país podem ser estrangeiros: no máximo 7 estrangeiros (30% de 25).
      const foreignFull = squad.filter((x) => x.nationality !== club.country).length >= 7;
      const affordable = (x: WorldPlayer) => wage(x) * 0.5 <= allowance && (!foreignFull || x.nationality === club.country);
      const free = this.w.players.filter((x) => x.clubId === freeIdOf(country) && x.pos === pos && overall(x) >= minOv && affordable(x)).sort((a, b) => overall(b) - overall(a))[0];
      let p = free ?? extra.find((x) => x.pos === pos && overall(x) >= minOv && affordable(x));
      if (p && !free) extra.splice(extra.indexOf(p), 1);
      if (!p) p = this.makePlayer(pos, country, this.rng.int(22, 29), TIER_LEVEL[tier] - 3, clubId, this.rng.range(0, 5));
      const isNew = !free;
      p.clubId = clubId; p.number = this.number(clubId);
      p.salaryEUR = Math.round(Math.max(1000, Math.min(wage(p), Math.max(allowance, wage(p) * 0.5))));
      p.contractUntil = this.next + this.rng.int(1, 2);
      if (isNew) this.w.players.push(p);
      onSign?.(p, !!free);
    }
  }
}
