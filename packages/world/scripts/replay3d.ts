/**
 * Grava jogos reais do mundo, com posições, para o protótipo 3D (apps/viewer3d).
 * Uso: tsx packages/world/scripts/replay3d.ts [--pasta rugball-1990] [--pais PT]
 * Escreve dois jogos do maior dérbi da liga Platinum do país: um normal e outro, com os papéis trocados, na semana de uma causa.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { formationLabel, Rng, simulateMatch, STYLES } from '../../engine/src/index';
import { loadLaws, repoRoot } from '../../engine/src/node';
import { matchSetup, type Club, type World } from '../src/index';
import { climateWeather } from '../src/climate';
import { TIER_ATT } from '../src/finance';
import { stadiumDemand } from '../src/supporters';
import { chooseKits, clubKits } from '../src/kits';

const arg = (k: string, d: string) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const dir = resolve(repoRoot, 'data', arg('--pasta', 'rugball-1990'));
const country = arg('--pais', 'PT');
const w: World = JSON.parse(readFileSync(resolve(dir, 'mundo.json'), 'utf8'));
const laws = loadLaws();
const season = w.season;
const plat = w.clubs.filter((c) => c.country === country && c.tier === 'platinum');
const pres = (c: Club) => c.prestige ?? 0;
// O dérbi entre os dois rivais da Platinum com mais prestígio somado.
const pairs = plat.flatMap((a) => a.rivals.map((id) => plat.find((b) => b.id === id)).filter((b): b is Club => !!b && b.id > a.id).map((b) => [a, b] as [Club, Club]));
const [A, B] = pairs.sort((x, y) => pres(y[0]) + pres(y[1]) - pres(x[0]) - pres(x[1]))[0] ?? [...plat].sort((a, b) => pres(b) - pres(a)).slice(0, 2);
const outDir = resolve(repoRoot, 'apps/viewer3d');
mkdirSync(outDir, { recursive: true });

const KEEP = new Set(['golo', 'golo_anulado', 'golo_nao_valido', 'golo_anulado_var', 'golo_validado_var', 'cartao', 'var_revisao', 'penalti', 'fora_de_jogo',
  'substituicao', 'concussao', 'lesao', 'inicio_periodo', 'fim_periodo', 'intervalo', 'fim_do_jogo', 'remate', 'cabecada', 'festejo_excedido',
  'regresso_azul', 'buzina', 'bola_no_arbitro', 'poste', 'barra', 'sorteio', 'lancamento_irregular', 'corte_na_linha', 'mao']);

function record(home: Club, away: Club, date: string, file: string) {
  const seed = `3d:${home.id}:${away.id}:${date}`;
  const rng = new Rng(seed);
  const weather = climateWeather(rng.fork('tempo'), home.lat, Number(date.slice(5, 7)), home.stadium.covered);
  const s = matchSetup(w, home, away, seed, weather, { importance: 0.7, recordTracking: true });
  const kits = chooseKits(w.seed, home, away, date);
  s.home.colors = { primary: kits.home.shirt, secondary: kits.home.trim };
  s.away.colors = { primary: kits.away.shirt, secondary: kits.away.trim };
  const r = simulateMatch(s, laws);
  const looks = new Map(w.players.map((p) => [p.id, p.looks]));
  const team = (c: Club, t: typeof s.home, kit: typeof kits.home) => ({
    name: c.name, short: c.short, city: c.city, colors: t.colors, style: STYLES[t.coach.style].label, formation: formationLabel(t.coach.style), coach: t.coach.name,
    kit, kits: clubKits(w.seed, c),
    players: t.players.map((p) => ({ id: p.id, name: p.name, number: p.number, pos: p.pos, heightCm: p.heightCm, looks: looks.get(p.id) })),
  });
  const attendance = Math.round(Math.min(home.stadium.capacity, stadiumDemand(home, TIER_ATT.platinum, 0.7) * 1.15));
  const replay = {
    version: 2, seed, date, season, kickoff: '20:00', country,
    competition: `Liga Platinum ${season}/${String(season + 1).slice(2)}`,
    stadium: { name: home.stadium.name, capacity: home.stadium.capacity, covered: home.stadium.covered, attendance },
    laws: { L: laws.L, W: laws.W, headZone: laws.headZone, boxW: laws.boxW, boxD: laws.boxD, centreR: laws.centreR, goalW: laws.goalW, barH: laws.barH, postH: laws.postH },
    home: team(home, s.home, kits.home), away: team(away, s.away, kits.away),
    referee: kits.referee, cause: kits.cause ?? null,
    officials: { referee: s.officials.referee.name, ar1: s.officials.assistants[0].name, ar2: s.officials.assistants[1].name, fourth: s.officials.fourth.name, var: s.officials.var.name },
    weather, score: r.score, realSeconds: r.realSeconds, tracking: r.tracking,
    events: r.events.filter((e) => KEEP.has(e.type)), goals: r.goals, stats: r.stats, cards: r.cards,
  };
  writeFileSync(resolve(outDir, file), JSON.stringify(replay));
  console.log(`${file}: ${home.name} ${r.score[0]}-${r.score[1]} ${away.name} (${date}${kits.cause ? `, ${kits.cause.name}` : ''}) · casa ${kits.home.kind} ${kits.home.shirt}, fora ${kits.away.kind} ${kits.away.shirt}, árbitro ${kits.referee.name} · ${(JSON.stringify(replay).length / 1e6).toFixed(1)} MB`);
}

record(A, B, `${season}-10-04`, 'jogo.json');
record(B, A, `${season}-11-18`, 'jogo-causa.json');
