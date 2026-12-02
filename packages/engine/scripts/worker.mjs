// Worker em JavaScript simples: carrega o motor em TypeScript através da API do tsx.
import { parentPort, workerData } from 'node:worker_threads';
import { tsImport } from 'tsx/esm/api';

const { simulateMatch } = await tsImport('../src/index.ts', import.meta.url);
parentPort.on('message', (msg) => {
  parentPort.postMessage({ i: msg.i, result: simulateMatch(msg.setup, workerData.laws) });
});
