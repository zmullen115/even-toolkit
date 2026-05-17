#!/usr/bin/env node

import { cp, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatesRoot = path.join(packageRoot, 'templates');

const DEFAULT_NAMESPACE = 'dev.namru';
const DEFAULT_TEMPLATE = 'complex';
const DEFAULT_AUTOMATION_PORT = '9898';

function usage() {
  console.error('Usage: even-toolkit <slug> "<Display Name>" <port> [namespace] [--template complex|minimal] [--standalone]');
  console.error('Example: even-toolkit daily-brief "Daily Brief" 5174');
}

function parseArgs(argv) {
  const positional = [];
  const options = {
    template: DEFAULT_TEMPLATE,
    standalone: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--template' || arg === '-t') {
      options.template = argv[index + 1] ?? '';
      index += 1;
      continue;
    }
    if (arg === '--standalone') {
      options.standalone = true;
      continue;
    }
    if (arg === '--help' || arg === '-h') {
      options.help = true;
      continue;
    }
    positional.push(arg);
  }

  return {
    slug: positional[0],
    displayName: positional[1],
    port: positional[2] ?? '5174',
    namespace: positional[3] ?? DEFAULT_NAMESPACE,
    ...options,
  };
}

function assertValidSlug(slug) {
  if (!/^[a-z][a-z0-9-]*$/.test(slug)) {
    throw new Error('Slug must start with a lowercase letter and contain only lowercase letters, numbers, and hyphens.');
  }
}

function assertValidDisplayName(displayName) {
  if (!displayName || displayName.length > 20) {
    throw new Error('Display name must be 1-20 characters for Even Hub review.');
  }
  if (/even/i.test(displayName)) {
    throw new Error('Display name must not contain "Even".');
  }
}

function assertValidNamespace(namespace) {
  const segment = '[a-z][a-z0-9]*';
  const pattern = new RegExp(`^${segment}(\\.${segment})+$`);
  if (!pattern.test(namespace)) {
    throw new Error('Namespace must be reverse-domain lowercase segments, for example dev.namru.');
  }
}

function assertValidPort(port) {
  const numeric = Number.parseInt(port, 10);
  if (!Number.isInteger(numeric) || numeric < 1024 || numeric > 65535) {
    throw new Error('Port must be an integer between 1024 and 65535.');
  }
  return String(numeric);
}

function packageSegmentFromSlug(slug) {
  const segment = slug.replaceAll('-', '');
  if (!/^[a-z][a-z0-9]*$/.test(segment)) {
    throw new Error('Slug cannot be converted into a valid package segment.');
  }
  return segment;
}

async function replaceTokensInTree(dir, tokens) {
  const entries = await readdir(dir);
  for (const entry of entries) {
    const entryPath = path.join(dir, entry);
    const entryStat = await stat(entryPath);
    if (entryStat.isDirectory()) {
      await replaceTokensInTree(entryPath, tokens);
      continue;
    }

    let content = await readFile(entryPath, 'utf8');
    for (const [token, value] of Object.entries(tokens)) {
      content = content.replaceAll(token, value);
    }
    await writeFile(entryPath, content);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    usage();
    return;
  }
  if (!args.slug || !args.displayName) {
    usage();
    process.exitCode = 1;
    return;
  }

  assertValidSlug(args.slug);
  assertValidDisplayName(args.displayName);
  assertValidNamespace(args.namespace);
  const port = assertValidPort(args.port);

  const templateDir = path.join(templatesRoot, args.template);
  if (!existsSync(templateDir)) {
    throw new Error(`Template "${args.template}" not found. Available templates: complex, minimal.`);
  }

  const targetDir = args.standalone
    ? path.resolve(process.cwd(), args.slug)
    : path.resolve(process.cwd(), 'apps', args.slug);

  if (existsSync(targetDir)) {
    throw new Error(`Target already exists: ${targetDir}`);
  }

  const packageId = `${args.namespace}.${packageSegmentFromSlug(args.slug)}`;
  const appConstant = args.slug.replace(/(^|-)([a-z0-9])/g, (_, __, char) => char.toUpperCase());

  await mkdir(path.dirname(targetDir), { recursive: true });
  await cp(templateDir, targetDir, { recursive: true, errorOnExist: true, force: false });
  await replaceTokensInTree(targetDir, {
    __APP_SLUG__: args.slug,
    __APP_NAME__: args.displayName,
    __APP_NAME_UPPER__: args.displayName.toUpperCase(),
    __APP_CONSTANT__: appConstant,
    __PACKAGE_ID__: packageId,
    __PORT__: port,
    __AUTOMATION_PORT__: DEFAULT_AUTOMATION_PORT,
  });

  console.log(`Created ${targetDir}`);
  console.log(`Package ID: ${packageId}`);
  console.log(`Template: ${args.template}`);
  console.log(`Next: npm install --prefix ${path.relative(process.cwd(), targetDir)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
