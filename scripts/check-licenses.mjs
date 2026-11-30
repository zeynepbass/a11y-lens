import { createRequire } from 'node:module';
import { promisify } from 'node:util';
import { readFileSync } from 'node:fs';

const checker = createRequire(import.meta.url)('license-checker-rseidelsohn');
const collect = promisify(checker.init.bind(checker));
const policy = JSON.parse(readFileSync('scripts/license-policy.json', 'utf8'));
const workspaces = [
  '.',
  'apps/web',
  'apps/extension',
  'apps/fixtures',
  'packages/core',
  'packages/scanner',
  'packages/ui',
  'packages/cli',
];
const allowed = new Set(policy.allowed);

const isAllowed = (license) => {
  const expression = String(license).replace(/[()]/g, '').replace(/\*$/, '');
  if (expression.includes(' OR ')) {
    return expression.split(' OR ').some((part) => allowed.has(part.trim()));
  }
  return expression.split(' AND ').every((part) => allowed.has(part.trim()));
};

const nameOf = (identifier) => identifier.slice(0, identifier.lastIndexOf('@'));

const inspect = async (start, production) => {
  const packages = await collect({ start, production, excludePrivatePackages: true });
  return Object.entries(packages)
    .filter(([, details]) => !isAllowed(details.licenses))
    .filter(([id]) => production || !(nameOf(id) in policy.developmentOnlyExceptions))
    .map(
      ([id, details]) =>
        `${start} ${production ? 'production' : 'development'} ${id} ${details.licenses}`,
    );
};

const violations = [];
for (const workspace of workspaces) {
  violations.push(...(await inspect(workspace, true)), ...(await inspect(workspace, false)));
}

if (violations.length > 0) {
  process.stderr.write(`${[...new Set(violations)].join('\n')}\n`);
  process.exit(1);
}

process.stdout.write(`check-licenses: ${workspaces.length} workspaces comply\n`);
