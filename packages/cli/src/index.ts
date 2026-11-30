import { writeFile } from 'node:fs/promises';
import { scan } from '@a11y-lens/scanner';
import packageInfo from '../package.json';
import { runCli } from './run';

process.exitCode = await runCli(process.argv.slice(2), {
  version: packageInfo.version,
  scan,
  writeOut: (text) => process.stdout.write(text),
  writeError: (text) => process.stderr.write(text),
  writeFile: (path, text) => writeFile(path, text, 'utf8'),
});
