import { readFileSync, writeFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, 'docs/prototype/acceptance-matrix.md');
const reportFile = resolve(root, 'test-results/e2e-report.json');
const registry = readFileSync(resolve(root, 'docs/prototype/specified-behaviors.md'), 'utf8');
const report = JSON.parse(readFileSync(reportFile, 'utf8'));
const rows = [
  ...registry.matchAll(
    /^\| (S\d+-[A-Z]\d+) \| .*? \| ([0-9. ,–-]+) \| (auto|manual|release) \| (\d+) \|$/gm,
  ),
];
const results = new Map(rows.map(([, id]) => [id, []]));

function collect(suite) {
  for (const spec of suite.specs ?? []) {
    const prefix = spec.title.match(/^(?:S\d+-[A-Z]\d+\s+)+/)?.[0].trim();
    const ids = prefix?.split(/\s+/) ?? [];
    if (!ids.length || ids.some((id) => !results.has(id)))
      throw new Error('Unregistered Playwright title: ' + spec.title);
    for (const test of spec.tests) {
      const result = test.results.at(-1);
      const trace = result?.attachments?.find((attachment) => attachment.name === 'trace');
      const evidence = trace?.path ? relative(root, trace.path).replaceAll('\\', '/') : undefined;
      for (const id of ids)
        results.get(id).push({
          title: spec.title,
          browser: test.projectName ?? test.projectId,
          status: result?.status ?? 'not run',
          trace: evidence,
        });
    }
  }
  for (const child of suite.suites ?? []) collect(child);
}

if (!rows.length) throw new Error('The behavior registry contains no entries.');
for (const suite of report.suites) collect(suite);

const lines = [
  '# Prototype Acceptance Matrix',
  '',
  'This table is generated from the [behavior registry](specified-behaviors.md) and the local Playwright JSON report. Run the tests to regenerate traces under test-results/e2e/. Each automated result names the browser project. The screen records give the dialogue review verdicts, including findings outside an automated case.',
  '',
  '| ID | GOST | Phase | Result | Playwright evidence |',
  '| --- | --- | --- | --- | --- |',
];
const escape = (text) => text.replaceAll('|', '\\|');
for (const [, id, gost, check, phase] of rows) {
  const cases = results.get(id);
  const status =
    check === 'release'
      ? 'SPECIFIED'
      : !cases.length
        ? 'NOT RUN'
        : cases.every((entry) => entry.status === 'passed')
          ? 'PASS'
          : cases.some(
                (entry) =>
                  entry.status === 'failed' ||
                  entry.status === 'timedOut' ||
                  entry.status === 'interrupted',
              )
            ? 'FAIL'
            : 'NOT RUN';
  const tests = cases.map(
    ({ title, browser, status, trace }) =>
      escape(browser + ': ' + title) + ' (' + status + ')' + (trace ? ' — \`' + trace + '\`' : ''),
  );
  lines.push('| ' + [id, gost, phase, status, tests.join('<br>') || '—'].join(' | ') + ' |');
}
writeFileSync(output, lines.join('\n') + '\n');
console.log('Generated acceptance matrix for ' + rows.length + ' entries.');
