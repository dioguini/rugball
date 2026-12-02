/** Gera o mundo de 1990, confere as regras e escreve data/world-1990.json. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { repoRoot } from '../../engine/src/node';
import { COUNTRIES, generateWorld, overall, validateWorld } from '../src/index';

const seed = process.argv[2] ?? 'rugball-1990';
const t0 = Date.now();
const w = generateWorld(seed);
const errs = validateWorld(w);
const dir = resolve(repoRoot, 'data');
mkdirSync(dir, { recursive: true });
const file = resolve(dir, 'world-1990.json');
writeFileSync(file, JSON.stringify(w));
console.log(`Mundo "${seed}" gerado em ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log(`${w.countries.length} países · ${w.clubs.length} clubes · ${w.players.length} jogadores · ${w.coaches.length} treinadores · ${w.referees.length} árbitros · ${w.presidents.length} presidentes`);
console.log(errs.length ? `PROBLEMAS (${errs.length}):\n  ${errs.slice(0, 20).join('\n  ')}` : 'Regras conferidas: sem problemas.');
for (const c of COUNTRIES) {
  const clubs = w.clubs.filter((k) => k.country === c.code && k.tier === 'platinum');
  const ex = clubs.slice(0, 3).map((k) => `${k.name} (${k.city})`).join(' · ');
  const best = w.players.filter((p) => p.nationality === c.code).sort((a, b) => overall(b) - overall(a))[0];
  console.log(`${c.name.padEnd(14)} ${ex} · melhor jogador: ${best.name} (${best.pos}, ${overall(best)})`);
}
console.log(`\n${file}`);
