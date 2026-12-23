import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextVersion } from '../scripts/next-version.ts';

const dependabot = '49699333+dependabot[bot]@users.noreply.github.com';
const lock = (cli: string, { version = '0.0.4', linter = '1.0.0' } = {}) => ({
  version,
  packages: {
    '': { version },
    'node_modules/@shopify/cli': { version: cli, integrity: `sha512-${cli}` },
    'node_modules/oxlint': { version: linter, integrity: `sha512-${linter}`, dev: true },
  },
});

test('a Dependabot bump to a bundled package releases the next patch', () => {
  assert.deepEqual(nextVersion('0.0.4', lock('5.2.6'), lock('5.2.9'), [dependabot]), { version: '0.0.5' });
  // The version on main trails npm after an automatic release.
  assert.deepEqual(nextVersion('0.0.9', lock('5.2.6'), lock('5.2.9'), [dependabot]), { version: '0.0.10' });
});

test('development bumps, unreleased work by a person, and untagged releases do not publish', () => {
  assert.ok('skip' in nextVersion('0.0.4', lock('5.2.6'), lock('5.2.6', { linter: '1.1.0' }), [dependabot]));
  assert.ok('skip' in nextVersion('0.0.4', lock('5.2.6'), lock('5.2.9'), [dependabot, 'person@example.com']));
  assert.ok('skip' in nextVersion('0.0.4', lock('5.2.6'), lock('5.2.9', { version: '0.1.0' }), [dependabot]));
});
