#!/usr/bin/env node

import { readFile, stat } from 'node:fs/promises'
import process from 'node:process'

function fail(message) {
  console.error(message)
  process.exit(1)
}

const manifest = JSON.parse(await readFile('app.json', 'utf8'))
if (!manifest.package_id || !manifest.package_id.startsWith('dev.namru.')) {
  fail('app.json package_id must default to dev.namru.*')
}
if (!manifest.name || manifest.name.length > 20 || /even/i.test(manifest.name)) {
  fail('app.json name must be 1-20 chars and must not contain Even')
}
if (!Array.isArray(manifest.permissions)) {
  fail('app.json permissions must be an array')
}
if (manifest.min_sdk_version !== '0.0.10') {
  fail('app.json min_sdk_version must be 0.0.10')
}

const packageJson = JSON.parse(await readFile('package.json', 'utf8'))
for (const scriptName of ['dev', 'build', 'simulate', 'test:headless', 'pack', 'pack:check', 'qa']) {
  if (!packageJson.scripts?.[scriptName]) fail(`missing package script: ${scriptName}`)
}
if (!packageJson.scripts.simulate.includes('--automation-port')) {
  fail('simulate script must expose an automation port')
}
if (packageJson.dependencies?.['@evenrealities/even_hub_sdk'] !== '0.0.10') {
  fail('generated app must pin @evenrealities/even_hub_sdk to 0.0.10')
}
if (packageJson.dependencies?.['@jappyjan/even-better-sdk']) {
  fail('generated app must not depend on @jappyjan/even-better-sdk')
}

await stat('dist/index.html').catch(() => fail('dist/index.html missing; run npm run build before test:headless'))

console.log('headless smoke passed')
