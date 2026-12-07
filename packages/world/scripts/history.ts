/**
 * Joga a história do Rugball época a época, a partir de 1990.
 * Uso: pnpm historia [--ate 1992] [--paises PT,ES] [--semente rugball-1990] [--pasta nome]
 * (--pasta guarda noutra pasta de data/, para testes com a mesma semente)
 * Retoma a partir da última época guardada em data/ (pode ser interrompido e continuado).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadLaws, repoRoot } from '../../engine/src/node';
import { endOfSeason, generateWorld, holdElections, nationalTeamPrizes, overall, playSeason, playTournament, seasonAwards, tournamentsIn, validateWorld, type World } from '../src/index';
import { Rng } from '../../engine/src/index';
import { COUNTRIES } from '../src/data/countries';

const arg = (k: string, d?: string) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const seed = arg('--semente', 'rugball-1990')!;
const until = Number(arg('--ate', '1990'));
const countries = arg('--paises')?.split(',');
const unknown = countries?.filter((c) => !COUNTRIES.some((x) => x.code === c));
if (unknown?.length) { console.error(`Países desconhecidos: ${unknown.join(', ')}. Códigos válidos: ${COUNTRIES.map((c) => c.code).join(', ')}`); process.exit(1); }
const dir = resolve(repoRoot, 'data', arg('--pasta', seed)!);
mkdirSync(resolve(dir, 'epocas'), { recursive: true });
const laws = loadLaws();
const cfg = JSON.parse(readFileSync(resolve(repoRoot, 'config/jogador.json'), 'utf8'));

let w: World;
const statePath = resolve(dir, 'mundo.json');
if (existsSync(statePath)) { w = JSON.parse(readFileSync(statePath, 'utf8')); console.log(`A retomar na época ${w.season}/${w.season + 1}`); }
else { w = generateWorld(seed); console.log(`Mundo novo "${seed}" (1990)`); }
if (countries) console.log(`Só os países: ${countries.join(', ')}`);

while (w.season <= until) {
  const t0 = Date.now();
  let last = 0;
  const res = await playSeason(w, laws, {
    countries,
    onDate: (date, done, total) => { if (Date.now() - last > 15000) { last = Date.now(); console.log(`  ${date}: ${done}/${total} jogos`); } },
  });
  const off = endOfSeason(w, res, cfg);
  const name = (id: string) => w.clubs.find((c) => c.id === id)?.name ?? id;
  const fmt0 = (v: number) => `${(v / 1e6).toFixed(1)} M€`;
  const pname = (id: string) => w.players.find((p) => p.id === id)?.name ?? w.retired?.find((p) => p.id === id)?.name ?? id;
  const goals = res.matches.reduce((s, m) => s + m.score[0] + m.score[1], 0);
  console.log(`\nÉpoca ${res.season}/${res.season + 1}: ${res.matches.length} jogos em ${((Date.now() - t0) / 60000).toFixed(1)} min · ${(goals / res.matches.length).toFixed(2)} golos por jogo`);
  for (const [country, club] of Object.entries(res.champions)) {
    const ts = res.topScorers[country][0];
    const ups = res.movements.filter((m) => m.country === country && m.to === 'platinum').map((m) => name(m.club));
    const downs = res.movements.filter((m) => m.country === country && m.from === 'platinum').map((m) => name(m.club));
    console.log(`  ${country}: campeão ${name(club)} · melhor marcador ${ts ? `${pname(ts.pid)} (${ts.goals})` : '-'} · sobem ${ups.join(', ')} · descem ${downs.join(', ')}`);
  }
  for (const c of Object.values(res.continental ?? {})) {
    const top = Object.entries(c.earnings).sort((a, b) => b[1] - a[1])[0];
    console.log(`  ${c.name}: vencedor ${c.winner ? name(c.winner) : '-'}${c.runnerUp ? ` (final contra ${name(c.runnerUp)})` : ''}${top ? ` · mais prémios: ${name(top[0])} ${fmt0(top[1])}` : ''}`);
  }
  console.log(`  Defeso: ${off.retired.length} reformas, ${off.draft.length} escolhas no draft, ${off.academy.length} formados nas academias, ${off.signings.length} contratações, ${off.coaches.length} trocas de treinador`);
  // Finanças e mercado.
  const fmt = (v: number) => `${(v / 1e6).toFixed(1)} M€`;
  for (const tier of ['platinum', 'silver', 'bronze']) {
    const acc = off.accounts.filter((a) => Object.entries(res.tables).some(([k, t]) => k.endsWith(`:${tier}`) && t.some((r) => r.club === a.club)));
    if (!acc.length) continue;
    const avg = (f: (a: typeof acc[number]) => number) => acc.reduce((s2, a) => s2 + f(a), 0) / acc.length;
    console.log(`  Finanças ${tier}: receita média ${fmt(avg((a) => a.totalRevenue))}, salários ${Math.round(100 * avg((a) => a.wageRatio))}% das receitas, resultado médio ${fmt(avg((a) => a.result))}`);
  }
  {
    // Dinheiro: reservas da Platinum (em épocas de receita), obras pagas com reservas, impostos e fundações.
    const plat = off.accounts.filter((a) => res.tables[`${w.clubs.find((c) => c.id === a.club)?.country}:platinum`]?.some((r) => r.club === a.club));
    const cashYears = plat.map((a) => a.cashEnd / Math.max(1, a.totalRevenue)).sort((a, b) => a - b);
    const inv = off.investments ?? [];
    const tot = (f: (a: typeof off.accounts[number]) => number) => off.accounts.reduce((s2, a) => s2 + f(a), 0);
    console.log(`  Dinheiro: reservas da Platinum a meio ${cashYears.length ? cashYears[Math.floor(cashYears.length / 2)].toFixed(2) : '-'} épocas de receita · ${inv.length} obras com reservas (${fmt(inv.reduce((s2, x) => s2 + x.costEUR, 0))}) · impostos ${fmt(tot((a) => a.expenses.taxes))} · fundações ${fmt(tot((a) => a.expenses.foundation))} · prémios de assinatura ${fmt(tot((a) => a.expenses.signingBonuses))}`);
  }
  if (off.tactics) {
    const ch = off.tactics.changes, by = (r: string) => ch.filter((x) => x.reason === r).length;
    const sh = Object.entries(off.tactics.shares).sort((a, b) => b[1] - a[1]).map(([s2, v]) => `${s2} ${v}%`).join(', ');
    const pol = off.policies ?? [];
    console.log(`  Estratégia: ${ch.length} treinadores mudaram de estilo (${by('maus resultados')} por maus resultados, ${by('moda')} pela moda, ${by('antídoto')} por antídoto) · estilos: ${sh} · presidentes: ${pol.filter((p) => p.to > p.from).length} a gastar mais, ${pol.filter((p) => p.to < p.from).length} a gastar menos`);
  }
  const allT = [...res.transfers, ...off.transfers];
  const record = allT.sort((a, b) => b.feeEUR - a.feeEUR)[0];
  console.log(`  Mercado: ${allT.length} transferências (${res.transfers.length} no inverno), ${off.contracts.renewed} renovações, ${off.contracts.released} saídas a custo zero${record ? `; maior: ${record.name} por ${fmt(record.feeEUR)} (${name(record.from)} → ${name(record.to)})` : ''}`);
  if (off.events?.length) { (w.events ??= []).push(...off.events); console.log(`  Acontecimentos: ${off.events.map((e) => e.text).join(' · ')}`); }
  if (off.wageCuts.length) console.log(`  Reduções salariais negociadas: ${off.wageCuts.length} clubes (média ${Math.round(off.wageCuts.reduce((a, b) => a + b.cut, 0) / off.wageCuts.length)}%)`);
  const sanc = off.accounts.filter((a) => a.sanctions.length);
  if (sanc.length) console.log(`  Castigos financeiros: ${sanc.map((a) => `${name(a.club)}: ${a.sanctions.join(', ')}`).slice(0, 6).join(' · ')}${sanc.length > 6 ? ` (+${sanc.length - 6})` : ''}`);
  {
    const m = off.members, tot = (f: (x: typeof m[number]) => number) => m.reduce((a, x) => a + f(x), 0);
    const m1 = m.filter((x) => x.member1);
    console.log(`  Sócios: ${tot((x) => x.from).toLocaleString('pt-PT')} → ${tot((x) => x.to).toLocaleString('pt-PT')} (entraram ${tot((x) => x.joined).toLocaleString('pt-PT')}, desistiram ${tot((x) => x.quit).toLocaleString('pt-PT')}, morreram ${tot((x) => x.died).toLocaleString('pt-PT')})${m1.length ? `; morreram ${m1.length} sócios n.º 1, por exemplo ${m1[0].member1!.died} (${name(m1[0].club)}, ${m1[0].member1!.age} anos)` : ''}`);
  }
  if (off.stadiums.length) console.log(`  Obras nos estádios: ${off.stadiums.map((s2) => `${name(s2.club)} ${s2.from} → ${s2.to} lugares (${fmt(s2.costEUR)})`).slice(0, 4).join(' · ')}${off.stadiums.length > 4 ? ` (+${off.stadiums.length - 4})` : ''}`);
  const fedRes = off.federations.reduce((s2, f) => s2 + f.result, 0) / Math.max(1, off.federations.length);
  if (off.federations.length) console.log(`  Federações: resultado médio ${fmt(fedRes)}; prémios de título pagos ${fmt(off.federations.reduce((s2, f) => s2 + f.expenses.titlePrizes, 0))}`);
  // Prémios anuais (júri de jornalistas e federações).
  const awards = seasonAwards(w, res, off.accounts);
  for (const a of awards) (w.awards ??= []).push({ year: res.season, scope: a.scope, award: a.award, winner: a.winner.id, name: a.winner.name, club: a.winner.club });
  const glob = awards.filter((a) => a.scope === 'global');
  if (glob.length) console.log(`  Prémios Rugball: ${glob.map((a) => `${a.name}: ${a.winner.name} (${name(a.winner.club)})`).join(' · ')}`);
  const best = off.draft.sort((a, b) => b.potencial - a.potencial)[0];
  if (best) console.log(`  Melhor promessa do draft: ${best.name} (${best.country}, potencial ${best.potencial}), escolha n.º ${best.pick} de ${name(best.club)}`);
  // Junho: torneios de seleções e eleições.
  const year = res.season + 1;
  const played = countries ?? w.countries.map((c) => c.code);
  const international = [];
  for (const code of tournamentsIn(year)) {
    const t = await playTournament(w, code, year, laws, played);
    if (!t) continue;
    international.push({ ...t, prizes: nationalTeamPrizes(w, t) });
    const cname = (c: string) => w.countries.find((x) => x.code === c)?.name ?? c;
    console.log(`  ${t.name} ${year} (anfitrião ${cname(t.host)}): vencedor ${t.winner ? cname(t.winner) : '-'}${t.runnerUp ? `, final contra ${cname(t.runnerUp)}` : ''}`);
    (w.honours ??= []).push({ year, competition: t.code, winner: t.winner ?? '', runnerUp: t.runnerUp ?? undefined });
  }
  for (const [c, club] of Object.entries(res.champions)) (w.honours ??= []).push({ year: res.season, competition: `liga:${c}`, winner: club });
  for (const c of Object.values(res.continental ?? {})) if (c.winner) (w.honours ??= []).push({ year: res.season, competition: c.code, winner: c.winner, runnerUp: c.runnerUp ?? undefined });
  const rank = new Map<string, number>();
  for (const t of Object.values(res.tables)) t.forEach((r, i) => rank.set(r.club, i / Math.max(1, t.length - 1)));
  const elections = holdElections(w, year, new Rng(`${seed}:eleicoes:${year}`), new Set(played), rank);
  const ent = elections.filter((e) => !e.office.startsWith('clube:'));
  const clubEl = elections.filter((e) => e.office.startsWith('clube:'));
  const changed = clubEl.filter((e) => !e.candidates.find((c) => c.personId === e.winner)?.incumbent).length;
  if (elections.length) console.log(`  Eleições ${year}: ${ent.map((e) => `${e.officeName.replace('Federação de Rugball de ', 'Fed. ')}: ${e.winnerName}${e.note ? ' (exceção dos fundadores)' : ''}`).slice(0, 4).join(' · ')}${ent.length > 4 ? ` (+${ent.length - 4})` : ''} · clubes: ${clubEl.length} eleições, ${changed} novos presidentes`);
  const errs = validateWorld(w);
  console.log(errs.length ? `  PROBLEMAS nas regras (${errs.length}): ${errs.slice(0, 5).join('; ')}` : '  Regras conferidas: sem problemas.');
  writeFileSync(resolve(dir, 'epocas', `${res.season}.json`), JSON.stringify({ ...res, offseason: off, international, elections, awards }));
  writeFileSync(statePath, JSON.stringify(w));
  void overall;
}
