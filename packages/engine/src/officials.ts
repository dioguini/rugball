import { evaluateGoal, type GoalKind, type GoalTruth } from './laws';
import { clamp, dist, n, pointSeg, hyp, hyp3 } from './math';
import type { Match } from './match';
import type { Incident, OffsideSnapshot, OfficialState, PlayerState } from './state';
import type { Side } from './types';

// ───────────── corpos dos árbitros ─────────────

function moveOfficial(m: Match, o: OfficialState, dt: number, urgency: number) {
  const dx = o.tx - o.x, dy = o.ty - o.y;
  const d = hyp(dx, dy);
  const vmax = o.vmax * (0.8 + 0.2 * o.stamina) * clamp(urgency, 0.35, 1);
  let dvx: number, dvy: number;
  if (d > 0.1) {
    const sp = Math.min(vmax, Math.sqrt(2 * o.acc * d) * 0.9);
    dvx = (dx / d) * sp - o.vx; dvy = (dy / d) * sp - o.vy;
  } else { dvx = -o.vx; dvy = -o.vy; }
  const dv = hyp(dvx, dvy), amax = o.acc * dt;
  if (dv > amax) { dvx *= amax / dv; dvy *= amax / dv; }
  o.vx += dvx; o.vy += dvy;
  o.x += o.vx * dt; o.y += o.vy * dt;
  const effort = hyp(o.vx, o.vy) / o.vmax;
  if (m.phase === 'live') o.stamina = clamp(o.stamina - dt * (0.00003 + 0.0008 * effort ** 3), 0.4, 1);
  if (effort < 0.3) o.stamina = clamp(o.stamina + dt * 0.0003, 0.4, 1);
}

/** Linha de fora de jogo na metade de um assistente (a do último defensor ou a da bola). */
function offsideLineInHalf(m: Match, leftHalf: boolean): number {
  const goalX = leftHalf ? 0 : m.L;
  const defending: Side = m.ownGoalX(0) === goalX ? 0 : 1;
  const defs = m.onPitch(defending);
  let line = leftHalf ? m.L / 2 : m.L / 2;
  for (const d of defs) line = leftHalf ? Math.min(line, d.x) : Math.max(line, d.x);
  line = leftHalf ? Math.min(line, m.ball.x) : Math.max(line, m.ball.x);
  return leftHalf ? clamp(line, 1, m.L / 2) : clamp(line, m.L / 2, m.L - 1);
}

export function updateOfficials(m: Match, dt: number) {
  const [ref, ar1, ar2, fourth] = m.officials;
  const a = m.setup.officials.referee.attrs;
  const b = m.ball;
  if (m.phase === 'review') {
    const s = m.monitorSpot(); ref.tx = s.x; ref.ty = s.y;
    moveOfficial(m, ref, dt, 0.7);
  } else if (m.phase === 'break' || m.phase === 'celebration') {
    ref.tx = m.L / 2 - 4; ref.ty = m.W / 2 - 6;
    moveOfficial(m, ref, dt, 0.45);
  } else {
    // Sistema diagonal: corre a diagonal de (12, 60) a (93, 8), puxado para o lance.
    const look = 0.4 + 0.8 * n(a.posicionamento);
    const fx = b.x + b.vx * look, fy = b.y + b.vy * look;
    const yd = 60 + ((fx - 12) * (8 - 60)) / (93 - 12);
    let tx = fx + (fx < m.L / 2 ? 5 : -5), ty = clamp(yd * 0.7 + fy * 0.3, 4, m.W - 4);
    const d = dist(tx, ty, fx, fy);
    const want = 12 + 6 * (1 - n(a.posicionamento));
    if (d < 8 || d > 24) {
      const ang = Math.atan2(ty - fy, tx - fx);
      tx = fx + Math.cos(ang) * want; ty = clamp(fy + Math.sin(ang) * want, 2, m.W - 2);
    }
    ref.tx = clamp(tx, 3, m.L - 3); ref.ty = ty;
    const urgency = dist(ref.x, ref.y, ref.tx, ref.ty) > 10 ? 1 : 0.65;
    moveOfficial(m, ref, dt, m.phase === 'live' ? urgency : 0.5);
  }
  // Assistentes: AR1 na linha y = -1 (metade esquerda), AR2 na linha y = W+1 (metade direita).
  const live = m.phase === 'live' || m.phase === 'setup';
  ar1.ty = -1; ar2.ty = m.W + 1;
  ar1.tx = live ? offsideLineInHalf(m, true) : m.L / 2 - 6;
  ar2.tx = live ? offsideLineInHalf(m, false) : m.L / 2 + 6;
  moveOfficial(m, ar1, dt, 1);
  moveOfficial(m, ar2, dt, 1);
  fourth.tx = m.L / 2; fourth.ty = -4;
  moveOfficial(m, fourth, dt, 0.4);
}

/** A bola que bate no árbitro continua em jogo (Lei 9). */
export function ballHitsReferee(m: Match) {
  const r = m.ref(), b = m.ball;
  if (m.t < m.refHitUntil || b.z > 1.85) return;
  const sp = hyp(b.vx, b.vy);
  if (sp < 2 || dist(r.x, r.y, b.x, b.y) > 0.3) return;
  m.refHitUntil = m.t + 0.5;
  // Na maioria das vezes o árbitro desvia-se da bola a tempo.
  if (m.rng.chance(0.85)) return;
  const ang = Math.atan2(b.y - r.y, b.x - r.x) + m.rng.normal(0, 0.5);
  b.vx = Math.cos(ang) * sp * 0.35; b.vy = Math.sin(ang) * sp * 0.35; b.vz = Math.abs(b.vz) * 0.3;
  m.event('bola_no_arbitro');
}

// ───────────── perceção ─────────────

export function visibility(m: Match, o: { x: number; y: number }, x: number, y: number, skill: number): number {
  const d = dist(o.x, o.y, x, y);
  let occl = 0;
  for (const p of m.players) {
    if (p.status !== 'pitch') continue;
    if (dist(p.x, p.y, x, y) < 1.5) continue;
    if (pointSeg(p.x, p.y, o.x, o.y, x, y).d < 0.6) occl++;
  }
  return clamp(1.2 - d / 40, 0.3, 1) * 0.82 ** occl * (0.85 + 0.15 * skill);
}

function crowdPressure(m: Match): number {
  return clamp(0.3 + 0.4 * m.setup.importance + (m.setup.derby ? 0.25 : 0), 0, 1);
}

// ───────────── fora de jogo ─────────────

export function offsideSnapshot(m: Match, side: Side): OffsideSnapshot | null {
  const kicker = m.lastTouch();
  const opp = m.onPitch((1 - side) as Side);
  let lastDef = 0;
  for (const d of opp) lastDef = Math.max(lastDef, m.u(side, d.x));
  const ballU = m.u(side, m.ball.x);
  const line = Math.max(lastDef, ballU);
  const margins = new Map<PlayerState, number>();
  for (const p of m.onPitch(side)) {
    if (kicker && p.def.id === kicker.pid) continue;
    const u = m.u(side, p.x);
    if (u <= m.L / 2) continue;
    const margin = u - line;
    if (margin > -2.5) margins.set(p, margin);
  }
  return { side, t: m.t, margins, lineX: m.xOf(side, line) };
}

export function offsideOnTouch(m: Match, p: PlayerState) {
  const snap = m.offsideSnap;
  if (!snap) return;
  const last = m.lastTouch();
  if (p.side !== snap.side) {
    // Um adversário que joga a bola deliberadamente anula a situação; um desvio não.
    if (last && last.deliberate && last.kind !== 'deflect') m.offsideSnap = null;
    return;
  }
  m.offsideSnap = null;
  const margin = snap.margins.get(p);
  if (margin === undefined) return;
  const leftHalf = snap.lineX < m.L / 2;
  const ar = leftHalf ? m.officials[1] : m.officials[2];
  const arDef = m.setup.officials.assistants[leftHalf ? 0 : 1];
  const e = Math.abs(ar.x - snap.lineX);
  const sigma = (0.12 + 0.045 * e) * (1.5 - n(arDef.attrs.percecao)) * (1 + 0.25 * crowdPressure(m) * (1 - n(arDef.attrs.pressao)));
  const perceived = margin + m.rng.normal(0, sigma) - 0.05;
  const truth = margin > 0 ? 'fora' : 'nada';
  const call = perceived > 0 ? 'fora' : 'nada';
  const by = leftHalf ? 'ar1' : 'ar2';
  if (margin > -1 || call === 'fora') m.decision('fora_de_jogo', by, truth, call, false, { side: p.side, pid: p.def.id });
  if (call === 'fora') {
    m.stats[p.side].offsides++;
    m.event('fora_de_jogo', { side: p.side, pid: p.def.id, data: { margin: Math.round(margin * 100) / 100, correct: truth === call } });
    m.pendingOffsideStop = { side: (1 - p.side) as Side, x: p.x, y: p.y };
  } else if (truth === 'fora') {
    if (m.attack && m.attack.side === p.side) m.attack.offside = { p, margin, x: p.x, y: p.y };
    else m.attack = { side: p.side, offside: { p, margin, x: p.x, y: p.y } };
  }
}

// ───────────── golos ─────────────

export interface GoalJudgement { initialValid: boolean; finalValid: boolean; reviewS: number; offsideCall: boolean; }

export function judgeGoal(m: Match, g: {
  truth: GoalTruth; truthValid: boolean; offside: { margin: number } | null; kind: GoalKind;
  aboveposts: number | null; attacking: Side; defending: Side;
}): GoalJudgement {
  const O = m.setup.officials;
  const ra = O.referee.attrs;
  const rng = m.rng;
  const d = g.truth.decisive;
  let initialValid = g.truth.valid;
  let clearness = 1;
  let reason = 'parte_do_corpo';
  // Parte do corpo, bola parada direta: quase sempre bem visto.
  if (rng.chance(0.012 * (1.3 - n(ra.conhecimento)))) { initialValid = !initialValid; clearness = 0.95; }
  // Pé: posição da bola face à linha de terço, vista pelo assistente da metade.
  const placed = d?.setPiece === 'penalty' || d?.setPiece === 'free_kick' || d?.setPiece === 'kickoff';
  if (d && d.part === 'pe' && g.kind === 'alta' && g.truth.lineMargin !== null && !g.truth.ownGoal && !placed) {
    const lineX = m.xOf(g.attacking, m.L - m.laws.headZone);
    const leftHalf = lineX < m.L / 2;
    const ar = m.officials[leftHalf ? 1 : 2];
    const arDef = O.assistants[leftHalf ? 0 : 1];
    const e = Math.abs(ar.x - lineX);
    const sigma = (0.1 + 0.02 * e) * (1.5 - n(arDef.attrs.percecao));
    const perceivedOk = g.truth.lineMargin + rng.normal(0, sigma) >= 0;
    const truthOk = g.truth.lineMargin >= 0;
    if (perceivedOk !== truthOk) {
      initialValid = perceivedOk && g.truth.reason !== 'direto_de_canto';
      const am = Math.abs(g.truth.lineMargin);
      clearness = am > 0.3 ? 0.95 : am > 0.1 ? 0.8 : 0.55;
      reason = 'linha_de_terco';
    }
  }
  // Acima dos postes: prolongamento imaginário, decisão de julgamento sem tecnologia.
  if (g.aboveposts !== null) {
    const r = m.ref();
    const goalX = m.ownGoalX(g.defending);
    const dd = dist(r.x, r.y, goalX, m.W / 2);
    const sigma = (0.25 + 0.06 * Math.max(0, m.ball.z - 7)) * (1.4 - n(ra.posicionamento)) * (1 + dd / 40);
    const perceivedIn = g.aboveposts + rng.normal(0, sigma) > 0;
    const truthIn = g.aboveposts > 0;
    if (perceivedIn !== truthIn) {
      initialValid = perceivedIn && g.truth.valid;
      clearness = Math.abs(g.aboveposts) > 0.8 ? 0.85 : 0.15;
      reason = 'prolongamento_dos_postes';
    }
  }
  // Autogolo: o toque do defensor foi intencional ou um desvio?
  const lastT = m.lastTouch();
  if (lastT && lastT.side === g.defending) {
    const alt = m.history.slice(0, -1).concat([{ ...lastT, deliberate: !lastT.deliberate, kind: lastT.deliberate ? 'deflect' : 'clear' }]);
    const altValid = evaluateGoal(alt, g.defending, g.kind, m.laws.headZone).valid;
    if (altValid !== g.truth.valid && rng.chance(0.12 * (1.3 - n(ra.leitura)))) {
      initialValid = altValid; clearness = 0.6; reason = 'intencao_do_defensor';
    }
  }
  // Fora de jogo não assinalado durante o lance: o árbitro valida.
  if (g.offside && !g.truth.ownGoal && g.truth.valid) {
    initialValid = initialValid && true;
    reason = 'fora_de_jogo';
    clearness = g.offside.margin > 0.3 ? 0.97 : g.offside.margin > 0.05 ? 0.9 : 0.5;
  }

  const truthStr = g.truthValid ? 'valido' : 'invalido';
  const callStr = initialValid ? 'valido' : 'invalido';
  const dec = m.decision('golo', 'ref', truthStr, callStr, true, { side: g.attacking, pid: d?.pid });
  let finalValid = initialValid;
  let reviewS = 0;
  const va = O.var.attrs;
  if (initialValid !== g.truthValid) {
    if (rng.chance(clearness * (0.75 + 0.25 * n(va.analise)))) {
      dec.varReviewed = true;
      finalValid = rng.chance(0.95) ? g.truthValid : initialValid;
      reviewS = finalValid !== initialValid ? rng.range(20, 60) : 0;
    }
  } else if (rng.chance(0.0012 * (1.4 - n(va.analise)))) {
    dec.varReviewed = true;
    finalValid = !initialValid;
    reviewS = rng.range(30, 70);
  }
  dec.finalCall = finalValid ? 'valido' : 'invalido';
  dec.finalCorrect = dec.finalCall === truthStr;
  m.event('var_verificacao', { side: g.attacking, data: { reason, initialValid, finalValid, truthValid: g.truthValid } });
  return { initialValid, finalValid, reviewS, offsideCall: !!g.offside && !finalValid };
}

// ───────────── faltas ─────────────

export interface FoulJudgement { called: boolean; severity: number; advantage: boolean; reviewS: number; }

const SEV_NAMES = ['livre', 'amarelo', 'azul', 'vermelho'];

export function judgeIncident(m: Match, inc: Incident, victimKeepsBall: boolean): FoulJudgement {
  const O = m.setup.officials;
  const ra = O.referee.attrs;
  const rng = m.rng;
  const ref = m.ref();
  const vis = visibility(m, ref, inc.x, inc.y, n(ra.posicionamento));
  // O assistente mais perto ajuda nos lances junto à linha.
  const ar = inc.y < m.W / 2 ? m.officials[1] : m.officials[2];
  const arVis = clamp(1 - dist(ar.x, ar.y, inc.x, inc.y) / 25, 0, 1) * 0.5;
  const pressure = crowdPressure(m) * (1 - n(ra.pressao));
  const homeBias = inc.offender.side === 1 ? 1 : -1;
  const isFoul = inc.kind !== 'limpo';
  let called: boolean;
  if (isFoul) {
    // Na grande área e nas entradas violentas o árbitro está mais atento.
    const p = clamp((0.38 + 0.45 * n(ra.leitura)) * (0.5 + 0.5 * vis) + 0.33 * inc.obvious + 0.05 * homeBias * pressure +
      (inc.inBox ? 0.08 : 0) + (inc.severity === 3 ? 0.2 : 0), 0.05, 0.985);
    called = rng.chance(1 - (1 - p) * (1 - arVis * 0.5));
  } else {
    const est = O.referee.estilo;
    const p = (0.03 + 0.07 * est) * (1.2 - n(ra.leitura)) * (1 - 0.5 * vis) * (1 + 0.6 * homeBias * pressure) * (inc.inBox ? 0.6 : 1);
    called = rng.chance(clamp(p, 0, 0.3));
  }
  let severity = 0;
  if (called) {
    const base = isFoul ? inc.severity : (rng.chance(0.08 + 0.12 * O.referee.estilo) ? 1 : 0);
    severity = base;
    const ok = 0.6 + 0.25 * n(ra.criterio);
    if (!rng.chance(ok)) {
      let up = rng.chance(0.4 + 0.4 * O.referee.estilo);
      // Transformar um azul em vermelho é um erro grave e raro; o mais comum é errar entre amarelo e azul.
      if (up && base === 2 && !rng.chance(0.25)) up = false;
      severity = clamp(base + (up ? 1 : -1), 0, 3);
    }
    // Um segundo amarelo num lance duvidoso: o árbitro tende a dar o benefício da dúvida.
    if (severity === 1 && inc.offender.yellow > 0 && rng.chance(0.6 * (1 - inc.obvious))) severity = 0;
  }
  const truthStr = isFoul ? 'falta' : 'limpo';
  const callStr = called ? 'falta' : 'limpo';
  const decisivePen = inc.inBox && (isFoul || called);
  const decFoul = m.decision(inc.inBox ? 'penalti' : 'falta', 'ref', truthStr, callStr, decisivePen, { side: inc.offender.side, pid: inc.offender.def.id });
  const truthSev = isFoul ? inc.severity : 0;
  let decCard = null as ReturnType<Match['decision']> | null;
  if (called || truthSev > 0) {
    decCard = m.decision(truthSev === 3 || severity === 3 ? 'vermelho' : 'cartao', 'ref', SEV_NAMES[truthSev], called ? SEV_NAMES[severity] : 'nada',
      truthSev === 3 || severity === 3, { side: inc.offender.side, pid: inc.offender.def.id });
  }

  // VAR: penáltis e vermelhos diretos.
  const va = O.var.attrs;
  let reviewS = 0;
  if (decisivePen && called !== isFoul) {
    if (rng.chance(clamp(0.55 + 0.5 * inc.obvious, 0, 0.97) * (0.75 + 0.25 * n(va.analise)))) {
      decFoul.varReviewed = true;
      called = isFoul;
      reviewS = rng.range(25, 70);
      if (!called) severity = 0; else if (severity === 0) severity = inc.severity;
      decFoul.finalCall = called ? 'falta' : 'limpo';
      decFoul.finalCorrect = decFoul.finalCall === truthStr;
    }
  }
  if (decCard && (truthSev === 3) !== (called && severity === 3)) {
    if (rng.chance(clamp(0.55 + 0.5 * inc.obvious, 0, 0.97) * (0.75 + 0.25 * n(va.analise)))) {
      decCard.varReviewed = true;
      if (truthSev === 3) { called = true; severity = 3; } else if (severity === 3) severity = truthSev;
      reviewS = Math.max(reviewS, rng.range(30, 60));
    }
  }
  if (decCard) {
    decCard.finalCall = called ? SEV_NAMES[severity] : 'nada';
    decCard.finalCorrect = decCard.finalCall === SEV_NAMES[truthSev];
  }
  if (decFoul.finalCall === decFoul.call) {
    decFoul.finalCall = called ? 'falta' : 'limpo';
    decFoul.finalCorrect = decFoul.finalCall === truthStr;
  }
  const advantage = called && reviewS === 0 && !inc.inBox && victimKeepsBall && severity < 3 && rng.chance(0.3 + 0.5 * n(ra.gestao));
  return { called, severity, advantage, reviewS };
}
