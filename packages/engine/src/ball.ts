import { hyp, hyp3 } from './math';
import { TUNING } from './params';

export interface Ball { x: number; y: number; z: number; vx: number; vy: number; vz: number; }
export interface BallEnv { windX: number; windY: number; rain: number; }

const G = 9.81;
const R = TUNING.ballRadius;

export function airborne(b: Ball): boolean { return b.z > R + 0.005 || b.vz > 0.05; }

/** Avança a bola dt segundos (um subpasso). */
export function stepBall(b: Ball, env: BallEnv, dt: number): void {
  if (airborne(b)) {
    const rx = b.vx - env.windX, ry = b.vy - env.windY, rz = b.vz;
    const k = TUNING.dragC * (1 + 0.04 * env.rain) * hyp3(rx, ry, rz);
    b.vx -= k * rx * dt;
    b.vy -= k * ry * dt;
    b.vz -= (G + k * rz) * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    if (b.z < R) {
      b.z = R;
      if (b.vz < -1.5) {
        b.vz = -b.vz * TUNING.restitution * (1 - 0.05 * env.rain);
        const keep = TUNING.bounceKeep + 0.03 * env.rain;
        b.vx *= keep; b.vy *= keep;
      } else b.vz = 0;
    }
  } else {
    b.z = R; b.vz = 0;
    const sp = hyp(b.vx, b.vy);
    if (sp > 0) {
      const dec = TUNING.rollDecel * (1 - 0.06 * env.rain) + TUNING.rollDrag * sp;
      const ns = Math.max(0, sp - dec * dt);
      b.vx *= ns / sp; b.vy *= ns / sp;
    }
    b.x += b.vx * dt; b.y += b.vy * dt;
  }
}

/** Trajetória prevista (sem jogadores), amostrada a cada `every` segundos. */
export function predict(b0: Ball, env: BallEnv, seconds: number, every = 0.1): Ball[] {
  const b = { ...b0 };
  const out: Ball[] = [];
  const sub = 0.02;
  const steps = Math.round(every / sub);
  for (let t = 0; t < seconds; t += every) {
    for (let i = 0; i < steps; i++) stepBall(b, env, sub);
    out.push({ ...b });
  }
  return out;
}

/**
 * Simula uma bola lançada de (x0,y0,z0) e devolve a altura e o desvio lateral quando
 * atinge a distância horizontal D na direção (ux,uy). null se cair antes.
 */
function flyTo(x0: number, y0: number, z0: number, ux: number, uy: number, D: number, speed: number, elev: number, azOff: number, env: BallEnv) {
  const c = Math.cos(elev), s = Math.sin(elev);
  const ca = Math.cos(azOff), sa = Math.sin(azOff);
  const dx = ux * ca - uy * sa, dy = ux * sa + uy * ca;
  const b: Ball = { x: x0, y: y0, z: Math.max(z0, R), vx: dx * speed * c, vy: dy * speed * c, vz: speed * s };
  const sub = 0.01;
  for (let i = 0; i < 1500; i++) {
    const px = b.x, py = b.y, pz = b.z;
    stepBall(b, env, sub);
    const along = (b.x - x0) * ux + (b.y - y0) * uy;
    if (along >= D) {
      const alongP = (px - x0) * ux + (py - y0) * uy;
      const f = (D - alongP) / Math.max(1e-6, along - alongP);
      const z = pz + (b.z - pz) * f;
      const lx = px + (b.x - px) * f - (x0 + ux * D), ly = py + (b.y - py) * f - (y0 + uy * D);
      return { z, lateral: lx * -uy + ly * ux, t: (i + f) * sub, vz: b.vz };
    }
    if (!airborne(b) && hyp(b.vx, b.vy) < 0.5) return null;
  }
  return null;
}

export interface KickSolution { speed: number; elev: number; az: number; t: number; }

/**
 * Velocidade e elevação para a bola chegar ao ponto (tx,ty) à altura tz.
 * Corrige o azimute para o vento. Devolve null se for impossível com maxSpeed.
 */
export function solveKick(x0: number, y0: number, z0: number, tx: number, ty: number, tz: number, env: BallEnv, maxSpeed: number,
  elevs: number[] = [0.2, 0.28, 0.36, 0.45, 0.55, 0.65]): KickSolution | null {
  const D = hyp(tx - x0, ty - y0);
  if (D < 0.5) return null;
  const ux = (tx - x0) / D, uy = (ty - y0) / D;
  let best: KickSolution | null = null;
  for (const elev of elevs) {
    let az = 0;
    let sol: KickSolution | null = null;
    for (let pass = 0; pass < 3; pass++) {
      let lo = 2, hi = maxSpeed;
      const top = flyTo(x0, y0, z0, ux, uy, D, hi, elev, az, env);
      if (!top || top.z < tz) { sol = null; break; }
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        const r = flyTo(x0, y0, z0, ux, uy, D, mid, elev, az, env);
        if (!r || r.z < tz) lo = mid; else hi = mid;
      }
      const r = flyTo(x0, y0, z0, ux, uy, D, hi, elev, az, env);
      if (!r) { sol = null; break; }
      sol = { speed: hi, elev, az, t: r.t };
      if (Math.abs(r.lateral) < 0.15) break;
      az -= Math.atan2(r.lateral, D);
    }
    if (sol && (!best || sol.speed < best.speed)) best = sol;
  }
  return best;
}

/** Converte uma solução num vetor velocidade, com erros (radianos e fração de velocidade). */
export function kickVelocity(x0: number, y0: number, tx: number, ty: number, sol: KickSolution, yawErr = 0, elevErr = 0, speedErr = 0) {
  const base = Math.atan2(ty - y0, tx - x0) + sol.az + yawErr;
  const e = sol.elev + elevErr;
  const s = sol.speed * (1 + speedErr);
  return { vx: Math.cos(base) * Math.cos(e) * s, vy: Math.sin(base) * Math.cos(e) * s, vz: Math.sin(e) * s };
}

const reqCache = new Map<number, number>();
/** Velocidade mínima (sem vento) para chegar à baliza alta a 3,2 m de altura, a D metros. */
export function requiredShotSpeed(D: number): number {
  const key = Math.round(D);
  const hit = reqCache.get(key);
  if (hit !== undefined) return hit;
  const sol = solveKick(0, 0, R, key, 0, 3.2, { windX: 0, windY: 0, rain: 0 }, 60, [0.25, 0.35, 0.45, 0.55]);
  const v = sol ? sol.speed : 99;
  reqCache.set(key, v);
  return v;
}
