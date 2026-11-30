import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagesDirectory = join(root, 'pages');
const target = join(root, 'src', 'bundle.json');

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

const listFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });

if (existsSync(pagesDirectory)) {
  const files = listFiles(pagesDirectory).filter((path) => contentTypes[extname(path)]);
  const bundle = Object.fromEntries(
    files.sort().map((path) => [
      `/${relative(pagesDirectory, path).split('\\').join('/')}`,
      {
        contentType: contentTypes[extname(path)],
        base64: readFileSync(path).toString('base64'),
      },
    ]),
  );
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, JSON.stringify(bundle));
}
