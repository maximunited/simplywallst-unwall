// Validates the userscript metadata block and keeps it in sync with package.json.
import { readFileSync } from 'node:fs';

const file = 'simplywallst-unwall.user.js';
const src = readFileSync(file, 'utf8');
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));

const block = src.match(/\/\/ ==UserScript==\n([\s\S]*?)\/\/ ==\/UserScript==/);
if (!block) fail('missing ==UserScript== metadata block');

const meta = {};
for (const line of block[1].split('\n')) {
  const m = line.match(/^\/\/ @(\S+)\s+(.*)$/);
  if (m) (meta[m[1]] ||= []).push(m[2].trim());
}

const errors = [];
for (const key of ['name', 'namespace', 'version', 'description', 'match', 'updateURL', 'downloadURL', 'license']) {
  if (!meta[key]) errors.push(`missing @${key}`);
}
const version = meta.version?.[0];
if (version && !/^\d+\.\d+\.\d+$/.test(version)) errors.push(`@version "${version}" is not semver`);
if (version && version !== pkg.version) errors.push(`@version ${version} != package.json version ${pkg.version}`);
for (const key of ['updateURL', 'downloadURL']) {
  const url = meta[key]?.[0];
  if (url && !url.endsWith(`/${file}`)) errors.push(`@${key} does not point at ${file}`);
}

if (errors.length) fail(errors.join('\n'));
console.log(`metadata ok: ${meta.name[0]} v${version}`);

function fail(msg) {
  console.error(`check-metadata: ${msg}`);
  process.exit(1);
}
