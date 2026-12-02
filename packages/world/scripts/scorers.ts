/** Golos por posição e melhores marcadores da Platinum numa época guardada. Uso: tsx scorers.ts <semente> <época> */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { repoRoot } from '../../engine/src/node';

const [seed, season] = [process.argv[2] ?? 'teste-pt', process.argv[3] ?? '1990'];
const s = JSON.parse(readFileSync(resolve(repoRoot, 'data', seed, 'epocas', `${season}.json`), 'utf8'));
const w = JSON.parse(readFileSync(resolve(repoRoot, 'data', seed, 'mundo.json'), 'utf8'));
const pos = new Map<string, string>([...w.players, ...(w.retired ?? [])].map((p: any) => [p.id, p.pos]));
const byPos = new Map<string, number>(), scorers = new Map<string, number>();
let total = 0, matches = 0;
for (const m of s.matches) {
  if (m.fixture.tier !== 'platinum') continue;
  matches++;
  for (const g of m.goals) {
    if (g.ownGoal) continue;
    total++;
    const k = pos.get(g.pid) ?? '?';
    byPos.set(k, (byPos.get(k) ?? 0) + 1);
    scorers.set(g.pid, (scorers.get(g.pid) ?? 0) + 1);
  }
}
const countries = new Set(s.matches.map((m: any) => m.fixture.country)).size;
console.log(`Platinum: ${(total / matches).toFixed(2)} golos por jogo em ${countries} país(es)`);
console.log('Golos por posição:', [...byPos].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${Math.round((100 * v) / total)}%`).join(' · '));
console.log('Melhores marcadores:', [...scorers.values()].sort((a, b) => b - a).slice(0, 10).join(', '));
