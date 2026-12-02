import { formationSlots, type MatchSetup, type OfficialsDef, type Pos, type TeamDef, type Weather, Rng } from '../../engine/src/index';
import { overall, type Club, type Referee, type World, type WorldPlayer } from './generate';

/** Onze inicial pela formação do estilo do treinador, mais 9 suplentes (os melhores disponíveis). */
export function teamFromClub(w: World, club: Club, unavailable: Set<string> = new Set()): TeamDef {
  const coach = w.coaches.find((c) => c.id === club.coachId)!;
  const squad = w.players.filter((p) => p.clubId === club.id && !unavailable.has(p.id));
  const used = new Set<string>();
  const pickBest = (pos: Pos): WorldPlayer | undefined => {
    const cands = squad.filter((p) => !used.has(p.id) && p.pos === pos).sort((a, b) => overall(b) - overall(a));
    const p = cands[0] ?? squad.filter((q) => !used.has(q.id)).sort((a, b) => overall(b) - overall(a))[0];
    if (p) used.add(p.id);
    return p;
  };
  const starters = formationSlots(coach.style).map((s) => pickBest(s.pos)).filter(Boolean) as WorldPlayer[];
  const benchPlan: Pos[] = ['G', 'G', 'L', 'M', 'M', 'P', 'E', 'C', 'C'];
  const bench = benchPlan.map((pos) => pickBest(pos)).filter(Boolean) as WorldPlayer[];
  const strip = (p: WorldPlayer) => ({ id: p.id, name: p.name, number: p.number, pos: p.pos, heightCm: p.heightCm, weightKg: p.weightKg, foot: p.foot, attrs: p.attrs, traits: p.traits });
  return {
    id: club.id, name: club.name, short: club.short, colors: { primary: club.colors.primary, secondary: club.colors.secondary },
    coach, players: [...starters, ...bench].map(strip),
  };
}

/** Nomeia a equipa de arbitragem: da categoria do jogo, nunca do país das equipas nas competições internacionais. */
export function officialsFor(w: World, rng: Rng, opts: { country?: string; exclude?: string[]; category?: Referee['category'] }): OfficialsDef {
  const pool = (role: Referee['role']) => w.referees.filter((r) => r.role === role && (!opts.country || r.nationality === opts.country) &&
    !(opts.exclude ?? []).includes(r.nationality) && (!opts.category || r.category === opts.category));
  const pick = (role: Referee['role'], k = 1) => { const p = [...pool(role)]; const out: Referee[] = []; for (let i = 0; i < k && p.length; i++) out.push(p.splice(Math.floor(rng.next() * p.length), 1)[0]); return out; };
  const [ref, fourth] = pick('arbitro', 2);
  const [a1, a2] = pick('assistente', 2);
  const [v] = pick('var');
  const asRef = (r: Referee) => ({ id: r.id, name: r.name, estilo: r.estilo, attrs: r.attrs as any });
  return {
    referee: asRef(ref), fourth: asRef(fourth),
    assistants: [{ id: a1.id, name: a1.name, attrs: a1.attrs as any }, { id: a2.id, name: a2.name, attrs: a2.attrs as any }],
    var: { id: v.id, name: v.name, attrs: v.attrs as any },
  };
}

export function matchSetup(w: World, home: Club, away: Club, seed: string, weather: Weather, opts: Partial<MatchSetup> = {}): MatchSetup {
  const rng = new Rng(`${seed}:arbitros`);
  const international = home.country !== away.country;
  const officials = officialsFor(w, rng, international ? { exclude: [home.country, away.country], category: 'platinum' } : { country: home.country, category: home.tier });
  const derby = home.rivals.includes(away.id);
  return {
    seed, home: teamFromClub(w, home), away: teamFromClub(w, away), officials, weather,
    knockout: false, importance: 0.5, derby, recordTracking: false, ...opts,
  };
}
