// Runs the taste guard with the tests: taste/ stays untracked, and no tracked file names
// anything from the local taste/banned.txt (skipped when that list is absent).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

test('taste guard passes', () => {
  const root = path.join(__dirname, '..');
  const result = spawnSync(process.execPath, [path.join(root, 'scripts', 'taste-guard.mjs')], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
});
