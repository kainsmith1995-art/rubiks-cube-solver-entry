import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SEARCH_NODES = 3_000_000;

initTables();
for (const id of readdirSync(INPUT_DIR).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(INPUT_DIR, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let result = solve(cube, { maxLength: 22, nodes: SEARCH_NODES, first: false });
  if (result.moves === null) result = solve(cube, { maxLength: 22, first: true });
  mkdirSync(join(OUTPUT_DIR, id), { recursive: true });
  writeFileSync(join(OUTPUT_DIR, id, 'solution.txt'), (result.moves ?? []).map(moveName).join(' ') + '\n');
}
