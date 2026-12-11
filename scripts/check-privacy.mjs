#!/usr/bin/env node
// Blocking privacy scan for the public repository.
// Usage: node scripts/check-privacy.mjs [file ...]
// Without arguments, scans every tracked and untracked (not ignored) file.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { scanContent, parseDenylist, parseAllowlist } from './lib/privacy-rules.mjs';

const EXCLUDED = [/^package-lock\.json$/, /^\.privacy-denylist$/, /^node_modules\//, /\.(png|jpe?g|gif|ico|pdf|zip)$/i];

function listFiles() {
  const out = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { encoding: 'utf8' });
  return out.split('\0').filter(Boolean);
}

const files = (process.argv.length > 2 ? process.argv.slice(2) : listFiles()).filter(
  (f) => existsSync(f) && !EXCLUDED.some((re) => re.test(f)),
);

const denylist = [
  ...parseDenylist(existsSync('.privacy-denylist') ? readFileSync('.privacy-denylist', 'utf8') : ''),
  ...parseDenylist(process.env.PRIVACY_DENYLIST),
];
const allowlist = parseAllowlist(existsSync('.privacy-allowlist') ? readFileSync('.privacy-allowlist', 'utf8') : '');

const findings = files.flatMap((f) => scanContent(f, readFileSync(f, 'utf8'), { denylist, allowlist }));

console.log(`Privacy scan: ${files.length} files, ${denylist.length} private denylist terms, ${allowlist.length} allowlist entries.`);
if (denylist.length === 0) {
  console.log('Note: no private denylist loaded (.privacy-denylist or PRIVACY_DENYLIST). Only generic rules ran.');
}
if (findings.length) {
  for (const f of findings) console.error(`${f.file}:${f.line}  [${f.rule}]  ${f.match}`);
  console.error(`\n${findings.length} finding(s). Remove the data, or add a reviewed entry to .privacy-allowlist.`);
  process.exit(1);
}
console.log('No findings.');
