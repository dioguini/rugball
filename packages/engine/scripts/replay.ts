/** Simula um jogo com gravação de posições e escreve apps/viewer/replay.json. */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { formationLabel, generateOfficials, generateTeam, randomWeather, Rng, simulateMatch, STYLES } from '../src/index';
import { loadLaws, repoRoot } from '../src/node';

const seed = process.argv[2] ?? 'estreia';
const out = process.argv[3] ?? resolve(repoRoot, 'apps/viewer/replay.json');
const laws = loadLaws();
const rng = new Rng(seed);
const home = generateTeam(rng, { id: 'H', name: 'Vale Azul', short: 'VAZ', style: 'bombardeiro', colors: { primary: '#1d4ed8', secondary: '#ffffff' } });
const away = generateTeam(rng, { id: 'A', name: 'Ribeira Sport', short: 'RIB', style: 'canhao', colors: { primary: '#dc2626', secondary: '#ffffff' } });
const officials = generateOfficials(rng);
const weather = randomWeather(rng);
const r = simulateMatch({ seed, home, away, officials, weather, knockout: false, importance: 0.6, derby: false, recordTracking: true }, laws);

const KEEP = new Set(['golo', 'golo_anulado', 'golo_nao_valido', 'golo_anulado_var', 'golo_validado_var', 'cartao', 'var_revisao', 'penalti', 'fora_de_jogo',
  'substituicao', 'concussao', 'lesao', 'inicio_periodo', 'fim_periodo', 'intervalo', 'fim_do_jogo', 'remate', 'cabecada', 'festejo_excedido',
  'regresso_azul', 'buzina', 'bola_no_arbitro', 'poste', 'barra', 'sorteio', 'lancamento_irregular', 'corte_na_linha', 'mao']);
const team = (t: typeof home) => ({
  name: t.name, short: t.short, colors: t.colors, style: STYLES[t.coach.style].label, formation: formationLabel(t.coach.style), coach: t.coach.name,
  players: t.players.map((p) => ({ id: p.id, name: p.name, number: p.number, pos: p.pos, heightCm: p.heightCm })),
});
const replay = {
  version: 1,
  seed,
  laws: { L: laws.L, W: laws.W, headZone: laws.headZone, boxW: laws.boxW, boxD: laws.boxD, centreR: laws.centreR, goalW: laws.goalW, barH: laws.barH, postH: laws.postH },
  home: team(home), away: team(away),
  officials: { referee: officials.referee.name, ar1: officials.assistants[0].name, ar2: officials.assistants[1].name, fourth: officials.fourth.name, var: officials.var.name },
  weather,
  score: r.score,
  realSeconds: r.realSeconds,
  tracking: r.tracking,
  events: r.events.filter((e) => KEEP.has(e.type)),
  goals: r.goals,
  stats: r.stats,
  cards: r.cards,
};
writeFileSync(out, JSON.stringify(replay));
console.log(`${home.name} ${r.score[0]}-${r.score[1]} ${away.name} · ${r.goals.map((g) => `${g.kind}/${g.part}`).join(', ')}`);
console.log(`Frames: ${r.tracking!.frames.length} · ${(JSON.stringify(replay).length / 1e6).toFixed(1)} MB · ${out}`);
