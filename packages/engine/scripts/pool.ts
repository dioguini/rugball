/** Simula muitos jogos em paralelo, um por núcleo do processador. */
import { availableParallelism } from 'node:os';
import { Worker } from 'node:worker_threads';
import type { LawParams, MatchResult, MatchSetup } from '../src/index';

export async function simulateMany(setups: MatchSetup[], laws: LawParams, threads = availableParallelism(),
  onResult?: (r: MatchResult, i: number) => void): Promise<MatchResult[]> {
  const results: MatchResult[] = new Array(setups.length);
  let next = 0;
  const n = Math.max(1, Math.min(threads, setups.length));
  await Promise.all(Array.from({ length: n }, () => new Promise<void>((resolve, reject) => {
    const w = new Worker(new URL('./worker.mjs', import.meta.url), { execArgv: [], workerData: { laws } });
    const feed = () => {
      if (next >= setups.length) { w.terminate().then(() => resolve()); return; }
      const i = next++;
      w.postMessage({ i, setup: setups[i] });
    };
    w.on('message', (msg: { i: number; result: MatchResult }) => { results[msg.i] = msg.result; onResult?.(msg.result, msg.i); feed(); });
    w.on('error', reject);
    feed();
  })));
  return results;
}
