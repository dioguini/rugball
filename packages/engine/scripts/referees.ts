/** Erros decisivos dos árbitros por categoria (antes e depois do VAR). */
import { generateOfficials, generateTeam, randomWeather, Rng, STYLES, type StyleName } from '../src/index';
import { loadLaws } from '../src/node';
import { simulateMany } from './pool';

const N = Number(process.argv[2] ?? 500);
const laws = loadLaws();
const rng = new Rng(process.argv[3] ?? 'arbitros');
const styles = Object.keys(STYLES) as StyleName[];
const setups = Array.from({ length: N }, (_, i) => ({
  seed: `arb-${i}`, knockout: false, importance: rng.range(0, 1), derby: rng.chance(0.1), recordTracking: false, weather: randomWeather(rng),
  home: generateTeam(rng, { id: 'H', name: 'C', short: 'C', style: rng.pick(styles), colors: { primary: '#f00', secondary: '#fff' } }),
  away: generateTeam(rng, { id: 'A', name: 'F', short: 'F', style: rng.pick(styles), colors: { primary: '#00f', secondary: '#fff' } }),
  officials: generateOfficials(rng),
}));
const results = await simulateMany(setups, laws);
const initial = new Map<string, number>(), final = new Map<string, number>();
let gi = 0, gf = 0;
for (const r of results) {
  let wi = false, wf = false;
  for (const d of r.decisions) {
    if (!d.decisive) continue;
    const k = `${d.category}: ${d.truth} → ${d.call}`;
    if (!d.correct) { initial.set(k, (initial.get(k) ?? 0) + 1); wi = true; }
    if (!d.finalCorrect) { const kf = `${d.category}: ${d.truth} → ${d.finalCall}`; final.set(kf, (final.get(kf) ?? 0) + 1); wf = true; }
  }
  if (wi) gi++; if (wf) gf++;
}
const show = (m: Map<string, number>) => [...m.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${(v / N).toFixed(3)} por jogo  ${k}`).join('\n');
console.log(`${N} jogos · jogos com erro decisivo: antes do VAR 1 em ${(N / gi).toFixed(1)}, depois 1 em ${(N / gf).toFixed(1)}`);
console.log('Antes do VAR:\n' + show(initial));
console.log('Depois do VAR:\n' + show(final));
const goalReasons = new Map<string, number>();
for (const r of results) for (const e of r.events) if (e.type === 'var_verificacao') {
  const d = e.data as { reason: string; initialValid: boolean; finalValid: boolean; truthValid: boolean };
  if (d.finalValid !== d.truthValid) goalReasons.set(`${d.reason} (${d.truthValid ? 'válido anulado' : 'inválido validado'})`, (goalReasons.get(`${d.reason} (${d.truthValid ? 'válido anulado' : 'inválido validado'})`) ?? 0) + 1);
}
console.log('Golos mal decididos no fim, por motivo:\n' + show(goalReasons));
