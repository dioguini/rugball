/** Calibração com equipas de um mundo gerado: jogos entre clubes da mesma liga e país. Uso: tsx calibrate-world.ts [jogos por divisão] */
import { generateWorld, matchSetup, type Tier } from '../src/index';
import { climateWeather } from '../src/climate';
import { Rng } from '../../engine/src/index';
import { loadLaws } from '../../engine/src/node';
import { simulateMany } from '../../engine/scripts/pool';

const N = Number(process.argv[2] ?? 300);
const w = generateWorld(process.argv[3] ?? 'calibracao-mundo');
const laws = loadLaws();
const rng = new Rng('pares');
for (const tier of ['platinum', 'silver', 'bronze'] as Tier[]) {
  const setups = Array.from({ length: N }, (_, i) => {
    const country = rng.pick(w.countries).code;
    const clubs = w.clubs.filter((c) => c.country === country && c.tier === tier);
    const a = rng.pick(clubs); let b = rng.pick(clubs); while (b === a) b = rng.pick(clubs);
    return matchSetup(w, a, b, `cal-${tier}-${i}`, climateWeather(rng, a.lat, rng.int(1, 12), a.stadium.covered));
  });
  const res = await simulateMany(setups, laws);
  const goals = res.map((r) => r.score[0] + r.score[1]).sort((x, y) => x - y);
  const margin = res.map((r) => Math.abs(r.score[0] - r.score[1])).sort((x, y) => x - y);
  const mean = goals.reduce((s, x) => s + x, 0) / N;
  const low = res.reduce((s, r) => s + r.goals.filter((g) => g.kind === 'baixa').length, 0) / Math.max(1, mean * N);
  console.log(`${tier.padEnd(9)} ${mean.toFixed(2)} golos/jogo (baixa ${(100 * low).toFixed(0)}%) · 90% até ${goals[Math.floor(0.9 * N)]} golos · máximo ${goals[N - 1]} · diferença média ${(margin.reduce((s, x) => s + x, 0) / N).toFixed(2)}, 90% até ${margin[Math.floor(0.9 * N)]}`);
}
