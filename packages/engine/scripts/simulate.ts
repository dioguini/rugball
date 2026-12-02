/** Simula N jogos entre equipas geradas e mostra as estatísticas de calibração. */
import { generateOfficials, generateTeam, randomWeather, Rng, STYLES, type StyleName } from '../src/index';
import { loadLaws } from '../src/node';
import { simulateMany } from './pool';

const N = Number(process.argv[2] ?? 200);
const seed = process.argv[3] ?? 'calibracao';
const laws = loadLaws();
if (process.env.FESTEJO) laws.celebrationS = Number(process.env.FESTEJO);
const celebTimes: number[] = [];
let goalsWithYellow = 0, goalEvents = 0;
const rng = new Rng(seed);
const styles = Object.keys(STYLES) as StyleName[];

const acc = {
  goals: 0, low: 0, high: 0, own: 0, pens: 0, penGoals: 0, headers: 0, shotsHigh: 0, crosses: 0,
  yellow: 0, blue: 0, red: 0, fouls: 0, offsides: 0, corners: 0, throwIns: 0, real: 0, useful: 0,
  decisiveInitialWrong: 0, decisiveFinalWrong: 0, varReviews: 0, celebrationYellows: 0, concussions: 0, subs: 0,
  draws: 0, disallowed: 0, kickoffGoals: 0, refHits: 0, posts: 0, bars: 0,
};
const goalDist: number[] = [];
const scoreHist = new Map<number, number>();
const t0 = Date.now();
const setups = Array.from({ length: N }, (_, i) => {
  const sa = rng.pick(styles), sb = rng.pick(styles);
  const home = generateTeam(rng, { id: 'H', name: 'Casa', short: 'CAS', style: sa, colors: { primary: '#c0392b', secondary: '#fff' } });
  const away = generateTeam(rng, { id: 'A', name: 'Fora', short: 'FOR', style: sb, colors: { primary: '#2c3e50', secondary: '#fff' } });
  return {
    seed: `${seed}-${i}`, home, away, officials: generateOfficials(rng), weather: randomWeather(rng),
    knockout: false, importance: rng.range(0, 1), derby: rng.chance(0.1), recordTracking: false,
  };
});
const threads = Number(process.env.THREADS ?? 0) || undefined;
const results = await simulateMany(setups, laws, threads);
for (const r of results) {
  const g = r.score[0] + r.score[1];
  acc.goals += g;
  scoreHist.set(g, (scoreHist.get(g) ?? 0) + 1);
  if (r.score[0] === r.score[1]) acc.draws++;
  for (const x of r.goals) {
    if (x.kind === 'baixa') acc.low++; else acc.high++;
    if (x.ownGoal) acc.own++;
    if (x.reason === 'penalti') acc.penGoals++;
    if (x.directFrom === 'kickoff' || (x.reason === 'pe_baliza_alta' && x.distance > 50)) acc.kickoffGoals++;
    if (x.kind === 'alta') goalDist.push(x.distance);
  }
  for (const s of r.stats) {
    acc.headers += s.headers; acc.shotsHigh += s.shotsHigh; acc.crosses += s.crosses; acc.fouls += s.fouls;
    acc.offsides += s.offsides; acc.corners += s.corners; acc.throwIns += s.throwIns;
  }
  acc.yellow += r.cards.yellow[0] + r.cards.yellow[1]; acc.blue += r.cards.blue[0] + r.cards.blue[1]; acc.red += r.cards.red[0] + r.cards.red[1];
  acc.real += r.realSeconds; acc.useful += r.usefulSeconds;
  let initWrong = false, finalWrong = false;
  for (const d of r.decisions) {
    if (d.decisive && !d.correct) initWrong = true;
    if (d.decisive && !d.finalCorrect) finalWrong = true;
    if (d.varReviewed) acc.varReviews++;
  }
  if (initWrong) acc.decisiveInitialWrong++;
  if (finalWrong) acc.decisiveFinalWrong++;
  r.events.forEach((e, j) => {
    if (e.type !== 'golo') return;
    goalEvents++;
    const ko = r.events.slice(j + 1).find((x) => x.type === 'recomeco' || x.type === 'fim_periodo' || x.type === 'golo_anulado_var');
    if (ko && ko.type === 'recomeco') celebTimes.push(ko.t - e.t);
    const next = r.events.slice(j + 1).findIndex((x) => x.type === 'recomeco');
    if (r.events.slice(j + 1, j + 1 + (next < 0 ? 0 : next)).some((x) => x.type === 'festejo_excedido')) goalsWithYellow++;
  });
  for (const e of r.events) {
    if (e.type === 'penalti') acc.pens++;
    if (e.type === 'festejo_excedido') acc.celebrationYellows++;
    if (e.type === 'concussao') acc.concussions++;
    if (e.type === 'substituicao') acc.subs++;
    if (e.type === 'golo_anulado' || e.type === 'golo_anulado_var') acc.disallowed++;
    if (e.type === 'bola_no_arbitro') acc.refHits++;
    if (e.type === 'poste') acc.posts++;
    if (e.type === 'barra') acc.bars++;
  }
}
const pg = (v: number) => (v / N).toFixed(2);
const pct = (a: number, b: number) => (b ? ((100 * a) / b).toFixed(0) + '%' : '-');
console.log(`\n${N} jogos em ${((Date.now() - t0) / 1000).toFixed(1)} s (${threads ?? 'todos os'} núcleos)\n`);
console.log(`Golos por jogo           ${pg(acc.goals)}   (baliza baixa ${pct(acc.low, acc.goals)}, alta ${pct(acc.high, acc.goals)})`);
console.log(`Empates                  ${pct(acc.draws, N)}`);
console.log(`Distribuição de golos    ${[...scoreHist.entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => `${k}:${v}`).join('  ')}`);
console.log(`Remates de pé à alta     ${pg(acc.shotsHigh)} por jogo, conversão ${pct(acc.high - acc.penGoals, acc.shotsHigh)}`);
console.log(`Distância média golo alto ${(goalDist.reduce((a, b) => a + b, 0) / Math.max(1, goalDist.length)).toFixed(1)} m`);
console.log(`Cabeçadas                ${pg(acc.headers)} por jogo · cruzamentos ${pg(acc.crosses)}`);
console.log(`Penáltis                 ${pg(acc.pens)} por jogo, convertidos ${pct(acc.penGoals, acc.pens)}`);
console.log(`Autogolos                ${pg(acc.own)} · golos anulados ${pg(acc.disallowed)}`);
console.log(`Faltas                   ${pg(acc.fouls)} · fora de jogo ${pg(acc.offsides)} · cantos ${pg(acc.corners)} · laterais ${pg(acc.throwIns)}`);
console.log(`Cartões                  amarelos ${pg(acc.yellow)} (festejos ${pg(acc.celebrationYellows)}) · azuis ${pg(acc.blue)} · vermelhos ${pg(acc.red)}`);
console.log(`Concussões               ${pg(acc.concussions)} · substituições ${pg(acc.subs)}`);
console.log(`Erro decisivo inicial    1 em cada ${(N / Math.max(1, acc.decisiveInitialWrong)).toFixed(1)} jogos (alvo: 4)`);
console.log(`Erro decisivo após VAR   1 em cada ${(N / Math.max(1, acc.decisiveFinalWrong)).toFixed(1)} jogos (alvo: 20)`);
console.log(`Revisões VAR             ${pg(acc.varReviews)} por jogo`);
console.log(`Bola no árbitro          ${pg(acc.refHits)} · postes ${pg(acc.posts)} · barra ${pg(acc.bars)}`);
celebTimes.sort((a, b) => a - b);
const q = (f: number) => celebTimes[Math.floor(f * (celebTimes.length - 1))]?.toFixed(0);
console.log(`Festejos (limite ${laws.celebrationS} s): do golo ao pontapé de saída mediana ${q(0.5)} s, 90% até ${q(0.9)} s, máximo ${q(1)} s; golos com amarelo por festejo ${pct(goalsWithYellow, goalEvents)}`);
console.log(`Duração real             ${(acc.real / N / 60).toFixed(1)} min (tempo útil ${(acc.useful / N / 60).toFixed(1)} min)\n`);
