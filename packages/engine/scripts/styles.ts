/** Teste de equilíbrio dos estilos: o mesmo plantel real dos dois lados, só muda o estilo do treinador. */
import { readFileSync } from 'node:fs';
import { Rng, STYLES, randomWeather, type StyleName } from '../src/index';
import { loadLaws } from '../src/node';
import { createPool } from './pool';
import { matchSetup } from '../../world/src/bridge';

const N = Number(process.argv[2] ?? 1200);
const w = JSON.parse(readFileSync(process.argv[3] ?? '/home/user/rugball/data/rugball-1990/mundo.json', 'utf8'));
const laws = loadLaws();
const rng = new Rng(process.argv[4] ?? 'estilos');
const styles = Object.keys(STYLES) as StyleName[];
const plat: any[] = w.clubs.filter((c: any) => c.tier === 'platinum');
const coachOf = new Map<string, any>(w.coaches.map((c: any) => [c.id, c]));
const pairs: [StyleName, StyleName][] = [];
for (let i = 0; i < styles.length; i++) for (let j = i + 1; j < styles.length; j++) pairs.push([styles[i], styles[j]]);
const meta: { a: StyleName; b: StyleName }[] = [];
const setups = Array.from({ length: N }, (_, i) => {
  const club = rng.pick(plat);
  const [x, y] = pairs[i % pairs.length];
  const [a, b] = rng.chance(0.5) ? [x, y] : [y, x];
  const base = coachOf.get(club.coachId) as any;
  w.coaches.push({ ...base, id: 'tmpA', style: a }, { ...base, id: 'tmpB', style: b });
  const home = { ...club, coachId: 'tmpA' }, away = { ...club, coachId: 'tmpB' };
  const s = matchSetup(w, home, home, `est-${i}`, randomWeather(rng));
  const sb = matchSetup(w, away, away, `est-${i}`, randomWeather(rng));
  w.coaches.splice(-2, 2);
  s.away = { ...sb.away, id: 'B', players: sb.away.players.map((p: any) => ({ ...p, id: p.id + 'B' })) };
  s.home = { ...s.home, id: 'A' };
  meta.push({ a, b });
  return s;
});
const pool = createPool(laws);
const t0 = Date.now();
const res = await pool.run(setups); await pool.close();
const pts = new Map(styles.map((s) => [s, { p: 0, n: 0, gf: 0, ga: 0 }]));
const mat = new Map<string, number[]>();
let goals = 0, draws = 0;
res.forEach((r, i) => {
  const { a, b } = meta[i]; const [ga, gb] = r.score;
  goals += ga + gb; if (ga === gb) draws++;
  const pa = ga > gb ? 3 : ga === gb ? 1 : 0, pb = gb > ga ? 3 : ga === gb ? 1 : 0;
  const A = pts.get(a)!, B = pts.get(b)!; A.p += pa; A.n++; A.gf += ga; A.ga += gb; B.p += pb; B.n++; B.gf += gb; B.ga += ga;
  const k = `${a}>${b}`; const m = mat.get(k) ?? [0, 0]; m[0] += pa; m[1]++; mat.set(k, m);
});
console.log(`${N} jogos em ${((Date.now() - t0) / 60000).toFixed(1)} min · ${(goals / N).toFixed(2)} golos/jogo · ${(100 * draws / N).toFixed(0)}% empates`);
for (const [s, v] of [...pts].sort((x, y) => y[1].p / y[1].n - x[1].p / x[1].n)) console.log(`  ${s.padEnd(12)} ${(v.p / v.n).toFixed(2)} pts/jogo  golos ${(v.gf / v.n).toFixed(2)}-${(v.ga / v.n).toFixed(2)}  (n ${v.n})`);
