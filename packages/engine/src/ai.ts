import { airborne, kickVelocity, requiredShotSpeed, solveKick, stepBall, type Ball, type BallEnv } from './ball';
import { clamp, dist, lerp, n, phi, pointSeg, pWithin, sigmoid, hyp, hyp3 } from './math';
import type { Match } from './match';
import * as OFF from './officials';
import { TUNING } from './params';
import type { Incident, PlayerState } from './state';
import { formationSlots, STYLES, type Slot } from './tactics';
import { XT, XT_DU, XT_DW } from './xt';
import type { BodyPart, RestartType, Side } from './types';

const R = TUNING.ballRadius;
const slotCache = new WeakMap<Match, [Slot[], Slot[]]>();
function slot(m: Match, p: PlayerState): Slot {
  let c = slotCache.get(m);
  if (!c) { c = [formationSlots(m.styles[0]), formationSlots(m.styles[1])]; slotCache.set(m, c); }
  return c[p.side][Math.max(0, p.slot)] ?? { pos: p.pos, u: 40, v: 34 };
}
const pressing = new WeakMap<Match, Set<PlayerState>>();
const chasing = new WeakMap<Match, Set<PlayerState>>();
const setOf = (w: WeakMap<Match, Set<PlayerState>>, m: Match) => { let s = w.get(m); if (!s) { s = new Set(); w.set(m, s); } return s; };

type Mode = 'normal' | 'defend' | 'chase';
export function modeOf(m: Match, side: Side): Mode {
  const late = m.period >= 2 && m.clock > m.periodLength() - 180;
  const diff = m.score[side] - m.score[1 - side];
  if (late && diff > 0) return 'defend';
  if (late && diff < 0) return 'chase';
  return 'normal';
}
function attitude(m: Match, side: Side) {
  const mode = modeOf(m, side);
  return m.style(side).attitude + (mode === 'chase' ? 0.7 : mode === 'defend' ? -0.6 : 0);
}

const xy = (m: Match, side: Side, u: number, v: number) => ({ x: m.xOf(side, clamp(u, 0.5, m.L - 0.5)), y: clamp(v, 0.5, m.W - 0.5) });
const goalY = (m: Match) => m.W / 2;

/** Valor de uma posição para a equipa com a bola (probabilidade aproximada de golo na posse). */
export function threat(m: Match, side: Side, x: number, y: number): number {
  if (XT) {
    // Grelha aprendida (scripts/learn-xt.ts), com interpolação bilinear.
    const fu = clamp(m.u(side, x) / XT_DU, 0, XT.length - 1), fw = clamp(Math.abs(y - goalY(m)) / XT_DW, 0, XT[0].length - 1);
    const i = Math.min(XT.length - 2, Math.floor(fu)), j = Math.min(XT[0].length - 2, Math.floor(fw));
    const a = fu - i, b = fw - j;
    return (XT[i][j] * (1 - a) + XT[i + 1][j] * a) * (1 - b) + (XT[i][j + 1] * (1 - a) + XT[i + 1][j + 1] * a) * b;
  }
  const d = m.distToGoal(side, x);
  const off = Math.abs(y - goalY(m));
  const shot = d >= m.laws.headZone ? 0.16 * Math.exp(-(((d - m.laws.headZone - 3) / 8) ** 2)) * Math.exp(-((off / 16) ** 2)) : 0;
  const cross = 0.12 * sigmoid((40 - d) / 4) * (0.55 + 0.45 * Math.min(1, off / 22));
  return 0.01 + 0.03 * (1 - d / m.L) + Math.max(shot, cross);
}

function pressureOn(m: Match, p: PlayerState): { pressure: number; nearest: PlayerState | null; d: number } {
  let best: PlayerState | null = null, bd = Infinity;
  for (const o of m.onPitch((1 - p.side) as Side)) { const d = dist(o.x, o.y, p.x, p.y); if (d < bd) { bd = d; best = o; } }
  return { pressure: clamp((4 - bd) / 3.2, 0, 1), nearest: best, d: bd };
}

/** Linha de fora de jogo (no referencial de quem ataca). */
function offsideLineU(m: Match, side: Side): number {
  let last = 0;
  for (const d of m.onPitch((1 - side) as Side)) last = Math.max(last, m.u(side, d.x));
  return Math.max(last, m.u(side, m.ball.x));
}

// ───────────── forma da equipa ─────────────

export function shapeTarget(m: Match, p: PlayerState, possSide: Side, bx: number, by: number): { x: number; y: number } {
  const side = p.side;
  const s = slot(m, p);
  const ballU = m.u(side, bx);
  const att = attitude(m, side);
  let u: number, v: number;
  if (possSide === side) {
    switch (p.pos) {
      case 'G': u = clamp(ballU * 0.45 + 8 + att * 4, 10, 45); v = s.v; break;
      case 'L': u = clamp(ballU - 10 + att * 5, 18, 84); v = s.v < 34 ? 6 : 62; break;
      case 'M':
        // Um dos médios chega à área nos cruzamentos.
        if (ballU > 66 && Math.abs(by - 34) > 12 && s.v >= 34) { u = 88; v = 34 + (by < 34 ? 3 : -3); break; }
        u = clamp(ballU - 4 + (s.v < 34 ? -3 : 3) + att * 3, 22, 82); v = lerp(s.v, by, 0.3); break;
      case 'P': u = clamp(ballU - 3, 38, m.L - m.laws.headZone - 4); v = lerp(s.v, 34, 0.5); break;
      case 'E': {
        const farSide = Math.abs(by - 34) > 12 && (s.v < 34) !== (by < 34);
        if (ballU > 62 && farSide) { u = 93; v = 34 + (s.v < 34 ? -4 : 4); break; }
        u = s.v === 34 ? clamp(ballU + 8, 45, 88) : clamp(ballU + 14 + att * 4, 45, 94); v = s.v === 34 ? 34 : s.v < 34 ? 5 : 63; break;
      }
      case 'C': default: u = ballU > 48 ? 95 - Math.abs(s.v - 34) * 0.4 : clamp(ballU + 22, 55, 95); v = s.v; break;
    }
    if (p.pos !== 'G' && p.pos !== 'L') {
      const line = offsideLineU(m, side);
      const care = 0.35 + 0.9 * (1.1 - n(p.def.attrs.posicionamento)) * (((p.def.number * 7.31) % 1) - 0.5);
      u = Math.min(u, line - care);
    }
  } else {
    switch (p.pos) {
      case 'G': u = ballU < 45 ? clamp(s.u * 0.4 + 2, 1.5, 9) : clamp(ballU - 24 + att * 6, 6, 40); v = ballU < 45 ? lerp(s.v, by, 0.15) : s.v; break;
      case 'L': u = clamp(ballU - 14 + att * 4, 5, 55); v = lerp(s.v < 34 ? 8 : 60, by, 0.25); break;
      case 'M': u = clamp(ballU - 8 + att * 4, 8, 65); v = lerp(s.v, by, 0.45); break;
      case 'P': u = clamp(ballU - 2 + att * 4, 15, 68); v = lerp(34, by, 0.4); break;
      case 'E': u = clamp(ballU + 6 + att * 6, 28, 72); v = lerp(s.v < 34 ? 10 : 58, by, 0.2); break;
      case 'C': default: u = clamp(ballU + 16 + att * 6, 38, 78); v = 34; break;
    }
  }
  return xy(m, side, u, v);
}

const guards = new WeakMap<Match, [PlayerState[], PlayerState[]]>();
/** Guardiões de linha: defesas altos que, com a bola perto, se alinham na linha de golo para cortar as cabeçadas. */
export function lineGuards(m: Match, side: Side): PlayerState[] { return guards.get(m)?.[side] ?? []; }
export function goalGuard(m: Match, side: Side): PlayerState | null { return lineGuards(m, side)[0] ?? null; }
export const isLineGuard = (m: Match, p: PlayerState) => lineGuards(m, p.side).includes(p);
/** Quantos guardiões de linha: estratégia do estilo (Muralha 3, Cofre 2, os outros 1), mais 1 a defender o resultado. */
export function lineGuardCount(m: Match, side: Side): number {
  return Math.min(3, (STYLES[m.styles[side]]?.lineGuards ?? 1) + (modeOf(m, side) === 'defend' ? 1 : 0));
}
function designateGuards(m: Match) {
  const g: [PlayerState[], PlayerState[]] = [[], []];
  for (const side of [0, 1] as Side[]) {
    if (m.u(side, m.ball.x) > 48) continue;
    // Os mais altos (altura de contacto) e mais perto da baliza: primeiro os guardiões, depois laterais e médios.
    const cands = m.onPitch(side).filter((p) => p !== m.owner && (p.pos === 'G' || p.pos === 'L' || p.pos === 'M'));
    const score = (p: PlayerState) => p.contact * 3 + (p.pos === 'G' ? 2 : 0) + n(p.def.attrs.posicionamento) - m.u(side, p.x) / 25;
    g[side] = cands.sort((a, b) => score(b) - score(a)).slice(0, lineGuardCount(m, side));
  }
  guards.set(m, g);
}

/** Defesa da zona de cabeça: guardiões marcam os atacantes mais perigosos e um guarda a linha de golo. */
function boxDefence(m: Match, side: Side, targets: Map<PlayerState, { x: number; y: number }>) {
  const ballU = m.u(side, m.ball.x);
  if (ballU > 50) return;
  const busy = (p: PlayerState) => setOf(pressing, m).has(p) || setOf(chasing, m).has(p) || targets.has(p);
  const gx = m.ownGoalX(side);
  const gl = lineGuards(m, side);
  const spread = gl.length === 3 ? [-2.5, 0, 2.5] : gl.length === 2 ? [-1.8, 1.8] : [0];
  const shift = clamp((m.ball.y - goalY(m)) * 0.04, -0.6, 0.6);
  [...gl].sort((a, b) => a.y - b.y).forEach((g, i) => targets.set(g, xy(m, side, 0.9, goalY(m) + spread[i] + shift)));
  const guard = gl[0] ?? null;
  // Atacantes na zona de cabeça, do mais perigoso para o menos perigoso.
  const opp = m.onPitch((1 - side) as Side)
    .filter((o) => m.u(side, o.x) < m.laws.headZone + 3 && o !== m.owner)
    .sort((a, b) => (b.contact - a.contact) - (m.u(side, a.x) - m.u(side, b.x)) * 0.05);
  // Marcam primeiro os guardiões; com a bola perto, os laterais e médios também recuam para marcar.
  const order: Record<string, number> = { G: 0, L: 1, M: 2, P: 3, E: 4, C: 5 };
  const pool = m.onPitch(side).filter((p) => !gl.includes(p) && !busy(p) && (p.pos === 'G' || (ballU < 40 && (p.pos === 'L' || p.pos === 'M'))))
    .sort((a, b) => order[a.pos] - order[b.pos]);
  for (const o of opp) {
    let best: PlayerState | null = null, bd = Infinity;
    for (const d of pool) {
      if (targets.has(d)) continue;
      const dd = dist(d.x, d.y, o.x, o.y) + order[d.pos] * 6;
      if (dd < bd) { bd = dd; best = d; }
    }
    if (!best) break;
    const dx = gx - o.x, dy = goalY(m) - o.y, d = hyp(dx, dy) || 1;
    targets.set(best, { x: o.x + (dx / d) * 1.0, y: o.y + (dy / d) * 1.0 });
  }
}

// ───────────── jogo corrido ─────────────

function interceptFor(m: Match, p: PlayerState): { k: number; x: number; y: number; z: number } | null {
  const pred = m.pred;
  for (let k = 0; k < pred.length; k++) {
    const b = pred[k];
    const tk = (k + 1) * 0.1;
    if (b.z > p.contact) continue;
    const d = Math.max(0, dist(p.x, p.y, b.x, b.y) - 0.6);
    if (0.15 + d / (p.vmax * 0.95) <= tk) return { k, x: b.x, y: b.y, z: b.z };
  }
  const last = pred[pred.length - 1];
  return last ? { k: 99, x: last.x, y: last.y, z: last.z } : null;
}

export function liveTick(m: Match) {
  const press = setOf(pressing, m); press.clear();
  const chase = setOf(chasing, m); chase.clear();
  designateGuards(m);
  const last = m.lastTouch();
  const possSide: Side = m.owner ? m.owner.side : last ? last.side : 0;
  const targets = new Map<PlayerState, { x: number; y: number }>();
  const wants = new Map<PlayerState, number>();

  if (m.owner) {
    const own = m.owner;
    const def = (1 - own.side) as Side;
    const cands = m.onPitch(def).filter((q) => !isLineGuard(m, q) && (q.lockUntil <= m.t || dist(q.x, q.y, own.x, own.y) > 2));
    cands.sort((a, b) => dist(a.x, a.y, own.x, own.y) / a.vmax - dist(b.x, b.y, own.x, own.y) / b.vmax);
    const nPress = attitude(m, def) > 0.4 || m.u(def, own.x) < 40 ? 2 : 1;
    for (const q of cands.slice(0, nPress)) {
      press.add(q);
      const gx = m.ownGoalX(def);
      const dx = gx - own.x, dy = goalY(m) - own.y, d = hyp(dx, dy) || 1;
      targets.set(q, { x: own.x + own.vx * 0.35 + (dx / d) * 0.7, y: own.y + own.vy * 0.35 + (dy / d) * 0.7 });
      wants.set(q, 1);
    }
  } else if (m.pred.length) {
    for (const side of [0, 1] as Side[]) {
      const ps = m.onPitch(side).filter((p) => !(m.takerLock === p) && !isLineGuard(m, p));
      const scored = ps.map((p) => ({ p, ic: interceptFor(m, p) })).filter((s) => s.ic) as { p: PlayerState; ic: NonNullable<ReturnType<typeof interceptFor>> }[];
      scored.sort((a, b) => a.ic.k - b.ic.k || dist(a.p.x, a.p.y, a.ic.x, a.ic.y) - dist(b.p.x, b.p.y, b.ic.x, b.ic.y));
      const high = m.ball.z > 1.4 || (m.pred[5]?.z ?? 0) > 1.4;
      const landU = m.u(side, m.pred[Math.min(10, m.pred.length - 1)].x);
      const nChase = high && landU < m.laws.headZone + 3 ? 3 : high && landU > m.L - m.laws.headZone - 3 ? 2 : 1;
      for (const s of scored.slice(0, nChase)) {
        chase.add(s.p);
        targets.set(s.p, { x: s.ic.x, y: s.ic.y });
        wants.set(s.p, 1);
      }
    }
  }

  if (m.owner) supportRuns(m, m.owner, targets, wants);
  for (const side of [0, 1] as Side[]) boxDefence(m, side, targets);
  // Marcação de perto ao pontapeador adversário quando ele está ao alcance da baliza.
  for (const side of [0, 1] as Side[]) {
    if (possSide === side) continue;
    for (const k of m.onPitch((1 - side) as Side).filter((o) => o.pos === 'P' && o !== m.owner)) {
      const dk = m.distToGoal(k.side, k.x);
      if (dk < m.laws.headZone - 2 || dk > m.laws.headZone + 17) continue;
      const mk = m.onPitch(side).filter((q) => (q.pos === 'M' || q.pos === 'P') && !targets.has(q) && !press.has(q))
        .sort((a, b) => dist(a.x, a.y, k.x, k.y) - dist(b.x, b.y, k.x, k.y))[0];
      if (!mk) continue;
      const gx = m.ownGoalX(side);
      const dx = gx - k.x, dy = goalY(m) - k.y, d = hyp(dx, dy) || 1;
      targets.set(mk, { x: k.x + (dx / d) * 1.6, y: k.y + (dy / d) * 1.6 });
    }
  }
  // Laterais marcam os extremos quando defendem.
  for (const side of [0, 1] as Side[]) {
    if (possSide === side) continue;
    for (const l of m.onPitch(side).filter((p) => p.pos === 'L' && !targets.has(p))) {
      const shape = shapeTarget(m, l, possSide, m.ball.x, m.ball.y);
      const e = m.onPitch((1 - side) as Side).filter((o) => o.pos === 'E' && dist(o.x, o.y, shape.x, shape.y) < 16)
        .sort((a, b) => dist(a.x, a.y, l.x, l.y) - dist(b.x, b.y, l.x, l.y))[0];
      if (e) {
        const gx = m.ownGoalX(side);
        const dx = gx - e.x, dy = goalY(m) - e.y, d = hyp(dx, dy) || 1;
        targets.set(l, { x: e.x + (dx / d) * 1.8, y: e.y + (dy / d) * 1.8 });
      }
    }
  }

  for (const p of m.players) {
    if (p.status === 'sinbin') { const s = m.sinbinSpot(p.side); p.tx = s.x; p.ty = s.y; p.want = 0.45; continue; }
    if (p.status === 'leaving') { p.want = 0.4; continue; }
    if (p.status !== 'pitch') continue;
    if (p === m.owner) { ownerAct(m, p); continue; }
    const t = targets.get(p) ?? shapeTarget(m, p, possSide, m.ball.x, m.ball.y);
    p.tx = t.x; p.ty = t.y;
    const far = dist(p.x, p.y, t.x, t.y);
    p.want = wants.get(p) ?? clamp(0.35 + far / 18, 0.35, 0.95);
  }
}

/**
 * Apoios: os colegas mais perto de quem tem a bola procuram espaço com linha de passe limpa (8 a 20 m), sem ficarem
 * em fora de jogo nem em cima uns dos outros. Sob pressão, um deles aproxima-se para dar uma saída curta.
 */
function supportRuns(m: Match, own: PlayerState, targets: Map<PlayerState, { x: number; y: number }>, wants: Map<PlayerState, number>) {
  const side = own.side;
  const opps = m.onPitch((1 - side) as Side);
  const line = offsideLineU(m, side);
  const pr = pressureOn(m, own);
  const mates = m.onPitch(side).filter((q) => q !== own && !isLineGuard(m, q) && q.pos !== 'G' && !targets.has(q))
    .sort((x, y) => dist(x.x, x.y, own.x, own.y) - dist(y.x, y.y, own.x, own.y)).slice(0, pr.pressure > 0.2 ? 3 : 2);
  const taken: { x: number; y: number }[] = [];
  const ownU = m.u(side, own.x);
  for (const q of mates) {
    let best: { x: number; y: number } | null = null, bestS = -Infinity;
    const reach = q.vmax * 2.2;
    for (let k = 0; k < 12; k++) {
      const ang = (k / 12) * Math.PI * 2;
      for (const r of pr.pressure > 0.2 ? [8, 12, 16] : [10, 15, 20]) {
        const sx = own.x + Math.cos(ang) * r, sy = own.y + Math.sin(ang) * r;
        if (sx < 1 || sx > m.L - 1 || sy < 1.5 || sy > m.W - 1.5) continue;
        const su = m.u(side, sx);
        if (su > line - 0.5 || su < ownU - 14) continue;
        const run = dist(q.x, q.y, sx, sy);
        if (run > reach + 8) continue;
        let lane = 6, mark = 6;
        for (const o of opps) {
          lane = Math.min(lane, pointSeg(o.x, o.y, own.x, own.y, sx, sy).d);
          mark = Math.min(mark, dist(o.x, o.y, sx, sy));
        }
        let crowd = 0;
        for (const t of taken) if (dist(t.x, t.y, sx, sy) < 7) crowd++;
        const s = 0.5 * lane / 6 + 0.3 * mark / 6 + 2.5 * threat(m, side, sx, sy) + 0.05 * (su - ownU) / 10 - 0.02 * run - 0.6 * crowd;
        if (s > bestS) { bestS = s; best = { x: sx, y: sy }; }
      }
    }
    if (!best) continue;
    taken.push(best);
    targets.set(q, best);
    wants.set(q, clamp(0.5 + dist(q.x, q.y, best.x, best.y) / 15, 0.5, 0.95));
  }
}

export const DEBUG: Record<string, number> = {};
// ───────────── decisões com bola ─────────────

function shotSigma(m: Match, p: PlayerState, pressure: number, powerFrac: number, setPiece: boolean) {
  const a = p.def.attrs;
  const base = TUNING.shotYawBase + TUNING.shotYawSkill * (1 - n(a.precisao_de_pontape));
  const open = setPiece ? 1 : TUNING.shotOpenPlay + TUNING.shotPressure * pressure;
  const power = 1 + 1.5 * Math.max(0, powerFrac - 0.85);
  const nerves = 1 + 0.35 * (1 - n(a.compostura)) * (m.setup.importance + (m.period >= 2 && m.clock > m.periodLength() - 120 ? 0.3 : 0));
  return base * open * power * nerves;
}

function kickPower(p: PlayerState) { return p.kickMax * (0.92 + 0.08 * p.stamina); }

function windAlong(m: Match, fx: number, fy: number, tx: number, ty: number) {
  const d = dist(fx, fy, tx, ty) || 1;
  return (m.env.windX * (tx - fx) + m.env.windY * (ty - fy)) / d;
}

interface Option { kind: 'shot' | 'cross' | 'pass' | 'lob' | 'dribble' | 'hold'; ev: number; target?: PlayerState; tx?: number; ty?: number; }

function shotOption(m: Match, p: PlayerState, pressure: number, setPiece: boolean): Option | null {
  if (!m.inShootingZone(p.side, m.ball.x)) return null;
  const gx = m.oppGoalX(p.side);
  const D = dist(m.ball.x, m.ball.y, gx, goalY(m));
  const req = requiredShotSpeed(D) - 0.55 * windAlong(m, m.ball.x, m.ball.y, gx, goalY(m));
  const kmax = kickPower(p);
  if (kmax < req * 0.98) return null;
  const sigma = shotSigma(m, p, pressure, req / kmax, setPiece);
  const tol = Math.atan((m.laws.goalW / 2 - R) / D) - 0.004;
  const P = pWithin(tol, sigma) * phi((kmax - req) / (0.05 * req)) * (1 - 0.3 * pressure * (setPiece ? 0 : 1));
  const via = m.style(p.side).via.remate;
  const pk = p.pos === 'P' ? 1.15 : 1;
  return { kind: 'shot', ev: (TUNING.shotValue * P - (1 - P) * 0.01) * via * pk };
}

function aerialStrength(p: PlayerState, z = 2.3) {
  const a = p.def.attrs;
  return (p.contact - z) * 4 + n(a.cabeceamento) * 1.5 + n(a.forca) * 0.6 + n(a.equilibrio) * 0.3 + n(a.posicionamento) * 0.5 + (p.pos === 'G' ? 0.6 : 0);
}

function crossOption(m: Match, p: PlayerState, pressure: number): Option | null {
  const side = p.side;
  const d = m.distToGoal(side, m.ball.x);
  if (d > 55) return null;
  const gx = m.oppGoalX(side);
  const mates = m.onPitch(side).filter((q) => q !== p && m.distToGoal(side, q.x) < 18 && Math.abs(q.y - goalY(m)) < 14);
  if (!mates.length) return null;
  const opps = m.onPitch((1 - side) as Side);
  const guardsOnLine = opps.filter((o) => m.u(o.side, o.x) < 2.5 && Math.abs(o.y - goalY(m)) < 4.5).length;
  const opts: Option[] = [];
  for (const q of mates) {
    const near = opps.filter((o) => dist(o.x, o.y, q.x, q.y) < 4);
    const sd = near.length ? Math.max(...near.map((o) => aerialStrength(o))) : -3;
    const win = near.length ? sigmoid(aerialStrength(q) - sd + 0.2) : 0.85;
    const dg = dist(q.x, q.y, gx, goalY(m));
    const head = (0.14 + 0.22 * n(q.def.attrs.cabeceamento)) * (dg < 12 ? 1 : 0.55) * 0.82 ** guardsOnLine;
    const Dc = dist(m.ball.x, m.ball.y, q.x, q.y);
    const del = clamp(0.4 + 0.45 * n(p.def.attrs.cruzamento) - 0.3 * pressure - 0.004 * Math.max(0, Dc - 25), 0.1, 0.9);
    opts.push({ kind: 'cross', ev: (TUNING.crossValue * del * win * head + 0.004) * m.style(side).via.cabeca, target: q });
  }
  // O cruzamento procura quem está mais solto, não sempre o mesmo cabeceador: escolha ponderada.
  const best = opts.reduce((a, b) => (b.ev > a.ev ? b : a));
  const pick = opts[m.rng.weighted(opts.map((o) => Math.exp((o.ev - best.ev) / 0.035)))];
  return { ...pick, ev: best.ev };
}

/** Custo de perder a bola num ponto: o perigo que o adversário passa a ter dali, mais um pouco pela posse perdida. */
function lossCost(m: Match, side: Side, x: number, y: number) { return 0.004 + threat(m, (1 - side) as Side, x, y); }

function passOptions(m: Match, p: PlayerState, pressure: number): Option[] {
  const side = p.side;
  const out: Option[] = [];
  const opps = m.onPitch((1 - side) as Side);
  const line = offsideLineU(m, side);
  const aware = 0.5 + 0.5 * n(p.def.attrs.visao);
  const cons = m.style(side).construction;
  for (const q of m.onPitch(side)) {
    if (q === p) continue;
    const D0 = dist(p.x, p.y, q.x, q.y);
    if (D0 > 50 || D0 < 3) continue;
    const lx = q.x + q.vx * 0.6, ly = clamp(q.y + q.vy * 0.6, 1, m.W - 1);
    const D = dist(m.ball.x, m.ball.y, lx, ly);
    // Sem guarda-redes, um passe que falhe na direção da própria baliza pode acabar em autogolo.
    if (m.u(side, lx) < 14 && Math.abs(ly - goalY(m)) < 12) continue;
    const dirU = m.u(side, lx) - m.u(side, m.ball.x);
    if (dirU < 0 && m.u(side, lx) < 30) {
      const tGoal = m.u(side, m.ball.x) / Math.max(0.1, -dirU);
      const yAtGoal = m.ball.y + (ly - m.ball.y) * tGoal;
      if (Math.abs(yAtGoal - goalY(m)) < 8) continue;
    }
    if (m.u(side, q.x) > m.L / 2 && m.u(side, lx) > line + 0.2 && aware > 0.6) continue;
    // Mesmo modelo que a física: velocidade do passe (doPass) e tempo de reação de quem corta (interceptFor).
    const tb = D / (passSpeed(D) * 0.88);
    let keep = 1, landingOpp = 0;
    const tq = 0.15 + Math.max(0, dist(q.x, q.y, lx, ly) - 0.6) / (q.vmax * 0.95);
    for (const o of opps) {
      const ps = pointSeg(o.x, o.y, m.ball.x, m.ball.y, lx, ly);
      if (ps.d < 9) {
        const to = 0.15 + Math.max(0, ps.d - 0.85) / (o.vmax * 0.95);
        keep *= 1 - 0.9 * sigmoid((tb * ps.t - to) * 5);
      }
      const dl = dist(o.x, o.y, lx, ly);
      if (dl < 3 || 0.15 + Math.max(0, dl - 0.6) / (o.vmax * 0.95) < tq - 0.2) landingOpp++;
    }
    const acc = 0.97 - D * 0.004 * (1.3 - n(p.def.attrs.passe)) - 0.15 * pressure;
    const ground = clamp(acc * keep * (landingOpp ? 0.85 : 1), 0.02, 0.98);
    const lofted = clamp((0.62 - D * 0.006 * (1.3 - n(p.def.attrs.passe)) - 0.1 * pressure) * (1 - 0.3 * Math.min(2, landingOpp)), 0.02, 0.8);
    const useLob = D > 25 && lofted > ground + 0.05;
    const P = useLob ? lofted : ground;
    const V = threat(m, side, lx, ly);
    // Perder a bola custa o perigo que o adversário ganha onde a recupera (a meio do caminho).
    const loss = lossCost(m, side, (m.ball.x + lx) / 2, (m.ball.y + ly) / 2);
    const progress = (m.u(side, lx) - m.u(side, p.x)) / 100;
    const ev = P * V - (1 - P) * loss + (cons < 0 ? 0.012 * P * -cons : 0) + (cons > 0 ? 0.03 * progress * cons : 0);
    out.push({ kind: useLob ? 'lob' : 'pass', ev, target: q, tx: lx, ty: ly, prob: P } as any);
  }
  return out;
}

/** Conduzir: várias direções (baliza, em frente, para o meio, para longe do adversário); escolhe a melhor. */
function dribbleOption(m: Match, p: PlayerState, pr: ReturnType<typeof pressureOn>): Option {
  const side = p.side;
  const gx = m.oppGoalX(side);
  const fwd = m.attacksPlusX[side] ? 1 : -1;
  const dirs: [number, number][] = [];
  { const dx = gx - p.x, dy = goalY(m) - p.y, d = hyp(dx, dy) || 1; dirs.push([dx / d, dy / d]); }
  dirs.push([fwd, 0]);
  { const dy = goalY(m) - p.y; const d = hyp(1, dy / 12) || 1; dirs.push([fwd / d, (dy / 12) / d]); }
  if (pr.nearest && pr.d < 6) { const ax = p.x - pr.nearest.x, ay = p.y - pr.nearest.y, ad = hyp(ax, ay) || 1; dirs.push([ax / ad * 0.6 + fwd * 0.4, ay / ad * 0.6]); }
  const a = p.def.attrs;
  const skill = n(a.drible) * 0.7 + n(a.controlo) * 0.3 + 0.3;
  const opps = m.onPitch((1 - side) as Side);
  let best: Option | null = null;
  for (const [ux, uy] of dirs) {
    const tx = clamp(p.x + ux * 7, 1, m.L - 1), ty = clamp(p.y + uy * 7, 1.5, m.W - 1.5);
    let keep = 1 - pr.pressure * 0.55 * ((pr.nearest ? n(pr.nearest.def.attrs.desarme) : 0.5) + 0.3) / skill;
    for (const o of opps) {
      if (o === pr.nearest) continue;
      const ps = pointSeg(o.x, o.y, p.x, p.y, tx, ty);
      if (ps.d < 3) keep *= 1 - 0.35 * (1 - ps.d / 3) * (n(o.def.attrs.desarme) + 0.3) / skill;
    }
    keep = clamp(keep, 0.05, 1);
    const ev = keep * threat(m, side, tx, ty) - (1 - keep) * lossCost(m, side, p.x, p.y);
    if (!best || ev > best.ev) best = { kind: 'dribble', ev, tx, ty };
  }
  return best!;
}

export function ownerAct(m: Match, p: PlayerState) {
  if (m.t < p.nextDecision) {
    if (p.dribbleTo) { p.tx = p.dribbleTo.x; p.ty = p.dribbleTo.y; p.want = 0.9; }
    else { p.tx = p.x; p.ty = p.y; p.want = 0.2; }
    return;
  }
  decideAndAct(m, p, null);
}

/** Escolhe e executa uma ação. setPiece != null: bola parada (sem conduzir). */
export function decideAndAct(m: Match, p: PlayerState, setPiece: RestartType | null) {
  const pr = setPiece ? { pressure: 0, nearest: null, d: 99 } : pressureOn(m, p);
  const opts: Option[] = [];
  const shot = setPiece === 'corner' || setPiece === 'goal_kick' ? null : shotOption(m, p, pr.pressure, !!setPiece);
  if (shot) opts.push(shot);
  const cross = setPiece === 'goal_kick' ? null : crossOption(m, p, pr.pressure);
  if (cross) opts.push(cross);
  if (setPiece !== 'corner') opts.push(...passOptions(m, p, pr.pressure));
  if (!setPiece) {
    opts.push(dribbleOption(m, p, pr));
    // Segurar a bola: sob pressão arrisca perdê-la; sem pressão, cada segundo parado deixa a defesa organizar-se.
    const held = p.holdSince != null ? m.t - p.holdSince : 0;
    opts.push({ kind: 'hold', ev: threat(m, p.side, p.x, p.y) * (0.94 - 0.45 * pr.pressure) - 0.45 * pr.pressure * lossCost(m, p.side, p.x, p.y) - 0.002 * held });
  }
  if (!opts.length) {
    // Sem opções: alívio para a frente.
    const tx = m.xOf(p.side, m.u(p.side, p.x) + 40), ty = clamp(p.y + m.rng.normal(0, 10), 5, m.W - 5);
    return doLob(m, p, tx, ty, setPiece, 'clear');
  }
  const T = TUNING.softmaxT * (1.4 - n(p.def.attrs.visao));
  const best = Math.max(...opts.map((o) => o.ev));
  const i = m.rng.weighted(opts.map((o) => Math.exp((o.ev - best) / T)));
  const o = opts[i];
  if (!setPiece) { const k = `${o.kind}|${pr.pressure > 0.3 ? 'p' : 'l'}|${m.distToGoal(p.side, p.x) < m.laws.headZone ? 'zc' : m.u(p.side, p.x) > m.L / 2 ? 'zr' : 'def'}`; DEBUG[k] = (DEBUG[k] ?? 0) + 1; }
  if (!setPiece && m.learn) m.learn.dec.push([m.t, p.side, m.u(p.side, m.ball.x), m.ball.y]);
  switch (o.kind) {
    case 'shot': return doShot(m, p, pr.pressure, setPiece);
    case 'cross': return doCross(m, p, o.target!, pr.pressure, setPiece);
    case 'pass': (m as any).lastPassP = (o as any).prob; (m as any).lastPassFrom = { x: p.x, y: p.y, tx: o.tx, ty: o.ty, recv: o.target }; (m as any).lastPassD = dist(p.x, p.y, o.tx!, o.ty!); return doPass(m, p, o.tx!, o.ty!, pr.pressure, setPiece);
    case 'lob': (m as any).lastPassP = null; return doLob(m, p, o.tx!, o.ty!, setPiece, 'pass');
    case 'dribble': p.dribbleTo = { x: o.tx!, y: o.ty! }; p.tx = o.tx!; p.ty = o.ty!; p.want = 0.9; break;
    case 'hold': p.dribbleTo = null; p.tx = p.x; p.ty = p.y; p.want = 0.3; p.holdSince ??= m.t; break;
  }
  if (o.kind !== 'hold') p.holdSince = null;
  p.nextDecision = m.t + TUNING.decisionEvery * (0.8 + 0.5 * m.rng.next());
}

function perceivedEnv(m: Match, p: PlayerState): BallEnv {
  const k = 0.45 + 0.5 * n(p.def.attrs.precisao_de_pontape);
  return { windX: m.env.windX * k, windY: m.env.windY * k, rain: m.env.rain };
}

export function doShot(m: Match, p: PlayerState, pressure: number, setPiece: RestartType | null) {
  const gx = m.oppGoalX(p.side);
  const D = dist(m.ball.x, m.ball.y, gx, goalY(m));
  const kmax = kickPower(p);
  const aimY = goalY(m) + m.rng.normal(0, 0.4);
  const aimZ = 3.4 + 0.025 * D;
  let sol = solveKick(m.ball.x, m.ball.y, R, gx, aimY, aimZ, perceivedEnv(m, p), kmax, [0.22, 0.3, 0.38, 0.46, 0.55]);
  if (!sol) sol = { speed: kmax, elev: 0.5, az: 0, t: 2 };
  const sigma = shotSigma(m, p, pressure, sol.speed / kmax, !!setPiece);
  const v = kickVelocity(m.ball.x, m.ball.y, gx, aimY, sol, m.rng.normal(0, sigma), m.rng.normal(0, 0.02 + 0.02 * pressure), m.rng.normal(0, 0.02 + 0.025 * pressure));
  m.release(p, v, 'pe', 'shot', setPiece);
  m.event('remate', { side: p.side, pid: p.def.id, data: { distance: Math.round(D), setPiece } });
}

export function doCross(m: Match, p: PlayerState, q: PlayerState, pressure: number, setPiece: RestartType | null) {
  const gx = m.oppGoalX(p.side);
  const dx = gx - q.x, dy = goalY(m) - q.y, dd = hyp(dx, dy) || 1;
  let tx = q.x + q.vx * 0.8 + (dx / dd) * 1.2, ty = q.y + q.vy * 0.8 + (dy / dd) * 1.2;
  const Dc = dist(m.ball.x, m.ball.y, tx, ty);
  const err = TUNING.crossErr * (1.5 - n(p.def.attrs.cruzamento)) * (1 + 0.8 * pressure) * Math.max(0.6, Dc / 25);
  tx += m.rng.normal(0, err); ty += m.rng.normal(0, err);
  const tz = clamp(q.contact - 0.3 + m.rng.normal(0, 0.25), 1.7, 2.8);
  let sol = solveKick(m.ball.x, m.ball.y, R, tx, ty, tz, perceivedEnv(m, p), kickPower(p), [0.22, 0.32, 0.42, 0.55]);
  if (!sol) sol = { speed: kickPower(p) * 0.8, elev: 0.4, az: 0, t: 2 };
  const v = kickVelocity(m.ball.x, m.ball.y, tx, ty, sol, m.rng.normal(0, 0.01), m.rng.normal(0, 0.02), m.rng.normal(0, 0.02));
  m.release(p, v, 'pe', 'cross', setPiece);
  m.event('cruzamento', { side: p.side, pid: p.def.id, pid2: q.def.id, data: { setPiece } });
}

/** Velocidade de um passe rasteiro: firme, para não dar tempo ao corte, e mais forte quanto mais longe. */
const passSpeed = (D: number) => clamp(Math.sqrt(150 + 4 * D), 12, 26);

export function doPass(m: Match, p: PlayerState, tx: number, ty: number, pressure: number, setPiece: RestartType | null) {
  const D = dist(m.ball.x, m.ball.y, tx, ty);
  const speed = passSpeed(D);
  const sigma = TUNING.passYawBase + TUNING.passYawSkill * (1 - n(p.def.attrs.passe)) * (1 + pressure);
  const ang = Math.atan2(ty - m.ball.y, tx - m.ball.x) + m.rng.normal(0, sigma);
  m.release(p, { vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, vz: 0 }, 'pe', 'pass', setPiece);
}

export function doLob(m: Match, p: PlayerState, tx: number, ty: number, setPiece: RestartType | null, kind: 'pass' | 'clear') {
  const err = kind === 'clear' ? 4 : 1.2 * (1.5 - n(p.def.attrs.passe)) * Math.max(0.6, dist(m.ball.x, m.ball.y, tx, ty) / 30);
  tx += m.rng.normal(0, err); ty = clamp(ty + m.rng.normal(0, err), 0.5, m.W - 0.5);
  let sol = solveKick(m.ball.x, m.ball.y, R, tx, ty, 0.7, perceivedEnv(m, p), kickPower(p), [0.35, 0.5, 0.65, 0.8]);
  if (!sol) sol = { speed: kickPower(p) * 0.85, elev: 0.6, az: 0, t: 2 };
  const v = kickVelocity(m.ball.x, m.ball.y, tx, ty, sol, m.rng.normal(0, 0.02), m.rng.normal(0, 0.03), m.rng.normal(0, 0.03));
  m.release(p, v, 'pe', kind === 'clear' ? 'clear' : 'pass', setPiece);
}

// ───────────── toques na bola ─────────────

function act(m: Match, p: PlayerState, part: BodyPart, contested: boolean) {
  const side = p.side;
  const b = m.ball;
  const toOwn = (m.oppGoalX(side) === m.L ? -b.vx : b.vx) > 4;
  const inDanger = m.u(side, b.x) < m.laws.headZone + 1;
  if (part === 'cabeca') {
    // Um adversário encostado também perturba a cabeçada.
    contested = contested || m.onPitch((1 - side) as Side).some((o) => dist(o.x, o.y, b.x, b.y) < 2.2);
    const gx = m.oppGoalX(side);
    const dg = dist(b.x, b.y, gx, goalY(m));
    const a = p.def.attrs;
    const incoming = hyp3(b.vx, b.vy, b.vz);
    if (m.distToGoal(side, b.x) < 17 && Math.abs(b.y - goalY(m)) < 12 && dg < 18) {
      // Aponta para o lado mais longe do guardião que guarda a linha (se houver).
      const guard = m.onPitch((1 - side) as Side).find((o) => m.u(o.side, o.x) < 2.5 && Math.abs(o.y - goalY(m)) < 4);
      const away = guard ? (guard.y > goalY(m) ? -1 : 1) : m.rng.chance(0.5) ? 1 : -1;
      const ty = goalY(m) + away * m.rng.range(1.8, 3.0);
      const tz = m.rng.range(0.3, 1.5);
      const speed = 6 + 9 * n(a.cabeceamento) + 0.22 * incoming;
      const yaw = Math.atan2(ty - b.y, gx - b.x) + m.rng.normal(0, TUNING.headerYawBase + TUNING.headerYawSkill * (1 - n(a.cabeceamento)) + (contested ? 0.13 : 0));
      const elev = Math.atan2(tz - b.z, dg) + 2.2 / Math.max(6, speed) * (dg / Math.max(6, speed)) + m.rng.normal(0, 0.08 + 0.08 * (1 - n(a.cabeceamento)) + (contested ? 0.08 : 0));
      m.release(p, { vx: Math.cos(yaw) * Math.cos(elev) * speed, vy: Math.sin(yaw) * Math.cos(elev) * speed, vz: Math.sin(elev) * speed }, 'cabeca', 'header');
      let onTarget = false;
      { const t: Ball = { ...m.ball }; for (let i = 0; i < 150; i++) { const px = t.x; stepBall(t, m.env, 0.01); if ((px - gx) * (t.x - gx) <= 0) { onTarget = Math.abs(t.y - goalY(m)) < m.laws.goalW / 2 - R && t.z + R < m.laws.barH; break; } } }
      const guardNow = m.onPitch((1 - side) as Side).some((o) => m.u(o.side, o.x) < 3 && Math.abs(o.y - goalY(m)) < 4.5);
      m.event('cabecada', { side, pid: p.def.id, data: { distance: Math.round(dg), onTarget, guard: guardNow, contested } });
      return;
    }
    if (inDanger || toOwn) {
      const up = m.oppGoalX(side) === m.L ? 0 : Math.PI;
      // Alívio para a frente e para o centro, longe da linha lateral.
      const toCentre = (goalY(m) - b.y) / m.W;
      const ang = up + (up === 0 ? 1 : -1) * toCentre * 0.8 + m.rng.range(-0.55, 0.55);
      const sp = 10 + 8 * n(a.cabeceamento);
      m.release(p, { vx: Math.cos(ang) * sp * 0.85, vy: Math.sin(ang) * sp * 0.85, vz: sp * 0.5 }, 'cabeca', 'clear');
      return;
    }
    // Cabeçada de passe para o colega mais bem colocado.
    const mates = m.onPitch(side).filter((q) => q !== p && dist(q.x, q.y, b.x, b.y) < 18);
    const q = mates.sort((x, y) => threat(m, side, y.x, y.y) - threat(m, side, x.x, x.y))[0];
    const tx = q ? q.x : m.xOf(side, m.u(side, b.x) + 10), ty = q ? q.y : b.y;
    const ang = Math.atan2(ty - b.y, tx - b.x) + m.rng.normal(0, 0.25);
    const sp = 7 + 4 * n(a.cabeceamento);
    m.release(p, { vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, vz: 2.5 }, 'cabeca', 'pass');
    return;
  }
  // Alívio de um defensor sob pressão na própria zona de cabeça.
  const pr = pressureOn(m, p);
  if (inDanger && (pr.pressure > 0.4 || toOwn) && m.rng.chance(0.75)) {
    const tx = m.xOf(side, m.u(side, b.x) + 35), ty = clamp(b.y + (b.y < 34 ? -8 : 8), 3, m.W - 3);
    m.ball.z = R;
    return doLob(m, p, tx, ty, null, 'clear');
  }
  m.giveBall(p, part);
}

export function touchCheck(m: Match): boolean {
  const b = m.ball;
  if (m.lineoutAwaitBounce) return false;
  const chase = setOf(chasing, m);
  const cands: { p: PlayerState; d: number; part: BodyPart }[] = [];
  for (const p of m.players) {
    if (p.status !== 'pitch' || m.tried.has(p) || p.lockUntil > m.t || m.takerLock === p) continue;
    const d = dist(p.x, p.y, b.x, b.y);
    if (d > 1.3) continue;
    let reach: number, part: BodyPart;
    if (b.z <= 0.75) { reach = 0.85 + 0.1 * n(p.def.attrs.agilidade); part = 'pe'; }
    else if (b.z <= 1.45) { reach = 0.6; part = b.z < 1.05 ? 'coxa' : 'peito'; }
    else if (b.z <= p.standReach) { reach = 0.6; part = 'cabeca'; }
    else if (b.z <= p.contact && (chase.has(p) || d < 0.8 || isLineGuard(m, p))) { reach = 0.65; part = 'cabeca'; }
    else continue;
    // Os guardiões de linha esticam-se (pé, perna, corpo ou cabeça) para cortar as bolas que vão para a baliza.
    if (isLineGuard(m, p) && m.u(p.side, b.x) < 4) reach = Math.max(reach, b.z < 1.7 ? 1.5 : 0.95);
    if (d <= reach) cands.push({ p, d, part });
  }
  if (!cands.length) return false;
  const heads = cands.filter((c) => c.part === 'cabeca');
  if (heads.length) {
    // Adversários a menos de 1,5 m que chegam à altura da bola disputam o lance.
    const sides = new Set(heads.map((c) => c.p.side));
    const extra = m.onPitch().filter((q) => !heads.some((c) => c.p === q) && !sides.has(q.side) && q.contact >= b.z - 0.1 &&
      dist(q.x, q.y, b.x, b.y) < (q.pos === 'G' ? 2.4 : 1.9) && q.lockUntil <= m.t);
    const all = [...heads.map((c) => c.p), ...extra];
    if (new Set(all.map((q) => q.side)).size === 2) return aerialDuel(m, all);
  }
  cands.sort((a, c) => a.d - c.d);
  for (const c of cands) {
    m.tried.add(c.p);
    if (attempt(m, c.p, c.d, c.part)) return true;
  }
  return false;
}

function attempt(m: Match, p: PlayerState, d: number, part: BodyPart): boolean {
  const b = m.ball;
  const a = p.def.attrs;
  const rel = hyp3(b.vx - p.vx, b.vy - p.vy, b.vz);
  const rain = 1 - 0.02 * Math.min(m.env.rain, 5);
  let pc: number;
  if (part === 'pe') pc = clamp(0.96 - 0.016 * Math.max(0, rel - 11) + 0.1 * (n(a.controlo) - 0.5) - 0.12 * Math.max(0, d - 0.7), 0.08, 0.97);
  else if (part === 'cabeca') pc = clamp(0.88 - 0.02 * Math.max(0, rel - 12) + 0.1 * (n(a.cabeceamento) - 0.5), 0.2, 0.95);
  else pc = clamp(0.8 - 0.03 * Math.max(0, rel - 8) + 0.15 * (n(a.controlo) - 0.5), 0.1, 0.9);
  const gb = m.goalbound(p.side);
  const inSpeed = gb ? hyp3(b.vx, b.vy, b.vz) : 0;
  if (m.rng.chance(pc * rain)) {
    if (gb) m.lineSave(p, gb.shooter, part, inSpeed);
    if (isLineGuard(m, p) && d > 0.8) {
      // Corte em esforço: a bola sai desviada, sem controlo.
      const sp = hyp(b.vx, b.vy);
      const up = m.attacksPlusX[p.side] ? 0 : Math.PI;
      const ang = up + m.rng.normal(0, 0.9);
      b.vx = Math.cos(ang) * sp * 0.5; b.vy = Math.sin(ang) * sp * 0.5; b.vz = Math.abs(b.vz) * 0.5 + 1;
      m.registerTouch(p, part, 'clear', true);
      p.lockUntil = m.t + 0.6;
      m.event('corte_na_linha', { side: p.side, pid: p.def.id });
      return true;
    }
    act(m, p, part, false); return true;
  }
  // Mão: a bola passa à altura do braço.
  if (b.z > 0.8 && b.z < 1.8 && d < 0.55) {
    const last = m.lastTouch();
    const shotToGoal = !!last && last.side !== p.side && (last.kind === 'shot' || last.kind === 'header');
    if (m.rng.chance(TUNING.handballRate * (1.4 - n(a.disciplina)) * (shotToGoal ? 5 : 1))) return handball(m, p, shotToGoal);
  }
  if (d < 0.5 && m.rng.chance(0.55)) {
    if (gb) m.lineSave(p, gb.shooter, part, inSpeed);
    const sp = hyp(b.vx, b.vy);
    const ang = Math.atan2(b.vy, b.vx) + m.rng.normal(0, 0.9);
    b.vx = Math.cos(ang) * sp * 0.45; b.vy = Math.sin(ang) * sp * 0.45; b.vz = Math.abs(b.vz) * 0.4;
    m.registerTouch(p, part, 'deflect', false);
    p.lockUntil = m.t + 0.25;
    return true;
  }
  return false;
}

function handball(m: Match, p: PlayerState, denyingGoal: boolean): boolean {
  const b = m.ball;
  const sp = hyp(b.vx, b.vy);
  const ang = Math.atan2(b.vy, b.vx) + Math.PI + m.rng.normal(0, 0.8);
  b.vx = Math.cos(ang) * sp * 0.3; b.vy = Math.sin(ang) * sp * 0.3; b.vz = 0.5;
  m.registerTouch(p, 'mao', 'deflect', true);
  m.event('mao', { side: p.side, pid: p.def.id });
  // Se a bola for entrar na própria baliza, é autogolo e não há sanção: o árbitro espera.
  let goesIn = false;
  const t: Ball = { ...b };
  for (let i = 0; i < 60; i++) { stepBall(t, m.env, 0.02); if (t.x < 0 || t.x > m.L) { goesIn = Math.abs(t.y - goalY(m)) < m.laws.goalW / 2 && t.z < m.laws.postH; break; } }
  if (goesIn && m.ownGoalX(p.side) === (t.x < 0 ? 0 : m.L)) return true;
  const inc: Incident = {
    kind: 'mao', severity: denyingGoal ? 3 : 1, offender: p, victim: null, x: p.x, y: p.y, t: m.t,
    obvious: m.rng.range(0.4, 0.95), inBox: m.inOwnBox(p.side, p.x, p.y), causedConcussion: false,
  };
  resolveIncident(m, inc, false);
  return true;
}

function aerialDuel(m: Match, ps: PlayerState[]): boolean {
  const b = m.ball;
  for (const p of ps) m.tried.add(p);
  const scores = ps.map((p) => (p.contact - b.z) * 2 + n(p.def.attrs.cabeceamento) * 0.8 + n(p.def.attrs.forca) * 0.6 +
    n(p.def.attrs.equilibrio) * 0.4 + n(p.def.attrs.posicionamento) * 0.4 + (p.pos === 'G' ? 0.4 : 0) + (m.u(p.side, b.x) < 40 ? 0.3 : 0) + m.rng.normal(0, 0.6));
  let wi = 0;
  scores.forEach((s, i) => { if (s > scores[wi]) wi = i; });
  const winner = ps[wi];
  // Choque de cabeças: concussão.
  if (m.rng.chance(TUNING.headClashRate * (ps.length - 1))) {
    const victim = m.rng.pick(ps.filter((p) => p !== winner).concat(winner));
    const others = ps.filter((p) => p !== victim && p.side !== victim.side);
    const foulBy = others.length && m.rng.chance(0.18) ? m.rng.pick(others) : null;
    concussion(m, victim, foulBy);
    return true;
  }
  // Empurrão ou braço na disputa aérea.
  const loser = ps.find((p) => p.side !== winner.side);
  if (loser && m.rng.chance(0.05 * (1.3 - n(loser.def.attrs.disciplina)))) {
    const inc: Incident = {
      kind: 'falta', severity: m.rng.chance(0.2) ? 1 : 0, offender: loser, victim: winner, x: b.x, y: b.y, t: m.t,
      obvious: m.rng.range(0.2, 0.8), inBox: m.inOwnBox(loser.side, b.x, b.y), causedConcussion: false,
    };
    if (resolveIncident(m, inc, false)) return true;
  }
  act(m, winner, 'cabeca', true);
  return true;
}

function concussion(m: Match, victim: PlayerState, foulBy: PlayerState | null) {
  m.event('concussao', { side: victim.side, pid: victim.def.id, pid2: foulBy?.def.id });
  victim.status = 'leaving'; m.rosterChanged();
  if (m.owner === victim) m.owner = null;
  m.injured.add(victim);
  const s = m.benchSpot(victim.side, 10); victim.tx = s.x; victim.ty = s.y;
  if (foulBy) {
    const inc: Incident = {
      kind: 'falta', severity: m.rng.chance(0.2) ? 3 : 2, offender: foulBy, victim, x: m.ball.x, y: m.ball.y, t: m.t,
      obvious: m.rng.range(0.5, 1), inBox: m.inOwnBox(foulBy.side, m.ball.x, m.ball.y), causedConcussion: true,
    };
    if (resolveIncident(m, inc, false)) return;
  }
  m.stopPlay('drop_ball', victim.side === 0 ? 1 : 0, m.ball.x, clamp(m.ball.y, 1, m.W - 1));
}

/** Resolve um lance com contacto; devolve true se o jogo parou. */
export function resolveIncident(m: Match, inc: Incident, victimKeepsBall: boolean): boolean {
  const j = OFF.judgeIncident(m, inc, victimKeepsBall);
  if (!j.called) return false;
  const go = () => m.awardFoul(inc, j.severity, j.advantage);
  if (j.reviewS > 0) { m.startReview(j.reviewS, go); return true; }
  go();
  return !j.advantage;
}

// ───────────── desarmes e faltas ─────────────

export function contests(m: Match, dt: number) {
  if (m.pendingOffsideStop) {
    const s = m.pendingOffsideStop; m.pendingOffsideStop = null;
    m.stopPlay('free_kick', s.side, s.x, s.y, { note: 'fora_de_jogo' });
    return;
  }
  // Lesões sem contacto (raras).
  for (const p of m.onPitch()) {
    const rate = TUNING.injuryRatePerMin / 60 * (1.3 - n(p.def.attrs.robustez)) * (1.6 - p.stamina);
    if (m.rng.chance(rate * dt)) { m.injured.add(p); m.event('lesao', { side: p.side, pid: p.def.id }); }
  }
  const own = m.owner;
  if (!own) return;
  const press = setOf(pressing, m);
  for (const q of press) {
    if (m.owner !== own) return;
    const d = dist(q.x, q.y, own.x, own.y);
    if (d > 1.4 || q.lockUntil > m.t) continue;
    const qa = q.def.attrs, oa = own.def.attrs;
    // Quem já tem um cartão defende com mais cuidado: um segundo cartão é expulsão.
    const booked = q.yellow > 0 || q.blue > 0;
    const caution = booked ? 0.45 + 0.2 * (1 - n(qa.disciplina)) : 1;
    const aggr = (0.5 + 0.3 * attitude(m, q.side) + 0.3 * (1 - n(qa.disciplina))) * caution;
    const dg = m.distToGoal(own.side, own.x, own.y);
    const goalSide = m.onPitch(q.side).filter((o) => o !== q && m.u(q.side, o.x) < m.u(q.side, own.x)).length;
    const promising = dg < 55 && goalSide <= 2 && hyp(own.vx, own.vy) > 4;
    const clearChance = dg < 42 && goalSide === 0;
    // Falta tática: agarrar para travar um ataque prometedor.
    if (promising && m.rng.chance(TUNING.tacticalFoulRate * (1.25 - n(qa.disciplina)) * dt * 2 * (booked ? 0.3 : 1))) {
      const inc: Incident = {
        kind: clearChance ? 'ocasiao' : 'tatica', severity: 2, offender: q, victim: own, x: own.x, y: own.y, t: m.t,
        obvious: m.rng.range(0.5, 1), inBox: m.inOwnBox(q.side, own.x, own.y), causedConcussion: false,
      };
      if (resolveIncident(m, inc, false)) return;
      continue;
    }
    // Quem está parado com a bola é mais fácil de desarmar.
    const still = hyp(own.vx, own.vy) < 1.5;
    if (!m.rng.chance(TUNING.tackleRate * dt * aggr * (still ? 1.8 : 1))) continue;
    q.stats.tackles++;
    const pWin = clamp(0.32 + 0.45 * (n(qa.desarme) - (n(oa.drible) + n(oa.controlo)) / 2) + 0.12 * (n(qa.forca) - n(oa.forca)) +
      0.08 * (n(qa.equilibrio) - n(oa.equilibrio)) - 0.05 * Math.min(m.env.rain, 4) / 4 + (still ? 0.1 : 0), 0.08, 0.85);
    if (m.rng.chance(pWin)) {
      m.owner = null;
      if (m.rng.chance(0.5)) { m.giveBall(q, 'pe', 'tackle'); }
      else {
        const ang = Math.atan2(own.y - q.y, own.x - q.x) + m.rng.normal(0, 1.2);
        const sp = m.rng.range(3, 7);
        m.ball.vx = Math.cos(ang) * sp; m.ball.vy = Math.sin(ang) * sp; m.ball.vz = 0;
        m.registerTouch(q, 'pe', 'tackle', true);
        q.lockUntil = m.t + 0.3; own.lockUntil = m.t + 0.4;
      }
      // Contacto limpo: o árbitro pode ver falta onde não há.
      const inc: Incident = { kind: 'limpo', severity: 0, offender: q, victim: own, x: own.x, y: own.y, t: m.t, obvious: m.rng.range(0.5, 1), inBox: m.inOwnBox(q.side, own.x, own.y), causedConcussion: false };
      if (resolveIncident(m, inc, false)) return;
      continue;
    }
    // Na própria grande área os defensores são mais cautelosos (é penálti).
    const pFoul = TUNING.foulBase * (1.35 - n(qa.disciplina)) * (m.env.rain > 1 ? 1.25 : 1) * (m.inOwnBox(q.side, own.x, own.y) ? 0.45 : 1) * (booked ? 0.35 : 1);
    if (m.rng.chance(pFoul)) {
      const r = m.rng.next();
      const severity = (clearChance ? 2 : r < 0.88 ? 0 : r < 0.9975 ? 1 : 3) as 0 | 1 | 2 | 3;
      const inc: Incident = {
        kind: clearChance ? 'ocasiao' : 'falta', severity, offender: q, victim: own, x: own.x, y: own.y, t: m.t,
        obvious: m.rng.range(0.2, 1), inBox: m.inOwnBox(q.side, own.x, own.y), causedConcussion: false,
      };
      if (severity >= 1 && m.rng.chance(0.06 * severity)) { m.injured.add(own); m.event('lesao', { side: own.side, pid: own.def.id }); }
      if (resolveIncident(m, inc, true)) return;
    }
    q.lockUntil = m.t + 0.9; // batido no drible
  }
}

// ───────────── bolas paradas ─────────────

function best(ps: PlayerState[], f: (p: PlayerState) => number): PlayerState | null {
  let b: PlayerState | null = null, bv = -Infinity;
  for (const p of ps) { const v = f(p); if (v > bv) { bv = v; b = p; } }
  return b;
}

export function chooseTaker(m: Match) {
  const r = m.restart!;
  const ps = m.onPitch(r.side);
  const a = (p: PlayerState) => p.def.attrs;
  const near = (p: PlayerState) => -dist(p.x, p.y, r.x, r.y) / 10;
  switch (r.type) {
    case 'penalty': r.taker = best(ps, (p) => n(a(p).precisao_de_pontape) * 0.6 + n(a(p).potencia_de_remate) * 0.25 + n(a(p).compostura) * 0.15); break;
    case 'free_kick': {
      const shoot = m.inShootingZone(r.side, r.x) && m.distToGoal(r.side, r.x) < 50;
      r.taker = shoot ? best(ps, (p) => n(a(p).precisao_de_pontape) + n(a(p).potencia_de_remate) * 0.5 + near(p) * 0.3)
        : best(ps, (p) => n(a(p).passe) + n(a(p).cruzamento) * 0.5 + near(p)); break;
    }
    case 'corner': r.taker = best(ps.filter((p) => p.pos !== 'G' && p.pos !== 'C'), (p) => n(a(p).cruzamento) + near(p) * 0.3) ?? ps[0]; break;
    case 'goal_kick': r.taker = best(ps.filter((p) => p.pos === 'G' || p.pos === 'L'), (p) => n(a(p).passe) + near(p) * 0.5) ?? ps[0]; break;
    case 'throw_in': r.taker = best(ps, (p) => n(a(p).lancamento) * 1.2 + near(p)); break;
    case 'kickoff': r.taker = best(ps.filter((p) => p.pos === 'P' || p.pos === 'M'), (p) => n(a(p).potencia_de_remate) * 0.3 + n(a(p).passe) * 0.7) ?? ps[0]; break;
    case 'drop_ball': r.taker = best(ps, near); break;
  }
  if (r.type === 'throw_in') {
    const inward = r.y < 1 ? 1 : -1;
    const pick = (side: Side, k: number) => m.onPitch(side).filter((p) => p !== r.taker && p.pos !== 'G')
      .sort((x, y) => dist(x.x, x.y, r.x, r.y) - dist(y.x, y.y, r.x, r.y)).slice(0, k);
    r.lineout = { files: [pick(r.side, 4), pick((1 - r.side) as Side, 4)], inward };
  }
}

export function penaltyY(m: Match, side: Side): number {
  return clamp(m.W / 2 + m.rng.normal(0, 2) - m.env.windY * 0.3, m.W / 2 - 8, m.W / 2 + 8);
}

function pushOut(t: { x: number; y: number }, cx: number, cy: number, r: number) {
  const dx = t.x - cx, dy = t.y - cy, d = hyp(dx, dy);
  if (d >= r) return t;
  if (d < 0.01) return { x: cx + r, y: cy };
  return { x: cx + (dx / d) * r, y: cy + (dy / d) * r };
}

export function setupTargets(m: Match) {
  const r = m.restart!;
  const L = m.L, W = m.W;
  for (const p of m.players) {
    if (p.status === 'sinbin') { const s = m.sinbinSpot(p.side); p.tx = s.x; p.ty = s.y; p.want = 0.45; continue; }
    if (p.status === 'leaving') { p.want = 0.4; continue; }
    if (p.status !== 'pitch') continue;
    let t: { x: number; y: number };
    const attackers = p.side === r.side;
    if (p === r.taker) {
      const back = r.type === 'throw_in' ? { x: r.x, y: r.y - (r.lineout?.inward ?? 1) * 0.4 } : { x: r.x - (m.attacksPlusX[p.side] ? 0.5 : -0.5), y: r.y };
      t = back;
    } else if (r.type === 'kickoff') {
      const s = slot(m, p);
      t = xy(m, p.side, Math.min(s.u * 0.95, L / 2 - 1.5), s.v);
      if (!attackers) t = pushOut(t, L / 2, W / 2, m.laws.centreR + 0.6);
      if (attackers && p.pos === 'M' && Math.abs(s.v - 34) < 9) t = xy(m, p.side, L / 2 - 6, s.v);
    } else if (r.type === 'throw_in' && r.lineout) {
      const lo = r.lineout;
      const fileIdx = lo.files[0].indexOf(p) >= 0 ? 0 : lo.files[1].indexOf(p) >= 0 ? 1 : -1;
      const file = fileIdx === 0 ? lo.files[0] : fileIdx === 1 ? lo.files[1] : null;
      if (file) {
        const k = file.indexOf(p);
        const cnt = file.length;
        const along = m.laws.lineout.near + (k + 0.5) * ((m.laws.lineout.far - m.laws.lineout.near) / cnt);
        t = { x: r.x + (fileIdx === 0 ? -0.5 : 0.5), y: r.y + lo.inward * along };
      } else {
        t = shapeTarget(m, p, r.side, r.x, r.y);
        if (Math.abs(t.x - r.x) < m.laws.lineout.others + 0.5) t = { x: r.x + (t.x >= r.x ? 1 : -1) * (m.laws.lineout.others + 0.5), y: t.y };
      }
    } else if (r.type === 'corner') {
      t = cornerTarget(m, p, r);
    } else if (r.type === 'penalty') {
      t = shapeTarget(m, p, r.side, r.x, r.y);
      const goalSide = (1 - r.side) as Side;
      const uMax = m.L - m.laws.headZone - 1;
      const u = Math.min(m.u(goalSide, t.x), uMax);
      t = { x: m.xOf(goalSide, m.L - Math.max(m.L - u, m.laws.headZone + 1)), y: t.y };
      t = { x: m.xOf(goalSide, Math.max(m.u(goalSide, t.x), m.laws.headZone + 1)), y: t.y };
      t = pushOut(t, r.x, r.y, m.laws.setPieceDist + 0.6);
    } else {
      t = shapeTarget(m, p, r.side, r.x, r.y);
      if (!attackers) t = pushOut(t, r.x, r.y, m.laws.setPieceDist + 0.6);
      if (r.type === 'goal_kick' && !attackers && m.inOwnBox(r.side, t.x, t.y)) t = { x: m.xOf(r.side, m.laws.boxD + 1), y: t.y };
      if (r.type === 'free_kick' && attackers && m.distToGoal(r.side, r.x) < 55 && (p.pos === 'C' || p.pos === 'E')) {
        t = xy(m, p.side, L - m.rng.range(5, 12) * 0 - 8 + (p.pos === 'E' ? -3 : 0), 34 + (p.pos === 'E' ? (slot(m, p).v < 34 ? -6 : 6) : 0));
      }
    }
    p.tx = clamp(t.x, -0.5, L + 0.5); p.ty = clamp(t.y, -0.5, W + 0.5);
    p.want = clamp(0.4 + dist(p.x, p.y, p.tx, p.ty) / 25, 0.4, 0.9);
  }
}

function cornerTarget(m: Match, p: PlayerState, r: NonNullable<Match['restart']>) {
  const att = r.side;
  const s = slot(m, p);
  if (p.side === att) {
    switch (p.pos) {
      case 'C': return xy(m, att, m.L - 6 - (s.v > 34 ? 2 : 0), 34 + (s.v - 34) * 0.6);
      case 'E': return xy(m, att, m.L - 8, s.v < 34 ? 29 : 39);
      case 'P': return xy(m, att, m.L - 20, 34);
      case 'M': return xy(m, att, m.L - 17, s.v);
      case 'G': return xy(m, att, m.L / 2 + 6, s.v);
      default: return shapeTarget(m, p, att, r.x, r.y);
    }
  }
  const d = p.side;
  if (p.pos === 'G') {
    const opp = m.onPitch(att).filter((o) => o.pos === 'C' || o.pos === 'E').sort((a, b) => b.contact - a.contact);
    const gs = m.onPitch(d).filter((g) => g.pos === 'G');
    const i = gs.indexOf(p);
    if (i === 0) return xy(m, d, 0.8, 34 + (r.y < 34 ? -2 : 2));
    const o = opp[i - 1];
    if (o) return { x: o.x + (m.ownGoalX(d) - o.x) * 0.12, y: o.y };
    return xy(m, d, 5, 34);
  }
  if (p.pos === 'M' || p.pos === 'L') return pushOut(xy(m, d, 9, s.v < 34 ? 29 : 39), r.x, r.y, m.laws.setPieceDist + 0.5);
  return shapeTarget(m, p, att, r.x, r.y);
}

export function restartConstraintsOk(m: Match): boolean {
  const r = m.restart!;
  for (const p of m.onPitch()) {
    if (p === r.taker) continue;
    const opp = p.side !== r.side;
    switch (r.type) {
      case 'kickoff':
        if (m.u(p.side, p.x) > m.L / 2 + 0.3) return false;
        if (opp && dist(p.x, p.y, r.x, r.y) < m.laws.centreR - 0.2) return false;
        break;
      case 'free_kick': case 'corner':
        if (opp && dist(p.x, p.y, r.x, r.y) < m.laws.setPieceDist - 0.4) return false;
        break;
      case 'goal_kick':
        if (opp && m.inOwnBox(r.side, p.x, p.y)) return false;
        break;
      case 'penalty':
        if (m.distToGoal(r.side, p.x) < m.laws.headZone - 0.2) return false;
        if (dist(p.x, p.y, r.x, r.y) < m.laws.setPieceDist - 0.4) return false;
        break;
      case 'throw_in':
        if (dist(p.x, p.y, p.tx, p.ty) > 1.5) return false;
        break;
    }
  }
  return true;
}

export function executeRestart(m: Match) {
  const r = m.restart!;
  const p = r.taker ?? m.onPitch(r.side)[0];
  m.restart = null;
  m.phase = 'live';
  m.ball.x = r.x; m.ball.y = r.y; m.ball.z = R; m.ball.vx = m.ball.vy = m.ball.vz = 0;
  m.history.length = 0;
  m.event('recomeco', { side: r.side, pid: p.def.id, data: { type: r.type } });
  if (r.type === 'drop_ball') { p.x = r.x; p.y = r.y - 0.3; m.giveBall(p, 'pe'); return; }
  m.takerLock = p;
  p.x = r.x - (m.attacksPlusX[p.side] ? 0.4 : -0.4); p.y = r.type === 'throw_in' ? p.y : r.y;
  switch (r.type) {
    case 'penalty': return doShot(m, p, 0.2, 'penalty');
    case 'corner': {
      const mates = m.onPitch(r.side).filter((q) => q !== p && m.distToGoal(r.side, q.x) < 18);
      const q = best(mates, (q) => aerialStrength(q) + m.rng.normal(0, 0.5));
      if (q) return doCross(m, p, q, 0, 'corner');
      return decideAndAct(m, p, 'corner');
    }
    case 'throw_in': return lineoutThrow(m, p, r);
    case 'kickoff': {
      const gx = m.oppGoalX(p.side);
      const req = requiredShotSpeed(m.L / 2) - 0.55 * windAlong(m, r.x, r.y, gx, goalY(m));
      if (p.pos === 'P' && kickPower(p) > req * 1.03 && m.rng.chance(0.3)) return doShot(m, p, 0, 'kickoff');
      const mates = m.onPitch(r.side).filter((q) => q !== p).sort((a, b) => dist(a.x, a.y, r.x, r.y) - dist(b.x, b.y, r.x, r.y));
      const q = mates[0];
      if (!q) return doLob(m, p, m.xOf(p.side, m.L / 2 + 25), m.W / 2, 'kickoff', 'pass');
      return doPass(m, p, q.x, q.y, 0, 'kickoff');
    }
    case 'goal_kick': {
      if (m.rng.chance(0.55 - 0.3 * m.style(r.side).construction)) {
        const mates = m.onPitch(r.side).filter((q) => q !== p && m.u(r.side, q.x) > 35);
        const q = m.rng.pick(mates.length ? mates : m.onPitch(r.side));
        return doLob(m, p, q.x, q.y, 'goal_kick', 'pass');
      }
      return decideAndAct(m, p, 'goal_kick');
    }
    default: return decideAndAct(m, p, r.type);
  }
}

function lineoutThrow(m: Match, p: PlayerState, r: { x: number; y: number; side: Side; lineout?: { files: [PlayerState[], PlayerState[]]; inward: number } }) {
  const inward = r.lineout?.inward ?? (r.y < 1 ? 1 : -1);
  const a = p.def.attrs;
  const target = m.rng.range(6, 13.5);
  const T = 1.0;
  const latErr = m.rng.normal(0, 0.15 + 0.5 * (1 - n(a.lancamento)));
  const distErr = m.rng.normal(0, 0.8);
  const landing = target + distErr;
  m.ball.x = r.x; m.ball.y = r.y; m.ball.z = 2.2;
  const v = { vx: latErr / T, vy: inward * landing / T, vz: 3.0 };
  m.owner = null;
  m.release(p, v, 'mao', 'throw', 'throw_in');
  m.lineoutAwaitBounce = true;
  const irregular = Math.abs(latErr) > 0.75 || landing < m.laws.lineout.near;
  const ar = r.y < 1 ? m.officials[1] : m.officials[2];
  const sd = 0.15 + 0.01 * dist(ar.x, ar.y, r.x, r.y);
  const called = Math.abs(latErr + m.rng.normal(0, sd)) > 0.75 || landing + m.rng.normal(0, sd) < m.laws.lineout.near;
  m.decision('lancamento', r.y < 1 ? 'ar1' : 'ar2', irregular ? 'irregular' : 'regular', called ? 'irregular' : 'regular', false, { side: r.side, pid: p.def.id });
  if (called) {
    m.later(T, () => {
      if (m.phase !== 'live') return;
      m.event('lancamento_irregular', { side: r.side, pid: p.def.id });
      m.stopPlay('throw_in', (1 - r.side) as Side, r.x, r.y);
    });
  }
}

// ───────────── golo e festejos ─────────────

/** Tempo para correr d metros a partir de parado (aceleração e velocidade máxima). */
function runTime(p: PlayerState, d: number) {
  const v = p.vmax * (0.8 + 0.2 * p.stamina) * 0.97, a = p.acc * 0.8;
  const dAcc = (v * v) / (2 * a);
  return d <= dAcc ? Math.sqrt((2 * d) / a) : v / a + (d - dAcc) / v;
}

/** Duração típica do festejo do marcador (segundos), por traço de personalidade. */
const CELEB: Record<string, number> = { extrovertido: 32, temperamental: 28, lider: 22, reservado: 14, profissional: 12 };

export function startCelebration(m: Match) {
  const c = m.celebration!;
  const scorer = c.scorer;
  const close = m.period >= 2 && m.clock > m.periodLength() - 120 && Math.abs(m.score[0] - m.score[1]) <= 1;
  for (const p of m.onPitch()) p.celebrateUntil = 0;
  if (!scorer) return;
  // Duração do festejo do grupo: personalidade do marcador, importância do golo, derby, e uma cauda longa.
  const base = Math.max(...scorer.def.traits.map((t) => CELEB[t] ?? 18));
  const group = base * (1 + 0.4 * m.setup.importance + (close ? 0.7 : 0) + (m.setup.derby ? 0.3 : 0)) * Math.exp(m.rng.normal(0, 0.45));
  for (const p of m.onPitch(c.side)) {
    if (p !== scorer && dist(p.x, p.y, scorer.x, scorer.y) > 25) continue;
    let dur = group * (p === scorer ? 1 : m.rng.range(0.55, 0.95));
    // Todos conhecem o limite; os mais temperamentais e extrovertidos às vezes perdem a noção do tempo.
    const forget = p.def.traits.includes('temperamental') ? 0.05 : p.def.traits.includes('extrovertido') ? 0.04 : 0.006;
    if (!m.rng.chance(forget * (1.3 - n(p.def.attrs.disciplina)))) {
      const back = runTime(p, Math.max(0, m.u(p.side, scorer.x) - m.L / 2 + 1) + 2) * 1.6;
      dur = Math.min(dur, m.laws.celebrationS - back - 3 - (1 - n(p.def.attrs.posicionamento)) * 4);
    } else dur *= 1.6;
    p.celebrateUntil = m.t + Math.max(1, dur);
  }
}

function kickoffSpot(m: Match, p: PlayerState, kicking: Side) {
  const s = slot(m, p);
  let t = xy(m, p.side, Math.min(s.u * 0.95, m.L / 2 - 1.5), s.v);
  if (p.side !== kicking) t = pushOut(t, m.L / 2, m.W / 2, m.laws.centreR + 0.6);
  return t;
}

export function celebrationTargets(m: Match) {
  const c = m.celebration!;
  const kicking = (1 - c.side) as Side;
  const scorer = c.scorer;
  const spot = scorer ? (c.spot ??= { x: scorer.x, y: clamp(scorer.y + (scorer.y < m.W / 2 ? -7 : 7), 1, m.W - 1) }) : null;
  for (const p of m.players) {
    if (p.status === 'sinbin') { const s = m.sinbinSpot(p.side); p.tx = s.x; p.ty = s.y; p.want = 0.45; continue; }
    if (p.status !== 'pitch') continue;
    if (spot && p.celebrateUntil > m.t) {
      p.tx = spot.x + m.rng.normal(0, 0.3); p.ty = spot.y; p.want = p === scorer ? 0.9 : 0.75;
    } else {
      const t = kickoffSpot(m, p, kicking);
      p.tx = t.x; p.ty = t.y;
      const left = c.start + m.laws.celebrationS - m.t;
      const needed = runTime(p, Math.max(0, m.u(p.side, p.x) - m.L / 2 + 1));
      p.want = needed > left - 5 ? 1 : needed > 0 ? 0.55 : 0.35;
    }
  }
}

export function kickoffPositionsOk(m: Match, kicking: Side): boolean {
  for (const p of m.onPitch()) {
    if (m.u(p.side, p.x) > m.L / 2 + 0.3) return false;
    if (p.side !== kicking && dist(p.x, p.y, m.L / 2, m.W / 2) < m.laws.centreR - 0.3) return false;
  }
  return true;
}

export function reviewTargets(m: Match) {
  for (const p of m.onPitch()) { p.tx = p.x; p.ty = p.y; p.want = 0.15; }
}

export function breakTargets(m: Match) {
  for (const p of m.players) {
    if (p.status === 'sinbin') { const s = m.sinbinSpot(p.side); p.tx = s.x; p.ty = s.y; p.want = 0.4; continue; }
    if (p.status !== 'pitch') continue;
    const t = kickoffSpot(m, p, 0);
    p.tx = t.x; p.ty = t.y; p.want = 0.3;
  }
}

// ───────────── treinador ─────────────

const SUB_FOR: Record<string, string[]> = { G: ['G', 'L'], L: ['L', 'M', 'E'], M: ['M', 'P', 'L'], P: ['P', 'M'], E: ['E', 'L', 'M'], C: ['C', 'E', 'G'] };

export function coachSubstitutions(m: Match, halftime = false) {
  for (const side of [0, 1] as Side[]) {
    let made = 0;
    const maxNow = halftime ? 3 : 2;
    const coach = side === 0 ? m.setup.home.coach : m.setup.away.coach;
    const threshold = halftime ? 0.9 : m.period >= 2 && m.clock > 150 ? 0.86 + 0.04 * n(coach.gestao_fisica) : 0.6;
    const forced = m.players.filter((p) => p.side === side && m.injured.has(p) && (p.status === 'pitch' || p.status === 'leaving') && !m.replaced.has(p));
    // Cansados primeiro; na segunda parte, também quem tem amarelo e arrisca a expulsão.
    const atRisk = (p: PlayerState) => m.period >= 2 && m.clock > 240 && (p.yellow > 0 || p.blue > 0) && n(p.def.attrs.disciplina) < 0.6;
    const tired = m.onPitch(side).filter((p) => !m.injured.has(p) && (p.stamina < threshold || atRisk(p)))
      .sort((a, b) => (atRisk(b) ? 1 : 0) - (atRisk(a) ? 1 : 0) || a.stamina - b.stamina);
    for (const out of [...forced, ...tired]) {
      if (m.subsUsed[side] >= m.laws.subsMax || made >= maxNow) break;
      const bench = m.players.filter((q) => q.side === side && q.status === 'bench');
      const incoming = SUB_FOR[out.pos].map((pos) => bench.find((q) => q.def.pos === pos)).find(Boolean);
      if (!incoming) continue;
      incoming.status = 'pitch'; m.rosterChanged(); incoming.slot = out.slot; incoming.pos = out.pos;
      incoming.x = m.L / 2; incoming.y = -0.5;
      m.replaced.add(out);
      out.slot = -1;
      if (out.status === 'pitch') {
        out.status = 'leaving'; m.rosterChanged();
        if (m.owner === out) m.owner = null;
      }
      const s = m.benchSpot(side, 10); out.tx = s.x; out.ty = s.y;
      m.subsUsed[side]++;
      made++;
      m.event('substituicao', { side, pid: incoming.def.id, pid2: out.def.id, data: { reason: m.injured.has(out) ? 'lesao' : 'tatica' } });
    }
  }
}

// ───────────── série de penáltis ─────────────

export function penaltyShootout(m: Match) {
  const score: [number, number] = [0, 0];
  const order = ([0, 1] as Side[]).map((side) => [...m.onPitch(side)].sort((a, b) =>
    (n(b.def.attrs.precisao_de_pontape) * 0.6 + n(b.def.attrs.compostura) * 0.4) - (n(a.def.attrs.precisao_de_pontape) * 0.6 + n(a.def.attrs.compostura) * 0.4)));
  const first: Side = m.rng.chance(0.5) ? 0 : 1;
  const kick = (side: Side, i: number) => {
    const p = order[side][i % order[side].length];
    const gx = m.oppGoalX(side);
    const x0 = m.xOf(side, m.L - m.laws.headZone), y0 = m.W / 2;
    m.ball.x = x0; m.ball.y = y0; m.ball.z = R;
    const kmax = kickPower(p);
    const sol = solveKick(x0, y0, R, gx, y0, 3.6, perceivedEnv(m, p), kmax) ?? { speed: kmax, elev: 0.5, az: 0, t: 2 };
    const sigma = shotSigma(m, p, 0.25, sol.speed / kmax, true) * 1.15;
    const v = kickVelocity(x0, y0, gx, y0, sol, m.rng.normal(0, sigma), m.rng.normal(0, 0.02), m.rng.normal(0, 0.025));
    const b: Ball = { x: x0, y: y0, z: R, ...v };
    let goal = false;
    for (let s = 0; s < 600; s++) {
      const px = b.x;
      stepBall(b, m.env, 0.01);
      if ((px - gx) * (b.x - gx) <= 0) { goal = Math.abs(b.y - m.W / 2) < m.laws.goalW / 2 - R && b.z - R > m.laws.barH; break; }
      if (!airborne(b)) break;
    }
    if (goal) score[side]++;
    m.event('penalti_serie', { side, pid: p.def.id, data: { goal, score: [...score] } });
  };
  for (let i = 0; i < 5; i++) {
    for (const side of [first, (1 - first) as Side]) {
      kick(side, i);
      const left = (s: Side) => 5 - (i + (s === first || side !== first ? 1 : 0));
      if (score[0] + left(0) < score[1] || score[1] + left(1) < score[0]) { m.shootout = score; return; }
    }
  }
  let i = 5;
  while (score[0] === score[1] && i < 60) { kick(first, i); kick((1 - first) as Side, i); i++; }
  m.shootout = score;
}

export { setOf, pressing, chasing };
