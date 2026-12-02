/** Simula muitos jogos em paralelo, um por núcleo do processador. */
import { availableParallelism } from 'node:os';
import { Worker } from 'node:worker_threads';
import type { LawParams, MatchResult, MatchSetup } from '../src/index';

export interface Pool { run(setups: MatchSetup[]): Promise<MatchResult[]>; close(): Promise<void>; }

/** Cria um conjunto de workers reutilizável (arrancar um worker custa cerca de 1 s). */
export function createPool(laws: LawParams, threads = availableParallelism()): Pool {
  const workers = Array.from({ length: Math.max(1, threads) }, () => new Worker(new URL('./worker.mjs', import.meta.url), { execArgv: [], workerData: { laws } }));
  return {
    async run(setups) {
      const results: MatchResult[] = new Array(setups.length);
      let next = 0;
      await Promise.all(workers.map((w) => new Promise<void>((resolve, reject) => {
        const onMsg = (msg: { i: number; result: MatchResult }) => { results[msg.i] = msg.result; feed(); };
        const onErr = (e: Error) => { cleanup(); reject(e); };
        const cleanup = () => { w.off('message', onMsg); w.off('error', onErr); };
        const feed = () => {
          if (next >= setups.length) { cleanup(); resolve(); return; }
          const i = next++;
          w.postMessage({ i, setup: setups[i] });
        };
        w.on('message', onMsg); w.on('error', onErr);
        feed();
      })));
      return results;
    },
    async close() { await Promise.all(workers.map((w) => w.terminate())); },
  };
}

export async function simulateMany(setups: MatchSetup[], laws: LawParams, threads = availableParallelism()): Promise<MatchResult[]> {
  const pool = createPool(laws, Math.min(threads, setups.length));
  try { return await pool.run(setups); } finally { await pool.close(); }
}
