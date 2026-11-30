import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const path = join('docs', 'badges', 'coverage.json');
const summary = JSON.parse(readFileSync(join('coverage', 'coverage-summary.json'), 'utf8'));
const percentage = Math.floor(summary.total.lines.pct);
const tolerance = 2;

if (process.argv.includes('--write')) {
  mkdirSync(join('docs', 'badges'), { recursive: true });
  const badge = { schemaVersion: 1, label: 'kapsam', message: `%${percentage}`, color: '0d5232' };
  writeFileSync(path, `${JSON.stringify(badge, null, 2)}\n`);
} else {
  const published = Number.parseInt(
    JSON.parse(readFileSync(path, 'utf8')).message.replace('%', ''),
    10,
  );
  if (percentage < published - tolerance) {
    process.stderr.write(`Kapsam %${percentage}, yayımlanan %${published} değerinin altında\n`);
    process.exit(1);
  }
}
