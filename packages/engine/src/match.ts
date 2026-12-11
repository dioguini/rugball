import { airborne, predict, stepBall, type Ball, type BallEnv } from './ball';
import { evaluateGoal, inShootingZone, type GoalKind, type TouchKind, type TouchRec } from './laws';
import { clamp, dist, n, hyp, hyp3 } from './math';
import { TUNING, type LawParams } from './params';
import { Rng } from './rng';
import type {
  Decision, DecisionCategory, GoalRecord, Incident, LineSaveRecord, MatchEvent, MatchResult, OffsideSnapshot, OfficialState,
  Phase, PlayerState, Restart, TeamStats, Tracking,
} from './state';
import { formationSlots, STYLES } from './tactics';
import type { BodyPart, MatchSetup, RestartType, Side, StyleName } from './types';
import * as AI from './ai';
import * as OFF from './officials';

export const PASSDBG: Record<string, number> = {};
const R = TUNING.ballRadius;
const emptyStats = (): TeamStats => ({ possession: 0, shots: 0, shotsHigh: 0, headers: 0, crosses: 0, passes: 0, passesOk: 0, fouls: 0, corners: 0, throwIns: 0, offsides: 0 });

export interface CelebrationState { start: number; side: Side; scorer: PlayerState | null; checked: boolean; reviewAt: number | null; goalIndex: number; spot?: { x: number; y: number }; }
export interface ReviewState { until: number; atMonitor: boolean; watchS: number; onDone: () => void; }
export interface PendingCard { p: PlayerState; severity: 1 | 2 | 3; reason: string; truthSeverity: number; }
export interface AttackFlags { side: Side; offside: { p: PlayerState; margin: number; x: number; y: number } | null; }

export class Match {
  readonly rng: Rng;
  readonly laws: LawParams;
  readonly setup: MatchSetup;
  readonly env: BallEnv;
  readonly players: PlayerState[] = [];
  readonly officials: OfficialState[] = [];
  readonly styles: [StyleName, StyleName];
  ball: Ball = { x: 52.5, y: 34, z: R, vx: 0, vy: 0, vz: 0 };
  owner: PlayerState | null = null;
  t = 0;
  clock = 0;
  usefulTotal = 0;
  period = 1;
  phase: Phase = 'setup';
  restart: Restart | null = null;
  attacksPlusX: [boolean, boolean] = [true, false];
  firstKickoff: Side = 0;
  score: [number, number] = [0, 0];
  history: TouchRec[] = [];
  offsideSnap: OffsideSnapshot | null = null;
  attack: AttackFlags | null = null;
  takerLock: PlayerState | null = null;
  lineoutAwaitBounce = false;
  pred: Ball[] = [];
  celebration: CelebrationState | null = null;
  review: ReviewState | null = null;
  breakUntil = 0;
  breakNext: (() => void) | null = null;
  pendingCards: PendingCard[] = [];
  subsUsed: [number, number] = [0, 0];
  events: MatchEvent[] = [];
  decisions: Decision[] = [];
  goals: GoalRecord[] = [];
  lineSaves: (LineSaveRecord & { t: number })[] = [];
  /** Onde a bola entrou na baliza no último golo (para o golo mais bonito). */
  goalPlane: { y: number; z: number } | null = null;
  stats: [TeamStats, TeamStats] = [emptyStats(), emptyStats()];
  shootout: [number, number] | null = null;
  tracking: Tracking | null = null;
  /** Registo para aprendizagem: decisões [t, lado, u, v], toques deliberados [t, lado], golos [t, lado]. */
  learn: { dec: number[][]; touch: number[][]; goal: number[][] } | null = null;
  private tick = 0;
  /** Jogadores que já tentaram tocar na bola neste passo. */
  tried = new Set<PlayerState>();
  injured = new Set<PlayerState>();
  refHitUntil = -1;
  replaced = new Set<PlayerState>();
  pendingOffsideStop: { side: Side; x: number; y: number } | null = null;
  private timers: { at: number; fn: () => void }[] = [];
  later(seconds: number, fn: () => void) { this.timers.push({ at: this.t + seconds, fn }); }

  constructor(setup: MatchSetup, laws: LawParams) {
    this.setup = setup;
    this.laws = laws;
    this.rng = new Rng(setup.seed);
    this.styles = [setup.home.coach.style, setup.away.coach.style];
    const w = setup.weather;
    const ws = w.covered ? 0 : w.windKmh / 3.6;
    const rad = (w.windToDeg * Math.PI) / 180;
    this.env = { windX: Math.cos(rad) * ws, windY: Math.sin(rad) * ws, rain: w.covered ? 0 : w.precipMmH };

    ([setup.home, setup.away] as const).forEach((team, side) => {
      const slots = formationSlots(team.coach.style);
      team.players.forEach((def, i) => {
        const a = def.attrs;
        const h = def.heightCm / 100;
        const starter = i < 11;
        const bench = this.benchSpot(side as Side, i - 11);
        this.players.push({
          def, side: side as Side, pos: def.pos, slot: starter ? i : -1,
          x: starter ? 0 : bench.x, y: starter ? 0 : bench.y, vx: 0, vy: 0,
          status: starter ? 'pitch' : 'bench',
          stamina: 1, yellow: 0, blue: 0, sinbinLeft: 0,
          vmax: TUNING.vmaxBase + TUNING.vmaxGain * n(a.velocidade),
          acc: TUNING.accBase + TUNING.accGain * n(a.aceleracao),
          kickMax: TUNING.kickMaxBase + TUNING.kickMaxGain * n(a.potencia_de_remate),
          standReach: h - 0.08 + 0.12,
          contact: h - 0.08 + (40 + 0.4 * a.impulsao) / 100,
          tx: 0, ty: 0, want: 0, nextDecision: 0, celebrateUntil: 0, lockUntil: 0, dribbleTo: null,
          stats: { goals: 0, shots: 0, headers: 0, passes: 0, passesOk: 0, tackles: 0, fouls: 0, touches: 0, lineSaves: 0, assists: 0, seconds: 0 },
        });
        if (starter) {
          const s = slots[i];
          this.players[this.players.length - 1].pos = s.pos;
        }
      });
    });

    const o = setup.officials;
    const mk = (role: OfficialState['role'], name: string, cond: number, base: number, gain: number, x: number, y: number): OfficialState =>
      ({ role, name, x, y, vx: 0, vy: 0, vmax: base + gain * n(cond), acc: 3.2 + 1.2 * n(cond), stamina: 1, tx: x, ty: y });
    this.officials.push(
      mk('ref', o.referee.name, o.referee.attrs.condicao, TUNING.refMaxSpeedBase, TUNING.refMaxSpeedGain, 52.5, 30),
      mk('ar1', o.assistants[0].name, o.assistants[0].attrs.condicao, TUNING.arMaxSpeedBase, TUNING.arMaxSpeedGain, 26, -1),
      mk('ar2', o.assistants[1].name, o.assistants[1].attrs.condicao, TUNING.arMaxSpeedBase, TUNING.arMaxSpeedGain, 79, laws.W + 1),
      mk('fourth', o.fourth.name, o.fourth.attrs.condicao, 4, 1, laws.L / 2, -4),
    );

    if (setup.recordLearning) this.learn = { dec: [], touch: [], goal: [] };
    if (setup.recordTracking) {
      this.tracking = {
        hz: 5,
        bodies: [
          ...this.players.map((p) => ({ id: p.def.id, side: p.side, number: p.def.number, pos: p.def.pos, name: p.def.name })),
          ...this.officials.map((of) => ({ id: of.role, side: -1, number: 0, pos: of.role, name: of.name })),
        ],
        frames: [], meta: [],
      };
    }
  }

  // ───────────── geometria ─────────────
  get L() { return this.laws.L; }
  get W() { return this.laws.W; }
  oppGoalX(side: Side) { return this.attacksPlusX[side] ? this.L : 0; }
  ownGoalX(side: Side) { return this.attacksPlusX[side] ? 0 : this.L; }

  /** A bola vai a caminho da baliza de quem defende (remate ou cabeceamento do adversário), a menos de 4 m da linha. */
  goalbound(defending: Side): { shooter: string } | null {
    const last = this.lastTouch();
    if (!last || last.side === defending || (last.kind !== 'shot' && last.kind !== 'header')) return null;
    const gx = this.ownGoalX(defending), b = this.ball;
    if (Math.abs(b.x - gx) > 4 || (gx - b.x) * b.vx <= 0) return null;
    const yAt = b.y + (b.vy * (gx - b.x)) / b.vx;
    return Math.abs(yAt - this.W / 2) <= this.laws.goalW / 2 + 0.3 ? { shooter: last.pid } : null;
  }

  /** Defesa em cima da linha de golo. */
  lineSave(p: PlayerState, shooter: string, part: BodyPart, speed: number) {
    p.stats.lineSaves++;
    this.lineSaves.push({ side: p.side, pid: p.def.id, shooter, clock: Math.round(this.clock), period: this.period, speed: Math.round(speed * 10) / 10, part, t: this.t });
    this.event('defesa_na_linha', { side: p.side, pid: p.def.id, pid2: shooter });
  }
  /** Distância à própria linha de golo. */
  u(side: Side, x: number) { return this.attacksPlusX[side] ? x : this.L - x; }
  xOf(side: Side, u: number) { return this.attacksPlusX[side] ? u : this.L - u; }
  distToGoal(side: Side, x: number, y?: number) {
    const dx = this.L - this.u(side, x);
    return y === undefined ? dx : hyp(dx, y - this.W / 2);
  }
  inOwnBox(side: Side, x: number, y: number) {
    return this.u(side, x) <= this.laws.boxD && Math.abs(y - this.W / 2) <= this.laws.boxW / 2;
  }
  private pitchCache: { tick: number; all: PlayerState[]; by: [PlayerState[], PlayerState[]] } | null = null;
  /** Jogadores em campo. Calculado uma vez por passo (é chamado muitas vezes); não alterar o array devolvido. */
  onPitch(side?: Side): PlayerState[] {
    let c = this.pitchCache;
    if (!c || c.tick !== this.tick) {
      const all = this.players.filter((p) => p.status === 'pitch');
      c = this.pitchCache = { tick: this.tick, all, by: [all.filter((p) => p.side === 0), all.filter((p) => p.side === 1)] };
    }
    return side === undefined ? c.all : c.by[side];
  }
  /** Invalida a cache de jogadores em campo (quando um estado muda a meio de um passo). */
  rosterChanged() { this.pitchCache = null; }
  ref() { return this.officials[0]; }
  periodLength() { return this.period <= 2 ? this.laws.halfS : this.laws.etHalfS; }
  benchSpot(side: Side, i: number) { return { x: side === 0 ? 30 + i * 1.2 : 64 + i * 1.2, y: -7 }; }
  sinbinSpot(side: Side) { return { x: this.L / 2 + (side === 0 ? -2.5 : 2.5), y: -4.5 }; }
  monitorSpot() { return { x: this.L / 2, y: -2.2 }; }
  style(side: Side) { return STYLES[this.styles[side]]; }

  // ───────────── registo ─────────────
  event(type: string, data: Omit<MatchEvent, 't' | 'clock' | 'period' | 'type'> = {}) {
    this.events.push({ t: Math.round(this.t * 10) / 10, clock: Math.round(this.clock * 10) / 10, period: this.period, type, ...data });
  }
  decision(category: DecisionCategory, by: Decision['by'], truth: string, call: string, decisive: boolean, extra: Partial<Decision> = {}): Decision {
    const d: Decision = {
      t: this.t, clock: this.clock, period: this.period, category, by, truth, call, correct: truth === call, decisive,
      varReviewed: false, finalCall: call, finalCorrect: truth === call, ...extra,
    };
    this.decisions.push(d);
    return d;
  }

  // ───────────── ciclo principal ─────────────
  run(): MatchResult {
    this.coinToss(1);
    this.startPeriod(1);
    const limit = 4 * 3600;
    while (this.phase !== 'end' && this.t < limit) this.step();
    return this.result();
  }

  coinToss(period: number) {
    // Pedra, papel ou tesoura, à melhor de 3.
    const wins: [number, number] = [0, 0];
    const throws: string[] = [];
    const opts = ['pedra', 'papel', 'tesoura'];
    while (wins[0] < 2 && wins[1] < 2) {
      const a = this.rng.int(0, 2), b = this.rng.int(0, 2);
      throws.push(`${opts[a]}-${opts[b]}`);
      if (a === b) continue;
      if ((a + 1) % 3 === b) wins[1]++; else wins[0]++;
    }
    const winner: Side = wins[0] === 2 ? 0 : 1;
    const strongWind = hyp(this.env.windX, this.env.windY) > 5;
    const choice = strongWind ? 'lado' : 'bola';
    let plus: boolean;
    if (choice === 'lado') {
      // Escolhe atacar contra o vento na primeira parte e a favor na segunda.
      plus = this.env.windX < 0;
      this.attacksPlusX = winner === 0 ? [plus, !plus] : [!plus, plus];
      this.firstKickoff = (1 - winner) as Side;
    } else {
      plus = this.rng.chance(0.5);
      this.attacksPlusX = [plus, !plus];
      this.firstKickoff = winner;
    }
    this.event('sorteio', { side: winner, data: { throws, choice, period } });
  }

  startPeriod(period: number) {
    this.period = period;
    this.clock = 0;
    if (period === 2 || period === 4) this.attacksPlusX = [!this.attacksPlusX[0], !this.attacksPlusX[1]];
    const kick: Side = period === 1 || period === 3 ? this.firstKickoff : ((1 - this.firstKickoff) as Side);
    this.event('inicio_periodo', { side: kick, data: { period } });
    this.setupRestart('kickoff', kick, this.L / 2, this.W / 2, { minWait: 3, maxWait: 30 });
  }

  step() {
    const dt = TUNING.dt;
    this.t += dt;
    this.tick++;
    this.tried.clear();
    if (this.timers.length) {
      const due = this.timers.filter((x) => x.at <= this.t);
      this.timers = this.timers.filter((x) => x.at > this.t);
      for (const x of due) x.fn();
    }
    switch (this.phase) {
      case 'break':
        AI.breakTargets(this);
        if (this.t >= this.breakUntil && this.breakNext) { const f = this.breakNext; this.breakNext = null; f(); }
        break;
      case 'setup':
        AI.setupTargets(this);
        if (this.restartReady()) AI.executeRestart(this);
        else this.placeBallForRestart();
        break;
      case 'live':
        // Buzina: o tempo da parte acabou; o jogo continua até a bola sair de jogo (Lei 7.4).
        if (this.clock < this.periodLength() && this.clock + dt >= this.periodLength()) this.event('buzina', { data: { period: this.period } });
        this.clock += dt;
        this.usefulTotal += dt;
        for (const p of this.onPitch()) p.stats.seconds += dt;
        for (const p of this.players) if (p.status === 'sinbin' && p.sinbinLeft > 0) p.sinbinLeft -= dt;
        const ps = this.owner ? this.owner.side : this.history.length ? this.history[this.history.length - 1].side : null;
        if (ps !== null) this.stats[ps].possession += dt;
        if (!this.owner) this.updatePrediction();
        AI.liveTick(this);
        break;
      case 'celebration':
        AI.celebrationTargets(this);
        this.celebrationTick();
        break;
      case 'review':
        AI.reviewTargets(this);
        this.reviewTick();
        break;
      case 'end':
        return;
    }
    this.movePlayers(dt);
    OFF.updateOfficials(this, dt);
    if (this.phase === 'live') {
      this.updateBall(dt);
      if (this.phase === 'live') AI.contests(this, dt);
      else if (this.pendingOffsideStop) this.pendingOffsideStop = null;
    }
    if (this.tracking && this.tick % 2 === 0) this.recordFrame();
  }

  /**
   * Trajetória prevista da bola (3 s). A física é determinística, por isso, se ninguém tocou na bola,
   * a previsão anterior continua válida: avança-se um passo em vez de a recalcular.
   */
  updatePrediction() {
    const b = this.ball, p0 = this.pred[0];
    if (p0 && p0.x === b.x && p0.y === b.y && p0.z === b.z && p0.vx === b.vx && p0.vy === b.vy && p0.vz === b.vz) {
      this.pred.shift();
      const last = this.pred[this.pred.length - 1] ?? b;
      this.pred.push(...predict(last, this.env, 0.1, 0.1));
    } else this.pred = predict(b, this.env, 3, 0.1);
  }

  // ───────────── movimento ─────────────
  movePlayers(dt: number) {
    const live = this.phase === 'live';
    for (const p of this.players) {
      if (p.status === 'bench' || (p.status === 'off' && p.vx === 0 && p.vy === 0)) continue;
      const dx = p.tx - p.x, dy = p.ty - p.y;
      const d = hyp(dx, dy);
      const fat = (0.8 + 0.2 * p.stamina) * (this.injured.has(p) ? 0.6 : 1);
      const vmax = p.vmax * fat * (p === this.owner ? 0.86 + 0.08 * n(p.def.attrs.drible) : 1) * (this.env.rain > 2 ? 0.97 : 1);
      const want = clamp(p.want, 0, 1) * vmax;
      let dvx = 0, dvy = 0;
      if (d > 0.05) {
        const sp = Math.min(want, Math.sqrt(2 * p.acc * d) * 0.95);
        dvx = (dx / d) * sp - p.vx; dvy = (dy / d) * sp - p.vy;
      } else { dvx = -p.vx; dvy = -p.vy; }
      const speed = hyp(p.vx, p.vy);
      const turnPenalty = 1 - 0.35 * (speed / (p.vmax + 0.01)) * (1 - 0.5 * n(p.def.attrs.agilidade));
      const amax = p.acc * turnPenalty * dt;
      const dv = hyp(dvx, dvy);
      if (dv > amax) { dvx *= amax / dv; dvy *= amax / dv; }
      p.vx += dvx; p.vy += dvy;
      p.x += p.vx * dt; p.y += p.vy * dt;
      // Fadiga (só conta esforço; recupera parado).
      const effort = hyp(p.vx, p.vy) / p.vmax;
      const res = n(p.def.attrs.resistencia);
      const heat = this.setup.weather.covered ? 1 : 1 + Math.max(0, this.setup.weather.tempC - 26) * 0.04 * (this.setup.weather.humidity / 70);
      if (live || this.phase === 'setup') p.stamina -= dt * (0.00004 + 0.0011 * effort ** 3) * (1.55 - res) * heat;
      if (effort < 0.3) p.stamina += dt * 0.00035;
      p.stamina = clamp(p.stamina, 0.3, 1);
      if (p.status === 'leaving' && d < 0.6) { p.status = 'off'; p.vx = 0; p.vy = 0; }
    }
    // Separação simples entre corpos em campo (jogadores e árbitro).
    const bodies = this.players.filter((p) => p.status === 'pitch');
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i], b = bodies[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0 && d2 < 0.49) {
          const d = Math.sqrt(d2);
          const push = (0.7 - d) / 2;
          a.x -= (dx / d) * push; a.y -= (dy / d) * push;
          b.x += (dx / d) * push; b.y += (dy / d) * push;
        }
      }
      const r = this.ref();
      const a = bodies[i];
      const dx = r.x - a.x, dy = r.y - a.y, d = hyp(dx, dy);
      if (d > 0 && d < 0.8) { r.x += (dx / d) * (0.8 - d); r.y += (dy / d) * (0.8 - d); }
    }
  }

  // ───────────── bola ─────────────
  updateBall(dt: number) {
    const b = this.ball;
    if (this.owner) {
      const p = this.owner;
      const sp = hyp(p.vx, p.vy);
      const fx = sp > 0.3 ? p.vx / sp : (this.attacksPlusX[p.side] ? 1 : -1);
      const fy = sp > 0.3 ? p.vy / sp : 0;
      b.x = p.x + fx * 0.45; b.y = p.y + fy * 0.45; b.z = R; b.vx = p.vx; b.vy = p.vy; b.vz = 0;
      // Quem conduz a bola não a deixa sair de propósito.
      if (b.y < 0.3 || b.y > this.W - 0.3) { b.y = clamp(b.y, 0.3, this.W - 0.3); p.y = clamp(p.y, 0.5, this.W - 0.5); p.vy = 0; }
      if (b.x < 0.3 || b.x > this.L - 0.3) { b.x = clamp(b.x, 0.3, this.L - 0.3); p.x = clamp(p.x, 0.5, this.L - 0.5); p.vx = 0; }
      return;
    }
    const sub = dt / TUNING.ballSubsteps;
    for (let s = 0; s < TUNING.ballSubsteps; s++) {
      const px = b.x, py = b.y;
      const wasAir = airborne(b);
      stepBall(b, this.env, sub);
      if (this.lineoutAwaitBounce && wasAir && !airborne(b)) this.lineoutAwaitBounce = false;
      if (this.lineoutAwaitBounce && b.vz > 0 && b.z < 0.3) this.lineoutAwaitBounce = false;
      OFF.ballHitsReferee(this);
      if (this.checkGoalPlane(px, py)) return;
      if (this.checkBounds(b.x, b.y)) return;
      if (AI.touchCheck(this)) return;
    }
  }

  /** Bola fora pelas linhas laterais ou de golo (sem ser golo). */
  checkBounds(x: number, y: number): boolean {
    const last = this.lastTouch();
    if (y < -R || y > this.W + R) {
      const side: Side = last ? ((1 - last.side) as Side) : 0;
      this.event('fora_lateral', { side });
      this.stopPlay('throw_in', side, clamp(x, 1, this.L - 1), y < 0 ? 0 : this.W);
      return true;
    }
    if (x < -R || x > this.L + R) {
      const goalX = x < 0 ? 0 : this.L;
      const defending: Side = this.ownGoalX(0) === goalX ? 0 : 1;
      if (last && last.side === defending) {
        this.stats[(1 - defending) as Side].corners++;
        this.event('canto', { side: (1 - defending) as Side });
        this.stopPlay('corner', (1 - defending) as Side, goalX, y < this.W / 2 ? 0.5 : this.W - 0.5);
      } else {
        this.event('pontape_de_baliza', { side: defending });
        this.stopPlay('goal_kick', defending, goalX === 0 ? 6 : this.L - 6, this.W / 2);
      }
      return true;
    }
    return false;
  }

  /** Postes, barra e golo quando o centro da bola cruza o plano da linha de golo. */
  checkGoalPlane(px: number, py: number): boolean {
    const b = this.ball;
    const L = this.L, cy = this.W / 2, half = this.laws.goalW / 2, bar = this.laws.barH;
    for (const gx of [0, L]) {
      const crossed = (px < gx && b.x >= gx) || (px > gx && b.x <= gx);
      if (!crossed) continue;
      const f = (gx - px) / (b.x - px || 1e-9);
      const y = py + (b.y - py) * f;
      const z = b.z;
      const off = Math.abs(y - cy);
      const inward = gx === 0 ? 1 : -1;
      // Postes (só existem fisicamente até 7 m).
      if (Math.abs(off - half) < R + 0.06 && z < this.laws.postH) {
        b.x = gx + inward * 0.12; b.vx = inward * Math.abs(b.vx) * 0.55; b.vy += (y > cy ? 1 : -1) * Math.abs(b.vx) * 0.3;
        this.event('poste');
        return false;
      }
      if (off < half && Math.abs(z - bar) < R + 0.06) {
        b.x = gx + inward * 0.12; b.vx = inward * Math.abs(b.vx) * 0.5; b.vz = (z > bar ? 1 : -1) * Math.abs(b.vz) * 0.5 + (z > bar ? 1 : -1);
        this.event('barra');
        return false;
      }
      if (off < half - R && (z + R < bar || z - R > bar)) {
        const kind: GoalKind = z + R < bar ? 'baixa' : 'alta';
        this.goalScored(gx, kind, y, z);
        return true;
      }
    }
    return false;
  }

  lastTouch(): TouchRec | undefined { return this.history[this.history.length - 1]; }

  // ───────────── toques e chutos ─────────────
  registerTouch(p: PlayerState, part: BodyPart, kind: TouchKind, deliberate: boolean, setPiece: RestartType | null = null) {
    // Passe certo: o toque seguinte a um passe é de um colega (de pé ou de cabeça).
    const prev = this.history[this.history.length - 1];
    if (prev && prev.kind === 'pass' && !prev.counted && prev.pid !== p.def.id) { const k = prev.side === p.side ? 'colega' : 'adversario:' + (kind) + ':' + (this.ball.z > 1.5 ? 'alto' : 'baixo'); PASSDBG[k] = (PASSDBG[k] ?? 0) + 1; const pp = (this as any).lastPassP; if (pp != null && prev.part === 'pe') { const b = Math.min(9, Math.floor(pp * 10)); const key = 'P' + b; PASSDBG[key + (prev.side === p.side ? 'ok' : 'ko')] = (PASSDBG[key + (prev.side === p.side ? 'ok' : 'ko')] ?? 0) + 1;
      const lf = (this as any).lastPassFrom;
      if (pp > 0.8 && prev.side !== p.side && lf) {
        const L = Math.hypot(lf.tx - lf.x, lf.ty - lf.y) || 1;
        const t = ((this.ball.x - lf.x) * (lf.tx - lf.x) + (this.ball.y - lf.y) * (lf.ty - lf.y)) / (L * L);
        const off = Math.abs((this.ball.x - lf.x) * (lf.ty - lf.y) - (this.ball.y - lf.y) * (lf.tx - lf.x)) / L;
        const rd = lf.recv ? Math.hypot(lf.recv.x - this.ball.x, lf.recv.y - this.ball.y) : -1;
        const k2 = `F t=${t < 0.5 ? '<0.5' : t < 0.9 ? '0.5-0.9' : t < 1.2 ? '0.9-1.2' : '>1.2'} desvio=${off < 2 ? '<2' : off < 5 ? '2-5' : '>5'} recetor=${rd < 2 ? '<2' : rd < 6 ? '2-6' : '>6'}`;
        PASSDBG[k2] = (PASSDBG[k2] ?? 0) + 1;
      } } }
    if (prev && prev.kind === 'pass' && prev.side === p.side && prev.pid !== p.def.id && !prev.counted) {
      prev.counted = true;
      const passer = this.players.find((q) => q.def.id === prev.pid);
      if (passer) passer.stats.passesOk++;
      this.stats[p.side].passesOk++;
    }
    const rec: TouchRec = {
      pid: p.def.id, side: p.side, part, kind, deliberate,
      x: this.ball.x, y: this.ball.y, z: this.ball.z, v: Math.round(hyp3(this.ball.vx, this.ball.vy, this.ball.vz) * 10) / 10, t: this.t,
      distToGoal: this.distToGoal(p.side, this.ball.x), setPiece,
    };
    this.history.push(rec);
    if (this.learn && deliberate) this.learn.touch.push([this.t, p.side]);
    if (this.history.length > 12) this.history.shift();
    p.stats.touches++;
    if (this.takerLock && this.takerLock !== p) this.takerLock = null;
    // Fora de jogo: o jogador recebe a bola de um passe de um colega.
    if (deliberate || kind === 'control') OFF.offsideOnTouch(this, p);
    if (deliberate && p.side !== this.attack?.side) this.attack = { side: p.side, offside: null };
    if (!this.attack) this.attack = { side: p.side, offside: null };
  }

  /** Remata, passa ou cruza: liberta a bola com uma velocidade. */
  release(p: PlayerState, v: { vx: number; vy: number; vz: number }, part: BodyPart, kind: TouchKind, setPiece: RestartType | null = null) {
    this.owner = null;
    p.dribbleTo = null;
    if (part === 'cabeca') this.ball.z = Math.max(this.ball.z, 1.6);
    this.ball.vx = v.vx; this.ball.vy = v.vy; this.ball.vz = v.vz;
    if (this.ball.z <= R && v.vz > 0) this.ball.z = R + 0.01;
    this.registerTouch(p, part, kind, true, setPiece);
    p.lockUntil = this.t + 0.35;
    const offsideExempt = setPiece === 'corner' || setPiece === 'goal_kick' || setPiece === 'throw_in';
    this.offsideSnap = offsideExempt ? null : OFF.offsideSnapshot(this, p.side);
    if (kind === 'pass') { p.stats.passes++; this.stats[p.side].passes++; }
    if (kind === 'cross') this.stats[p.side].crosses++;
    if (kind === 'shot') { p.stats.shots++; this.stats[p.side].shots++; if (part === 'pe') this.stats[p.side].shotsHigh++; }
    if (part === 'cabeca') { p.stats.headers++; this.stats[p.side].headers++; }
  }

  giveBall(p: PlayerState, part: BodyPart, kind: TouchKind = 'control') {
    this.owner = p;
    this.ball.vz = 0; this.ball.z = R;
    this.registerTouch(p, part, kind, true);
    p.nextDecision = this.t + 0.2 + (1 - n(p.def.attrs.controlo)) * 0.35;
  }

  // ───────────── paragens e recomeços ─────────────
  stopPlay(type: RestartType, side: Side, x: number, y: number, opts: { note?: string } = {}) {
    this.owner = null;
    this.offsideSnap = null;
    this.attack = null;
    if (this.clock >= this.periodLength() && type !== 'penalty') { this.endPeriod(); return; }
    this.atStoppage();
    if (this.phase === 'end') return;
    this.setupRestart(type, side, x, y, { note: opts.note });
  }

  /** O que só acontece com o jogo parado: cartões pendentes, substituições, regresso de suspensos. */
  atStoppage() {
    for (const c of this.pendingCards.splice(0)) this.showCard(c.p, c.severity, c.reason);
    // Lei 3.2: o jogo não continua com menos de 7 jogadores em campo.
    for (const side of [0, 1] as Side[]) {
      const count = this.players.filter((p) => p.side === side && (p.status === 'pitch' || p.status === 'sinbin')).length;
      if (count < this.laws.minPlayers) { this.event('jogo_interrompido', { side, data: { players: count } }); this.finish(); return; }
    }
    for (const p of this.players) {
      if (p.status === 'sinbin' && p.sinbinLeft <= 0) {
        p.status = 'pitch'; this.rosterChanged();
        p.x = this.L / 2; p.y = -0.5;
        this.event('regresso_azul', { side: p.side, pid: p.def.id });
      }
    }
    AI.coachSubstitutions(this);
  }

  setupRestart(type: RestartType, side: Side, x: number, y: number, o: { minWait?: number; maxWait?: number; note?: string } = {}) {
    const waits: Record<RestartType, [number, number]> = {
      kickoff: [2, 25], throw_in: [3, 22], corner: [6, 25], goal_kick: [4, 18], free_kick: [5, 25], penalty: [8, 40], drop_ball: [2, 10],
    };
    const [mn, mx] = waits[type];
    this.restart = { type, side, x, y, taker: null, createdAt: this.t, minWait: o.minWait ?? mn, maxWait: o.maxWait ?? mx, note: o.note };
    this.phase = 'setup';
    this.owner = null;
    this.lineoutAwaitBounce = false;
    this.takerLock = null;
    this.ball.vx = this.ball.vy = this.ball.vz = 0;
    AI.chooseTaker(this);
    if (type === 'throw_in') this.stats[side].throwIns++;
  }

  placeBallForRestart() {
    const r = this.restart;
    if (!r) return;
    const b = this.ball;
    const d = dist(b.x, b.y, r.x, r.y);
    if (d > 0.05) {
      // A bola é reposta no local (levada pelo apanha-bolas ou pelo jogador).
      const k = Math.min(1, 0.25 / Math.max(0.1, d / 30));
      b.x += (r.x - b.x) * k; b.y += (r.y - b.y) * k; b.z = R;
    }
  }

  restartReady(): boolean {
    const r = this.restart;
    if (!r) return false;
    const waited = this.t - r.createdAt;
    if (waited >= r.maxWait) return true;
    if (waited < r.minWait) return false;
    if (dist(this.ball.x, this.ball.y, r.x, r.y) > 0.3) return false;
    if (r.taker && dist(r.taker.x, r.taker.y, r.x, r.y) > 1.3) return false;
    return AI.restartConstraintsOk(this);
  }

  endPeriod() {
    this.owner = null;
    const p = this.period;
    this.event('fim_periodo', { data: { period: p, score: [...this.score] } });
    // Eliminatória a duas mãos: conta o agregado (golos da primeira mão do ponto de vista deste jogo).
    const agg = this.setup.aggregate ?? [0, 0];
    const tied = this.score[0] + agg[0] === this.score[1] + agg[1];
    if (p === 1) return this.startBreak(this.laws.halftimeS, () => this.startPeriod(2), 'intervalo');
    if (p === 2) {
      if (this.setup.knockout && tied) return this.startBreak(this.laws.etPauseS, () => { this.coinToss(3); this.startPeriod(3); }, 'pausa_prolongamento');
      return this.finish();
    }
    if (p === 3) return this.startBreak(5, () => this.startPeriod(4), 'troca_de_campo');
    if (p === 4) {
      if (tied) return this.startBreak(60, () => { AI.penaltyShootout(this); this.finish(); }, 'pausa_penaltis');
      return this.finish();
    }
  }

  startBreak(seconds: number, next: () => void, label: string) {
    this.phase = 'break';
    this.breakUntil = this.t + seconds;
    this.breakNext = next;
    this.restart = null;
    this.event(label, { data: { seconds, publicidade: label === 'intervalo' } });
    if (label === 'intervalo') AI.coachSubstitutions(this, true);
  }

  finish() {
    this.phase = 'end';
    this.event('fim_do_jogo', { data: { score: [...this.score], shootout: this.shootout } });
  }

  // ───────────── golos ─────────────
  goalScored(goalX: number, kind: GoalKind, y: number, z: number) {
    const defending: Side = this.ownGoalX(0) === goalX ? 0 : 1;
    const attacking = (1 - defending) as Side;
    this.goalPlane = { y: Math.round(Math.abs(y - this.W / 2) * 100) / 100, z: Math.round(z * 100) / 100 };
    const truth = evaluateGoal(this.history, defending, kind, this.laws.headZone);
    const offside = this.attack && this.attack.side === attacking ? this.attack.offside : null;
    // Prolongamento imaginário dos postes: acima dos 7 m é uma decisão de julgamento.
    const aboveposts = kind === 'alta' && z > this.laws.postH ? this.laws.goalW / 2 - Math.abs(y - this.W / 2) : null;
    const truthValid = truth.valid && !(offside && !truth.ownGoal);
    const judged = OFF.judgeGoal(this, { truth, truthValid, offside, kind, aboveposts, attacking, defending });
    this.ball.vx = this.ball.vy = this.ball.vz = 0;
    if (kind === 'baixa') { this.ball.x = goalX + (goalX === 0 ? -0.8 : 0.8); this.ball.z = 0.3; }
    this.owner = null;
    const scorerId = truth.decisive?.pid;
    const scorer = this.players.find((p) => p.def.id === scorerId) ?? null;
    const reasonTxt = truthValid ? truth.reason : offside ? 'fora_de_jogo' : truth.reason;
    const award = () => this.awardGoal(attacking, scorer, kind, truth.decisive?.part ?? 'pe', truth.ownGoal, reasonTxt,
      truth.decisive?.distToGoal ?? 0, truth.directFrom);
    if (judged.initialValid) {
      award();
      if (!judged.finalValid) this.pendingReviewOverturn = judged.reviewS;
      return;
    }
    this.event(truthValid ? 'golo_anulado' : 'golo_nao_valido', { side: attacking, pid: scorerId, data: { kind, reason: reasonTxt } });
    if (judged.finalValid) {
      this.startReview(judged.reviewS, () => { this.event('golo_validado_var', { side: attacking, pid: scorerId }); award(); });
      return;
    }
    if (offside && judged.offsideCall) this.stopPlay('free_kick', defending, offside.x, offside.y, { note: 'fora_de_jogo' });
    else this.stopPlay('goal_kick', defending, goalX === 0 ? 6 : this.L - 6, this.W / 2, { note: 'golo_anulado' });
  }

  awardGoal(side: Side, scorer: PlayerState | null, kind: GoalKind, part: BodyPart, ownGoal: boolean, reason: string, distance: number, directFrom: RestartType | null) {
    this.score[side]++;
    const rec: GoalRecord = {
      side, pid: scorer?.def.id ?? '', kind, part, ownGoal, clock: this.clock, period: this.period, t: this.t, reason,
      distance: Math.round(distance * 10) / 10, directFrom,
    };
    // Detalhes para os prémios: velocidade do remate, onde entrou, assistência e jogada individual.
    if (scorer && !ownGoal) {
      const h = this.history;
      let i = h.length - 1;
      while (i >= 0 && h[i].pid !== scorer.def.id) i--;
      if (i >= 0) {
        rec.speed = h[i].v;
        let j = i, solo = 0;
        while (j >= 0 && h[j].pid === scorer.def.id) { solo++; j--; }
        rec.solo = solo;
        const prev = j >= 0 ? h[j] : null;
        if (prev && prev.side === side && (prev.kind === 'pass' || prev.kind === 'cross' || prev.kind === 'header')) {
          rec.assist = { pid: prev.pid, kind: prev.kind };
          const ap = this.players.find((q) => q.def.id === prev.pid);
          if (ap) ap.stats.assists++;
        }
      }
      if (this.goalPlane) { rec.goalY = this.goalPlane.y; rec.goalZ = this.goalPlane.z; }
    }
    // Um corte na linha que não evitou o golo não conta como defesa.
    const lastSave = this.lineSaves[this.lineSaves.length - 1];
    if (lastSave && lastSave.side !== side && this.t - lastSave.t < 2.5) {
      this.lineSaves.pop();
      const sp = this.players.find((q) => q.def.id === lastSave.pid);
      if (sp) sp.stats.lineSaves--;
    }
    this.goals.push(rec);
    if (this.learn) this.learn.goal.push([this.t, side]);
    if (scorer && !ownGoal) scorer.stats.goals++;
    this.event('golo', { side, pid: scorer?.def.id, data: { kind, part, ownGoal, reason, distance: rec.distance, score: [...this.score] } });
    this.phase = 'celebration';
    this.celebration = { start: this.t, side, scorer: ownGoal ? null : scorer, checked: false, reviewAt: null, goalIndex: this.goals.length - 1 };
    AI.startCelebration(this);
  }
  /** >0 se o VAR vai anular o golo validado (duração da revisão). */
  pendingReviewOverturn = 0;

  celebrationTick() {
    const c = this.celebration!;
    const el = this.t - c.start;
    if (!c.checked && el >= this.laws.celebrationS) {
      c.checked = true;
      for (const p of this.onPitch()) {
        // Lei 7.3: ao fim do tempo de festejo, quem não está no seu meio-campo leva amarelo.
        const inOwnHalf = this.u(p.side, p.x) <= this.L / 2 + 0.5;
        if (!inOwnHalf || p.celebrateUntil > this.t) {
          this.decision('festejo', 'ref', 'amarelo', 'amarelo', false, { side: p.side, pid: p.def.id });
          this.event('festejo_excedido', { side: p.side, pid: p.def.id });
          this.showCard(p, 1, 'festejo');
        }
      }
    }
    if (this.pendingReviewOverturn > 0 && el >= 8) {
      const dur = this.pendingReviewOverturn;
      this.pendingReviewOverturn = 0;
      const g = this.goals[c.goalIndex];
      this.startReview(dur, () => {
        this.score[g.side]--;
        this.goals.splice(c.goalIndex, 1);
        const sc = this.players.find((p) => p.def.id === g.pid);
        if (sc && !g.ownGoal) sc.stats.goals--;
        this.event('golo_anulado_var', { side: g.side, pid: g.pid, data: { reason: g.reason } });
        const defending = (1 - g.side) as Side;
        this.stopPlay('goal_kick', defending, this.ownGoalX(defending) === 0 ? 6 : this.L - 6, this.W / 2, { note: 'var' });
      });
      return;
    }
    const celebrating = this.onPitch().some((p) => p.celebrateUntil > this.t);
    if (el >= 4 && !celebrating && AI.kickoffPositionsOk(this, (1 - c.side) as Side)) {
      this.celebration = null;
      const conceding = (1 - c.side) as Side;
      if (this.clock >= this.periodLength()) { this.endPeriod(); return; }
      this.atStoppage();
      if (this.phase === 'end') return;
      this.setupRestart('kickoff', conceding, this.L / 2, this.W / 2, { minWait: 0.5 });
    } else if (el > this.laws.celebrationS + 30) {
      this.celebration = null;
      this.atStoppage();
      if (this.phase === 'end') return;
      this.setupRestart('kickoff', (1 - c.side) as Side, this.L / 2, this.W / 2, { minWait: 0.5 });
    }
  }

  // ───────────── VAR: revisão no monitor ─────────────
  startReview(watchS: number, onDone: () => void) {
    this.phase = 'review';
    this.owner = null;
    this.review = { until: Infinity, atMonitor: false, watchS, onDone };
    this.event('var_revisao', { data: { seconds: Math.round(watchS) } });
  }

  reviewTick() {
    const rv = this.review!;
    const r = this.ref();
    const m = this.monitorSpot();
    if (!rv.atMonitor && dist(r.x, r.y, m.x, m.y) < 1) { rv.atMonitor = true; rv.until = this.t + rv.watchS; }
    if (rv.atMonitor && this.t >= rv.until) {
      this.review = null;
      this.phase = 'setup';
      rv.onDone();
    }
  }

  // ───────────── disciplina ─────────────
  showCard(p: PlayerState, severity: 1 | 2 | 3, reason: string) {
    if (p.status === 'off' || p.status === 'leaving') return;
    let color: 'amarelo' | 'azul' | 'vermelho' = severity === 1 ? 'amarelo' : severity === 2 ? 'azul' : 'vermelho';
    if (color === 'amarelo') { p.yellow++; if (p.yellow >= 2) color = 'vermelho'; }
    else if (color === 'azul') { p.blue++; if (p.blue >= 2) color = 'vermelho'; }
    this.event('cartao', { side: p.side, pid: p.def.id, data: { color, reason, second: color === 'vermelho' && severity < 3 } });
    if (color === 'azul') {
      if (this.owner === p) this.owner = null;
      p.status = 'sinbin'; this.rosterChanged();
      p.sinbinLeft = this.laws.blueS;
    } else if (color === 'vermelho') {
      if (this.owner === p) this.owner = null;
      p.status = 'leaving'; this.rosterChanged();
      const s = this.benchSpot(p.side, 10);
      p.tx = s.x; p.ty = s.y;
    }
  }

  /** Falta assinalada pelo árbitro: livre ou penálti, mais o cartão. */
  awardFoul(inc: Incident, perceivedSeverity: number, advantage: boolean) {
    const victimSide = (1 - inc.offender.side) as Side;
    this.stats[inc.offender.side].fouls++;
    inc.offender.stats.fouls++;
    const card = perceivedSeverity as 0 | 1 | 2 | 3;
    if (advantage) {
      if (card > 0) this.pendingCards.push({ p: inc.offender, severity: card as 1 | 2 | 3, reason: inc.kind, truthSeverity: inc.severity });
      this.event('vantagem', { side: victimSide, pid: inc.victim?.def.id });
      return;
    }
    const penalty = inc.inBox;
    this.event(penalty ? 'penalti' : 'falta', { side: victimSide, pid: inc.offender.def.id, data: { kind: inc.kind, x: Math.round(inc.x), y: Math.round(inc.y) } });
    if (card > 0) this.pendingCards.push({ p: inc.offender, severity: card as 1 | 2 | 3, reason: inc.kind, truthSeverity: inc.severity });
    if (penalty) {
      // O marcador escolhe um ponto da linha de terço do adversário.
      const px = this.xOf(victimSide, this.L - this.laws.headZone);
      this.stopPlay('penalty', victimSide, px, AI.penaltyY(this, victimSide));
    } else {
      this.stopPlay('free_kick', victimSide, clamp(inc.x, 0.5, this.L - 0.5), clamp(inc.y, 0.5, this.W - 0.5));
    }
  }

  // ───────────── resultado ─────────────
  recordFrame() {
    const tr = this.tracking!;
    const q = (v: number) => Math.round(v * 10);
    const f: number[] = [q(this.ball.x), q(this.ball.y), q(this.ball.z)];
    for (const p of this.players) f.push(q(p.x), q(p.y));
    for (const o of this.officials) f.push(q(o.x), q(o.y));
    tr.frames.push(f);
    const phaseCode = { setup: 0, live: 1, celebration: 2, review: 3, break: 4, end: 5 }[this.phase];
    tr.meta.push([Math.round(this.clock * 10), this.period, this.score[0], this.score[1], phaseCode]);
  }

  result(): MatchResult {
    const cards = { yellow: [0, 0] as [number, number], blue: [0, 0] as [number, number], red: [0, 0] as [number, number] };
    for (const e of this.events) if (e.type === 'cartao' && e.side !== undefined) {
      const c = e.data!.color as string;
      if (c === 'amarelo') cards.yellow[e.side]++; else if (c === 'azul') cards.blue[e.side]++; else cards.red[e.side]++;
    }
    return {
      seed: String(this.setup.seed), home: this.setup.home.name, away: this.setup.away.name,
      score: [...this.score] as [number, number], shootout: this.shootout,
      goals: this.goals, events: this.events, decisions: this.decisions, stats: this.stats, cards,
      lineSaves: this.lineSaves.map(({ t: _t, ...s }) => s),
      players: this.players.filter((p) => p.stats.seconds > 0).map((p) => ({ pid: p.def.id, side: p.side, pos: p.def.pos, stats: { ...p.stats, seconds: Math.round(p.stats.seconds) } })),
      realSeconds: Math.round(this.t), usefulSeconds: Math.round(this.usefulTotal),
      learn: this.learn ?? undefined,
      tracking: this.tracking ?? undefined,
    };
  }

  inShootingZone(side: Side, x: number) { return inShootingZone(this.distToGoal(side, x), this.laws.headZone); }
}

export function simulateMatch(setup: MatchSetup, laws: LawParams): MatchResult {
  return new Match(setup, laws).run();
}
