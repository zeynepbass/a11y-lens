import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const listFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });

const entries = Object.fromEntries(
  listFiles(dist).map((path) => [
    `a11y-lens-extension/${relative(dist, path).split('\\').join('/')}`,
    new Uint8Array(readFileSync(path)),
  ]),
);

writeFileSync(join(root, 'a11y-lens-extension.zip'), zipSync(entries, { level: 9 }));
process.stdout.write(`${Object.keys(entries).length} dosya paketlendi\n`);
