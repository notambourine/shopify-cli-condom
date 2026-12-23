import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

type Lock = { version: string; packages: Record<string, { version?: string; integrity?: string; dev?: boolean }> };
export type Decision = { version: string } | { skip: string };

const DEPENDABOT = '49699333+dependabot[bot]@users.noreply.github.com';
const PUBLISHED = [
  'bin', 'src', 'scripts/bundle-platforms.ts', 'tsconfig.json', 'tsconfig.build.json',
  'package.json', 'package-lock.json', 'README.md', 'LICENSE',
];

const parts = (version: string): [number, number, number] => {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) throw new Error(`Not a release version: ${version}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};

const newer = (left: string, right: string): boolean => {
  const [a, b] = [parts(left), parts(right)];
  const index = a.findIndex((part, position) => part !== b[position]);
  return index !== -1 && a[index]! > b[index]!;
};

const bundled = (lock: Lock): string =>
  JSON.stringify(Object.entries(lock.packages)
    .filter(([path, entry]) => path !== '' && !entry.dev)
    .map(([path, entry]) => [path, entry.version, entry.integrity])
    .toSorted());

export function nextVersion(released: string, before: Lock, after: Lock, authors: string[]): Decision {
  if (newer(after.version, released)) return { skip: `${after.version} is waiting for its tag` };
  if (bundled(before) === bundled(after)) return { skip: 'the bundled packages have not changed' };
  // Unreleased work by a person needs a person to choose its version and release it.
  if (authors.some((author) => author !== DEPENDABOT)) return { skip: 'changes not made by Dependabot need a manual release' };
  const [major, minor, patch] = parts(released);
  return { version: `${major}.${minor}.${patch + 1}` };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = resolve(import.meta.dirname, '..');
  const git = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
  const tag = git('tag', '--list', 'v*', '--sort=-version:refname').split('\n')[0];
  if (!tag) throw new Error('No release tag found; fetch the full history');
  const decision = nextVersion(
    tag.slice(1),
    JSON.parse(git('show', `${tag}:package-lock.json`)) as Lock,
    JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8')) as Lock,
    git('log', '--format=%ae', `${tag}..HEAD`, '--', ...PUBLISHED).split('\n').filter(Boolean),
  );
  if ('version' in decision) console.log(decision.version);
  else console.error(`No release: ${decision.skip}`);
}
