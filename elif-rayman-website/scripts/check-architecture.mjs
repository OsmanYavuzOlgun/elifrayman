import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const sourceRoot = path.join(root, 'src');
const normalize = (file) => path.resolve(file).replaceAll('\\', '/');
const files = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? files(file) : /\.tsx?$/.test(file) ? [normalize(file)] : [];
  });
const configFile = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(configFile.config, ts.sys, root);
const graph = new Map();
const clients = [];

for (const file of files(sourceRoot)) {
  const source = readFileSync(file, 'utf8');
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  if (/^['"]use client['"];/.test(source)) clients.push(file);
  const dependencies = [];
  for (const node of ast.statements) {
    if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) continue;
    if (!node.moduleSpecifier || !ts.isStringLiteral(node.moduleSpecifier)) continue;
    if (node.isTypeOnly || node.importClause?.isTypeOnly) continue;
    const bindings = node.importClause?.namedBindings;
    if (
      bindings &&
      ts.isNamedImports(bindings) &&
      !node.importClause.name &&
      bindings.elements.every((entry) => entry.isTypeOnly)
    )
      continue;
    const specifier = node.moduleSpecifier.text;
    if (specifier.endsWith('.css') || specifier.endsWith('.json')) continue;
    const resolved = ts.resolveModuleName(specifier, file, options, ts.sys).resolvedModule;
    if (!resolved) {
      assert(
        !specifier.startsWith('@/') && !specifier.startsWith('.'),
        `Unresolved import: ${file} → ${specifier}`,
      );
      continue;
    }
    const target = normalize(resolved.resolvedFileName);
    if (target.startsWith(normalize(sourceRoot) + '/') && !target.endsWith('.d.ts'))
      dependencies.push(target);
  }
  graph.set(file, dependencies);
}

const visited = new Set();
function visit(file, stack = []) {
  assert(!stack.includes(file), `Runtime import cycle: ${[...stack, file].join(' → ')}`);
  if (visited.has(file)) return;
  for (const dependency of graph.get(file) ?? []) visit(dependency, [...stack, file]);
  visited.add(file);
}
for (const file of graph.keys()) visit(file);

const serverModules = new Set(
  [
    'src/i18n/server.ts',
    'src/i18n/dictionaries.ts',
    'src/lib/content.ts',
    'src/lib/legal.ts',
    'src/lib/socialImage.tsx',
    'src/config/fonts.ts',
  ].map((file) => normalize(path.join(root, file))),
);
for (const client of clients) {
  const seen = new Set();
  const inspect = (file) => {
    if (seen.has(file)) return;
    seen.add(file);
    assert(!serverModules.has(file), `Client imports server module: ${client} → ${file}`);
    for (const dependency of graph.get(file) ?? []) inspect(dependency);
  };
  inspect(client);
}

console.log(
  `Architecture passed: ${graph.size} modules, ${clients.length} client roots, no runtime cycles, unresolved local imports or server dictionary leaks.`,
);
