import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const threshold = 95;
const port = Number(process.env.SELF_AUDIT_PORT ?? 3400);
const origin = `http://localhost:${port}`;
const pages = ['/', '/en', '/history', '/method', '/report', '/compare'];
const cli = join('packages', 'cli', 'dist', 'index.js');
const badgePath = join('docs', 'badges', 'self-audit.json');

const start = () =>
  spawn('pnpm', ['--filter', '@a11y-lens/web', 'exec', 'next', 'start', '-p', String(port)], {
    stdio: 'ignore',
    detached: true,
  });

const waitUntilReady = async () => {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error('The web application did not start');
};

const audit = (path, extra) =>
  new Promise((resolve) => {
    const name = `${path === '/' ? 'home' : path.slice(1).replace('/', '-')}${extra.length > 0 ? '-dark' : ''}`;
    const file = join('reports', `${name}.json`);
    const child = spawn(
      'node',
      [
        cli,
        `${origin}${path}`,
        '--threshold',
        String(threshold),
        '--format',
        'json',
        '-o',
        file,
        ...extra,
      ],
      { stdio: 'inherit' },
    );
    child.on('exit', (code) => {
      if (code === 2) resolve({ path, score: 0 });
      else resolve({ path, score: JSON.parse(readFileSync(file, 'utf8')).score.value });
    });
  });

mkdirSync('reports', { recursive: true });
const server = start();

try {
  await waitUntilReady();
  const results = [];
  for (const path of pages) {
    results.push(await audit(path, []), await audit(path, ['--dark']));
  }
  const lowest = Math.min(...results.map((result) => result.score));
  process.stdout.write(`Lowest score: ${lowest}\n`);

  const badge = {
    schemaVersion: 1,
    label: 'self-audit',
    message: `${lowest}/100`,
    color: lowest >= threshold ? '1f4fd8' : '8c1212',
  };
  if (process.argv.includes('--write-badge')) {
    mkdirSync(join('docs', 'badges'), { recursive: true });
    writeFileSync(badgePath, `${JSON.stringify(badge, null, 2)}\n`);
  } else if (JSON.parse(readFileSync(badgePath, 'utf8')).message !== badge.message) {
    process.stderr.write('The self-audit badge is outdated\n');
    process.exitCode = 1;
  }
  if (lowest < threshold) process.exitCode = 1;
} finally {
  process.kill(-server.pid);
}
