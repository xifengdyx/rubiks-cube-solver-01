import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, moveName } from '../cube.mjs';
import { initTables, solve } from '../twophase.mjs';

test('solves a legal scramble within the fixed work budget', () => {
  initTables();
  const scrambled = new Cube().apply([0, 4, 8, 10, 15, 3, 12, 1, 5, 7, 16, 9]);
  const result = solve(scrambled, { maxLength: 22, nodes: 10_000_000 });
  assert.ok(result.moves, `no solution after ${result.nodes} nodes`);
  assert.ok(scrambled.clone().apply(result.moves).isSolved());
  assert.ok(result.moves.every((m) => /^[URFDLB](?:2|')?$/.test(moveName(m))));
});

test('solved cube returns an empty solution deterministically', () => {
  initTables();
  const a = solve(new Cube(), { maxLength: 22, nodes: 1000 });
  const b = solve(new Cube(), { maxLength: 22, nodes: 1000 });
  assert.deepEqual(a, { moves: [], nodes: 2 });
  assert.deepEqual(a, b);
});