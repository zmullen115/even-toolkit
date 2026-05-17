#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const packageJson = JSON.parse(await readFile('package.json', 'utf8'));
const exported = Object.entries(packageJson.exports)
  .filter(([, target]) => typeof target === 'object' && target.import)
  .map(([name, target]) => [name, target.import]);

const failures = [];

for (const [name, importPath] of exported) {
  try {
    await import(pathToFileURL(path.resolve(importPath)).href);
  } catch (error) {
    failures.push({ name, importPath, error });
  }
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(`${failure.name} (${failure.importPath}) failed:`);
    console.error(failure.error?.stack ?? failure.error);
  }
  process.exit(1);
}

console.log(`Smoke-imported ${exported.length} JavaScript export subpaths.`);
