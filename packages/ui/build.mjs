import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import ts from 'typescript';

const packageDir = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(packageDir, '../..');
const system = path.join(repo, 'design/system/project');
const source = path.join(packageDir, 'src');
const dist = path.join(packageDir, 'dist');
const typeConfig = path.join(packageDir, 'tsconfig.json');
const normalized = (content) => content.replace(/\r\n/g, '\n');
const read = (file) => normalized(fs.readFileSync(file, 'utf8'));

function tokensCss(tokens) {
  const variables = (items) => items.map(({ name, value }) => '  --' + name + ': ' + value + ';');
  const spacing = variables(tokens.spacing.tokens);
  const radius = variables(tokens.radius.tokens);
  const families = variables(
    Object.entries(tokens.type.families).map(([name, value]) => ({
      name: 'font-' + name,
      value,
    })),
  );
  const styles = tokens.type.groups.flatMap(({ family, styles }) =>
    styles.map((style) => {
      const tracking = style.letterSpacing ? ' letter-spacing: ' + style.letterSpacing + ';' : '';
      return (
        '.' +
        style.name +
        ' { font-family: var(--font-' +
        family +
        '); font-size: ' +
        style.fontSize +
        '; line-height: ' +
        style.lineHeight +
        '; font-weight: ' +
        style.fontWeight +
        ';' +
        tracking +
        ' }'
      );
    }),
  );
  return [
    '/* KMS Catalog — generated from tokens.json */',
    ':root, [data-theme="light"] {',
    ...variables(tokens.color.tokens),
    ...variables(tokens.shadow.tokens),
    '}',
    ':root {',
    ...spacing,
    ...radius,
    ...families,
    '}',
    ...styles,
    '',
  ].join('\n');
}

function declarations() {
  const config = ts.readConfigFile(typeConfig, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, packageDir);
  const program = ts.createProgram(parsed.fileNames, {
    ...parsed.options,
    emitDeclarationOnly: true,
  });
  const files = new Map();
  const emit = program.emit(undefined, (file, contents) =>
    files.set(path.normalize(file), normalized(contents)),
  );
  const diagnostics = [...parsed.errors, ...ts.getPreEmitDiagnostics(program), ...emit.diagnostics];
  if (diagnostics.length)
    throw new Error(
      ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCurrentDirectory: () => repo,
        getCanonicalFileName: (file) => file,
        getNewLine: () => '\n',
      }),
    );
  return files;
}

function canvasDeclaration(files, components) {
  const sourceTypes = 'import type * as React from "react";';
  const contents = [
    sourceTypes,
    read(path.join(source, 'types.ts'))
      .replace(/^import[^\n]*\n+/, '')
      .trim(),
  ];
  for (const name of components) {
    const declaration = files.get(path.join(dist, 'types', name, 'index.d.ts'));
    const match = declaration?.match(
      new RegExp('^export declare function ' + name + '\\([^\\n]+', 'm'),
    );
    if (!match) throw new Error('Missing canvas declaration for ' + name);
    contents.push(
      match[0].replace(/import\("react\/jsx-runtime"\)\.JSX\.Element/g, 'React.JSX.Element'),
    );
  }
  contents.push(
    'export declare const iconNames: string[];',
    'export declare const widgetKinds: { name: string; desc: string; icon: string }[];',
  );
  return contents.join('\n\n') + '\n';
}

const reactGlobal = {
  name: 'canvas-react-global',
  setup(context) {
    context.onResolve({ filter: /^react$/ }, ({ path }) => ({ path, namespace: 'canvas-react' }));
    context.onLoad({ filter: /.*/, namespace: 'canvas-react' }, () => ({
      contents: 'module.exports = window.React;',
    }));
  },
};

async function outputs() {
  const entry = path.join(source, 'index.ts');
  const componentExports = [...read(entry).matchAll(/^export \{ ([A-Z]\w+) \}/gm)].map(
    (match) => match[1],
  );
  const manifest = {
    format: 4,
    namespace: 'Kms',
    components: componentExports.map((name) => ({ name })),
  };
  const [web, canvas] = await Promise.all([
    build({
      absWorkingDir: repo,
      entryPoints: [entry],
      bundle: true,
      format: 'esm',
      jsx: 'automatic',
      external: ['react', 'react/jsx-runtime'],
      write: false,
    }),
    build({
      absWorkingDir: repo,
      stdin: {
        contents: 'import * as catalog from "./src/index.ts"; window.Kms = catalog;',
        resolveDir: packageDir,
      },
      bundle: true,
      format: 'iife',
      jsx: 'transform',
      jsxFactory: 'h',
      tsconfigRaw: { compilerOptions: { jsx: 'react', jsxFactory: 'h' } },
      banner: { js: '/* @ds-bundle: ' + JSON.stringify(manifest) + ' */' },
      plugins: [reactGlobal],
      write: false,
    }),
  ]);
  const files = declarations();
  const tokens = tokensCss(JSON.parse(read(path.join(system, 'tokens.json'))));
  const styles = read(path.join(source, 'catalog.css')).trimEnd().split('\n');
  const css = styles
    .map((line, index) => {
      const local = line.match(/^@import "(\.\/[^"]+)";$/);
      if (!local) return line + '\n';
      const section = read(path.join(source, local[1]));
      return index === styles.length - 1 ? section : section + '\n';
    })
    .join('');
  const canvasCss = '/* Generated from packages/ui/src/catalog.css. */\n' + css;
  const fontImport = css.match(/^@import[^\n]*;/)?.[0];
  if (!fontImport) throw new Error('Missing catalog font import.');
  return {
    canvas: new Map([
      [path.join(system, 'tokens.css'), tokens],
      [path.join(system, 'components/bundle.js'), canvas.outputFiles[0].text],
      [path.join(system, 'components/bundle.css'), canvasCss],
      [path.join(system, 'components/index.d.ts'), canvasDeclaration(files, componentExports)],
    ]),
    package: new Map([
      ...files,
      [path.join(dist, 'index.js'), web.outputFiles[0].text],
      [
        path.join(dist, 'styles.css'),
        fontImport + '\n\n' + tokens + '\n' + css.slice(fontImport.length),
      ],
    ]),
  };
}

export async function checkCatalog() {
  const { canvas } = await outputs();
  return [...canvas]
    .filter(([file, content]) => !fs.existsSync(file) || read(file) !== content)
    .map(([file]) => path.relative(repo, file).split(path.sep).join('/'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const generated = await outputs();
  for (const [file, content] of [...generated.package, ...generated.canvas]) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
}
