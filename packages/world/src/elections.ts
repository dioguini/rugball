import { Rng } from '../../engine/src/index';
import { clamp } from '../../engine/src/math';
import { COUNTRIES } from './data/countries';
import { personName, type President, type World } from './generate';

/**
 * Eleições (documento de Clubes, Finanças e Governação): mandatos de 4 anos, escalonados. Nas entidades, federações e
 * associações de árbitros só pode concorrer quem veio do desporto e está há mais de 10 anos sem funções num clube
 * (e no máximo 2 mandatos seguidos); nos clubes, qualquer sócio, sem limite de mandatos.
 */
export const PROGRAMS = [
  'mais dinheiro para as ligas Bronze', 'mais publicidade e mais receitas', 'regras financeiras mais apertadas', 'mais apoio à formação',
  'mais transparência na arbitragem', 'mais força às seleções', 'estádios cheios e bilhetes mais baratos', 'crescer nos mercados estrangeiros',
];

export interface Candidate { personId: string; name: string; nationality: string; background: string; program: string; incumbent: boolean; votes: number; }
export interface ElectionRec { year: number; office: string; officeName: string; electorate: string; candidates: Candidate[]; winner: string; winnerName: string; note?: string; }

/** Ano do ciclo (0-3) em que cada cargo vai a votos; as entidades não votam todas no mesmo ano. */
const ENTITY_CYCLE: Record<string, number> = { WRF: 0, RAC: 0, RLB: 1, ERU: 2, ARC: 3, IRRF: 3, RIAS: 1 };
const due = (year: number, offset: number) => year >= 1994 && (year - 1994 - offset) % 4 === 0;

interface Eligible { id: string; name: string; nationality: string; background: string; appeal: number; }

/** Quem veio do desporto e está há mais de 10 anos sem funções num clube. */
function eligiblePool(w: World, year: number): Eligible[] {
  const out: Eligible[] = [];
  for (const r of w.retired ?? []) if (r.season <= year - 10) out.push({ id: r.id, name: r.name, nationality: r.nationality, background: 'ex-jogador', appeal: 0.5 });
  for (const p of w.presidents) if (p.office.startsWith('ex-clube:') && (p.leftOffice ?? year) <= year - 10) out.push({ id: p.id, name: p.name, nationality: p.nationality, background: 'ex-dirigente', appeal: 0.6 });
  for (const c of w.coaches) if (c.clubId === null && (c.leftClub ?? year) <= year - 10 && (w.season - Number(c.birthDate.slice(0, 4))) < 80) out.push({ id: c.id, name: c.name, nationality: c.nationality, background: 'ex-treinador', appeal: 0.4 + c.reputation / 200 });
  return out;
}

function presidentOf(w: World, office: string): President | undefined {
  return w.presidents.find((p) => p.office === office);
}

/** Cria (ou reaproveita) o registo de presidente de quem ganhou. */
function install(w: World, office: string, winner: Candidate, rng: Rng, nationality: string, year: number): President {
  const old = presidentOf(w, office);
  if (old && old.id === winner.personId) { old.terms = (old.terms ?? 1) + 1; return old; }
  if (old) { old.office = office.startsWith('clube:') ? `ex-clube:${office.slice(6)}` : `ex-${office}`; old.leftOffice = year; }
  const p: President = {
    id: `pe-${office}-${year}`, name: winner.name, nationality, birthDate: `${year - rng.int(48, 68)}-01-01`,
    personality: rng.pick(['ambicioso', 'prudente', 'populista'] as const), office, hidden: { propensao: Math.round(clamp(rng.normal(25, 15), 0, 99)) },
    terms: 1, since: year, background: winner.background,
  };
  w.presidents.push(p);
  return p;
}

/** Vota: cada eleitor escolhe o candidato com mais apelo para si (apelo pessoal, programa, incumbência, ruído). */
function vote(rng: Rng, cands: Candidate[], voters: { weight: number; likes: (c: Candidate) => number }[]) {
  // A campanha (debates, polémicas, apoios) mexe com todo o eleitorado da mesma maneira.
  const campaign = new Map(cands.map((c) => [c, rng.normal(0, 0.3)]));
  for (const v of voters) {
    let best = cands[0], bs = -Infinity;
    for (const c of cands) { const s = v.likes(c) + campaign.get(c)! + rng.normal(0, 0.35); if (s > bs) { bs = s; best = c; } }
    best.votes += v.weight;
  }
}

export function holdElections(w: World, year: number, rng: Rng, countries: Set<string>, lastSeasonRank?: Map<string, number>): ElectionRec[] {
  const recs: ElectionRec[] = [];
  const pool = eligiblePool(w, year);
  const used = new Set<string>();
  const pickCandidates = (office: string, nationality: string | null, k: number): { cands: Candidate[]; note?: string } => {
    const inc = presidentOf(w, office);
    const cands: Candidate[] = [];
    const prog = () => rng.pick(PROGRAMS);
    if (inc && (inc.terms ?? 1) < 2) cands.push({ personId: inc.id, name: inc.name, nationality: inc.nationality, background: inc.background ?? 'fundador', program: prog(), incumbent: true, votes: 0 });
    const el = pool.filter((e) => !used.has(e.id) && (!nationality || e.nationality === nationality));
    for (let i = el.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [el[i], el[j]] = [el[j], el[i]]; }
    for (const e of el.slice(0, k - cands.length)) { used.add(e.id); cands.push({ personId: e.id, name: e.name, nationality: e.nationality, background: e.background, program: prog(), incumbent: false, votes: 0 }); }
    let note: string | undefined;
    // Nos primeiros anos ainda não há ninguém com 10 anos fora dos clubes: exceção dos fundadores.
    while (cands.length < 2) {
      const code = nationality ?? rng.pick(COUNTRIES).code;
      const country = COUNTRIES.find((c) => c.code === code)!;
      cands.push({ personId: `fora-${office}-${year}-${cands.length}`, name: personName(rng, country.culture), nationality: country.code, background: 'vindo de outro desporto', program: prog(), incumbent: false, votes: 0 });
      note = 'sem candidatos elegíveis suficientes: exceção dos fundadores (candidatos vindos de outros desportos)';
    }
    return { cands, note };
  };
  const finish = (office: string, officeName: string, electorate: string, cands: Candidate[], note?: string) => {
    const winner = [...cands].sort((a, b) => b.votes - a.votes || (a.incumbent ? -1 : 1))[0];
    const pres = install(w, office, winner, rng, winner.nationality, year);
    // O registo da entidade, federação ou associação aponta para o novo presidente.
    const [kind, code] = office.split(':');
    if (kind === 'entidade') { const e = w.entities.find((x) => x.code === code); if (e) e.presidentId = pres.id; }
    if (kind === 'federacao') { const f = w.federations.find((x) => x.country === code); if (f) f.presidentId = pres.id; }
    if (kind === 'arbitros') { const f = w.federations.find((x) => x.country === code); if (f) f.refereeAssociation.presidentId = pres.id; }
    recs.push({ year, office, officeName, electorate, candidates: cands, winner: winner.personId, winnerName: winner.name, note });
  };
  const appeal = (c: Candidate) => (c.incumbent ? 0.25 : 0) + (c.background === 'ex-dirigente' ? 0.1 : 0);

  // Entidades globais e continentais.
  const fedVoters = (zone?: 'ERU' | 'ARC') => COUNTRIES.filter((c) => (!zone || c.continental === zone) && countries.has(c.code))
    .map((c) => ({ weight: 1, likes: (x: Candidate) => appeal(x) + (x.program.includes('Bronze') && c.economy < 1 ? 0.3 : 0) + (x.program.includes('receitas') && c.economy >= 1 ? 0.3 : 0) }));
  for (const e of w.entities) {
    if (!due(year, ENTITY_CYCLE[e.code] ?? 0)) continue;
    const office = `entidade:${e.code}`;
    const { cands, note } = pickCandidates(office, null, 3);
    const zone = e.code === 'ERU' ? 'ERU' : e.code === 'ARC' ? 'ARC' : undefined;
    const voters = e.code === 'RLB' ? [...Array(4)].map(() => ({ weight: 1, likes: appeal })).concat([...Array(2)].map(() => ({ weight: 1, likes: appeal })), [...Array(2)].map(() => ({ weight: 1, likes: appeal })))
      : e.code === 'IRRF' ? fedVoters().map((v) => ({ ...v, likes: (x: Candidate) => appeal(x) + (x.program.includes('arbitragem') ? 0.4 : 0) }))
      : fedVoters(zone);
    if (!voters.length) continue;
    vote(rng, cands, voters);
    finish(office, e.name, e.code === 'RLB' ? 'conselho do Board (4 WRF, 2 ERU, 2 ARC)' : e.code === 'IRRF' ? 'associações nacionais de árbitros' : 'federações nacionais', cands, note);
  }

  // Federações nacionais (clubes: 3 votos na Platinum, 2 na Silver, 1 na Bronze) e associações de árbitros.
  COUNTRIES.forEach((country, idx) => {
    if (!countries.has(country.code)) return;
    if (due(year, idx % 4)) {
      const office = `federacao:${country.code}`;
      const { cands, note } = pickCandidates(office, country.code, 3);
      vote(rng, cands, w.clubs.filter((c) => c.country === country.code).map((c) => ({
        weight: c.tier === 'platinum' ? 3 : c.tier === 'silver' ? 2 : 1,
        likes: (x: Candidate) => appeal(x) + (x.program.includes('Bronze') && c.tier === 'bronze' ? 0.5 : 0) + (x.program.includes('receitas') && c.tier === 'platinum' ? 0.4 : 0) + (x.program.includes('apertadas') && c.tier === 'silver' ? 0.2 : 0),
      })));
      finish(office, `Federação de Rugball de ${country.name}`, 'clubes do país (3/2/1 votos)', cands, note);
    }
    if (due(year, (idx + 2) % 4)) {
      const office = `arbitros:${country.code}`;
      const { cands, note } = pickCandidates(office, country.code, 2);
      // 70% dos votos para os árbitros filiados, 30% para a federação.
      const refs = w.referees.filter((r) => r.nationality === country.code);
      vote(rng, cands, refs.map(() => ({ weight: 0.7 / Math.max(1, refs.length), likes: (x: Candidate) => appeal(x) + (x.program.includes('arbitragem') ? 0.5 : 0) })));
      vote(rng, cands, [{ weight: 0.3, likes: appeal }]);
      finish(office, `Associação de Árbitros de ${country.name}`, 'árbitros filiados (70%) e federação (30%)', cands, note);
    }
  });

  // Clubes: um quarto dos clubes vai a votos cada ano; qualquer sócio pode concorrer, sem limite de mandatos.
  w.clubs.forEach((club, idx) => {
    if (!countries.has(club.country) || !due(year, idx % 4)) return;
    const office = `clube:${club.id}`;
    const inc = presidentOf(w, office) ?? w.presidents.find((p) => p.id === club.presidentId);
    const country = COUNTRIES.find((c) => c.code === club.country)!;
    const cands: Candidate[] = [];
    if (inc) cands.push({ personId: inc.id, name: inc.name, nationality: inc.nationality, background: 'sócio', program: rng.pick(PROGRAMS), incumbent: true, votes: 0 });
    const n = rng.chance(0.6) ? 1 : 2;
    for (let i = 0; i < n; i++) cands.push({ personId: `socio-${club.id}-${year}-${i}`, name: personName(rng, country.culture), nationality: club.country, background: 'sócio', program: rng.pick(PROGRAMS), incumbent: false, votes: 0 });
    // Os sócios premeiam os bons resultados do presidente em funções; a campanha decide o resto.
    const rank = lastSeasonRank?.get(club.id) ?? 0.5;
    const score = cands.map((x) => (x.incumbent ? 1.1 * (0.5 - rank) + 0.35 : 0) + rng.normal(0, 0.4));
    const ex = score.map((v) => Math.exp(v / 0.3));
    const tot = ex.reduce((a, b) => a + b, 0);
    const turnout = Math.round(club.members * rng.range(0.25, 0.6));
    cands.forEach((c, i) => { c.votes = Math.round((turnout * ex[i]) / tot); });
    if (inc && inc.office !== office) inc.office = office;
    const winner = [...cands].sort((a, b) => b.votes - a.votes)[0];
    const pres = install(w, office, winner, rng, club.country, year);
    club.presidentId = pres.id;
    recs.push({ year, office, officeName: club.name, electorate: `sócios (${club.members.toLocaleString('pt-PT')})`, candidates: cands, winner: winner.personId, winnerName: winner.name });
  });
  return recs;
}
