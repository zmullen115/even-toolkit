#!/usr/bin/env node

import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const distRoot = path.resolve('dist');

async function listJsFiles(dir) {
  const entries = await readdir(dir);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const entryStat = await stat(fullPath);
    if (entryStat.isDirectory()) {
      files.push(...await listJsFiles(fullPath));
    } else if (entry.endsWith('.js')) {
      files.push(fullPath);
    }
  }
  return files;
}

function resolveSpecifier(filePath, specifier) {
  if (!specifier.startsWith('.') || path.extname(specifier)) return specifier;

  const base = path.resolve(path.dirname(filePath), specifier);
  if (existsSync(`${base}.js`)) return `${specifier}.js`;
  if (existsSync(path.join(base, 'index.js'))) return `${specifier}/index.js`;
  return specifier;
}

function rewriteImports(filePath, source) {
  let output = source.replace(
    /(from\s+['"])(\.[^'"]+)(['"])/g,
    (_, prefix, specifier, suffix) => `${prefix}${resolveSpecifier(filePath, specifier)}${suffix}`,
  );

  output = output.replace(
    /(^\s*import\s+['"])(\.[^'"]+)(['"];?)/gm,
    (_, prefix, specifier, suffix) => `${prefix}${resolveSpecifier(filePath, specifier)}${suffix}`,
  );

  output = output.replace(
    /(import\s*\(\s*['"])(\.[^'"]+)(['"]\s*\))/g,
    (_, prefix, specifier, suffix) => `${prefix}${resolveSpecifier(filePath, specifier)}${suffix}`,
  );

  return output;
}

if (!existsSync(distRoot)) {
  console.error('dist directory not found; run the TypeScript build first.');
  process.exit(1);
}

const files = await listJsFiles(distRoot);
for (const file of files) {
  const source = await readFile(file, 'utf8');
  const next = rewriteImports(file, source);
  if (next !== source) {
    await writeFile(file, next);
  }
}

console.log(`Rewrote relative ESM imports in ${files.length} dist files.`);
