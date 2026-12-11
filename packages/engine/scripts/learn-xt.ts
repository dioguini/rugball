/**
 * Aprende o valor de cada zona do campo para a equipa com a bola: a probabilidade de marcar antes de a perder.
 * Joga N jogos entre equipas do mundo, regista cada decisão de quem tem a bola e o que aconteceu a seguir, e grava a
 * grelha em src/xt.ts (o motor usa-a em threat()). Repetir algumas vezes: a forma de jogar muda com a grelha.
 * Uso: npx tsx packages/engine/scripts/learn-xt.ts [N=400] [mundo.json]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomWeather, Rng, XT, XT_DU, XT_DW } from '../src/index';
import { loadLaws, repoRoot } from '../src/node';
import { createPool } from './pool';
import { matchSetup } from '../../world/src/bridge';

const N = Number(process.argv[2] ?? 400);
const w = JSON.parse(readFileSync(process.argv[3] ?? resolve(repoRoot, 'data/rugball-1990/mundo.json'), 'utf8'));
const laws = loadLaws();
const rng = new Rng(`xt-${Date.now()}`);
const plat = w.clubs.filter((c: any) => c.tier === 'platinum');
const setups = Array.from({ length: N }, (_, i) => {
  const a = rng.pick(plat) as any;
  const rivals = plat.filter((c: any) => c.country === a.country && c.id !== a.id);
  const s: any = matchSetup(w, a, rng.pick(rivals), `xt-${i}`, randomWeather(rng));
  s.recordLearning = true;
  return s;
});
const pool = createPool(laws);
const t0 = Date.now();
const res = await pool.run(setups);
await pool.close();

const NU = Math.round(laws.L / XT_DU) + 1, NW = Math.ceil(laws.W / 2 / XT_DW) + 1;
const hit = Array.from({ length: NU }, () => new Array(NW).fill(0));
const cnt = Array.from({ length: NU }, () => new Array(NW).fill(0));
let goals = 0;
for (const r of res) {
  const L = r.learn!;
  goals += r.score[0] + r.score[1];
  for (const [t, side, u, y] of L.dec) {
    // Primeiro acontecimento depois da decisão: golo (de quem?) ou toque deliberado do adversário.
    const g = L.goal.find((x) => x[0] >= t);
    const lost = L.touch.find((x) => x[0] > t && x[1] !== side);
    const scored = !!g && g[1] === side && (!lost || g[0] <= lost[0]);
    const iu = Math.min(NU - 1, Math.max(0, Math.round(u / XT_DU))), iw = Math.min(NW - 1, Math.round(Math.abs(y - laws.W / 2) / XT_DW));
    cnt[iu][iw]++; if (scored) hit[iu][iw]++;
  }
}
// Estimativa com encolhimento para a média da linha (zonas com poucas decisões) e suavização entre vizinhos.
const raw = hit.map((row, i) => row.map((h, j) => {
  const rowRate = row.reduce((a, b) => a + b, 0) / Math.max(1, cnt[i].reduce((a, b) => a + b, 0));
  return (h + 20 * rowRate) / (cnt[i][j] + 20);
}));
const smooth = raw.map((row, i) => row.map((_, j) => {
  let s = 0, k = 0;
  for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
    const a = i + di, b = j + dj; if (a < 0 || a >= NU || b < 0 || b >= NW) continue;
    const wgt = di === 0 && dj === 0 ? 4 : 1; s += wgt * raw[a][b]; k += wgt;
  }
  return s / k;
}));
// Mistura com a grelha anterior para a aprendizagem convergir sem saltos.
const prev = XT;
const out = smooth.map((row, i) => row.map((v, j) => Math.round(10000 * (prev?.[i]?.[j] != null ? 0.5 * prev[i][j] + 0.5 * v : v)) / 10000));
const src = `// Gerado por scripts/learn-xt.ts (${N} jogos, ${new Date().toISOString().slice(0, 10)}). Não editar à mão.
/** Valor de cada zona para a equipa com a bola: probabilidade de marcar antes de a perder. [u / ${XT_DU} m][|y − W/2| / ${XT_DW} m] */
export const XT_DU = ${XT_DU};
export const XT_DW = ${XT_DW};
export const XT: number[][] | null = ${JSON.stringify(out)};
`;
writeFileSync(resolve(repoRoot, 'packages/engine/src/xt.ts'), src);
console.log(`${N} jogos em ${((Date.now() - t0) / 1000).toFixed(0)} s · ${(goals / N).toFixed(2)} golos por jogo`);
for (let i = 0; i < NU; i += 2) console.log(`u=${String(i * XT_DU).padStart(3)} ` + out[i].map((v) => (100 * v).toFixed(1).padStart(5)).join(''));
