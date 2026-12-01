import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { lawsFromConfig, type LawParams } from './params';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export function loadLaws(): LawParams {
  return lawsFromConfig(JSON.parse(readFileSync(resolve(root, 'config/leis.json'), 'utf8')));
}
export const repoRoot = root;
