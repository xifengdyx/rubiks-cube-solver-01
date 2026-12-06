import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const maxLength = 22;
const nodesPerInstance = 30_000_000;

initTables();
for (const id of readdirSync(inputDir).filter((name) => /^i\d{3}$/.test(name)).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(inputDir, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const result = solve(cube, { maxLength, nodes: nodesPerInstance });
  if (result.moves === null) throw new Error(`${id} has no solution within fixed search budget`);
  const directory = join(outputDir, id);
  mkdirSync(directory, { recursive: true, mode: 0o755 });
  writeFileSync(join(directory, 'solution.txt'), result.moves.map(moveName).join(' ') + '\n', { mode: 0o644 });
}