import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';
import ts from 'typescript';

const scriptKinds = {
  '.ts': ts.ScriptKind.TS,
  '.tsx': ts.ScriptKind.TSX,
  '.js': ts.ScriptKind.JSX,
  '.mjs': ts.ScriptKind.JS,
};

const textRules = {
  '.css': [/\/\*/],
  '.html': [/<!--/],
  '.yml': [/(^|\s)#/],
  '.yaml': [/(^|\s)#/],
  '.json': [/^\s*\/\//],
};

const forbiddenMarkers = [['TO', 'DO'].join(''), ['FIX', 'ME'].join('')];
const markerPattern = new RegExp(`\\b(${forbiddenMarkers.join('|')})\\b`);
const commentKinds = new Set([
  ts.SyntaxKind.SingleLineCommentTrivia,
  ts.SyntaxKind.MultiLineCommentTrivia,
]);

const listFiles = () =>
  execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
    encoding: 'utf8',
  })
    .split('\n')
    .filter((path) => path && existsSync(path) && path !== 'pnpm-lock.yaml');

const lineOf = (text, position) => text.slice(0, position).split('\n').length;

const scanComments = (text, start, end) => {
  const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.Standard);
  scanner.setText(text, start, end - start);
  const positions = [];
  let token = scanner.scan();
  while (token !== ts.SyntaxKind.EndOfFileToken) {
    if (commentKinds.has(token)) positions.push(scanner.getTokenStart());
    token = scanner.scan();
  }
  return positions;
};

const inspectScript = (path, text) => {
  const problems = [];
  const source = ts.createSourceFile(
    path,
    text,
    ts.ScriptTarget.Latest,
    true,
    scriptKinds[extname(path)],
  );

  const visit = (node) => {
    const children = node.getChildren(source);
    if (children.length > 0) {
      children.forEach(visit);
      return;
    }
    if (node.kind === ts.SyntaxKind.JsxText) return;
    for (const position of scanComments(text, node.getFullStart(), node.getStart(source))) {
      problems.push(`${path}:${lineOf(text, position)} comment`);
    }
    if (ts.isIdentifier(node) && node.text === 'console') {
      problems.push(`${path}:${lineOf(text, node.getStart(source))} console`);
    }
    if (node.kind === ts.SyntaxKind.DebuggerKeyword) {
      problems.push(`${path}:${lineOf(text, node.getStart(source))} debugger`);
    }
  };

  visit(source);
  return problems;
};

const inspectText = (path, text, patterns) =>
  text
    .split('\n')
    .flatMap((line, index) =>
      patterns.some((pattern) => pattern.test(line)) ? [`${path}:${index + 1} comment`] : [],
    );

const inspectMarkers = (path, text) =>
  extname(path) === '.md'
    ? []
    : text
        .split('\n')
        .flatMap((line, index) =>
          markerPattern.test(line) ? [`${path}:${index + 1} marker`] : [],
        );

const inspect = (path) => {
  const extension = extname(path);
  const isScript = extension in scriptKinds;
  const isText = extension in textRules;
  if (!isScript && !isText) return [];
  const text = readFileSync(path, 'utf8');
  const problems = isScript
    ? inspectScript(path, text)
    : inspectText(path, text, textRules[extension]);
  return [...problems, ...inspectMarkers(path, text)];
};

const files = listFiles();
const problems = files.flatMap(inspect);

if (problems.length > 0) {
  process.stderr.write(`${problems.join('\n')}\n${problems.length} problem(s) found\n`);
  process.exit(1);
}

process.stdout.write(`check-clean: ${files.length} files clean\n`);
