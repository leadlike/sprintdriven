import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scanContent, parseDenylist, parseAllowlist, forbiddenScripts } from '../scripts/lib/privacy-rules.mjs';

// Samples are built by concatenation so this file does not trip the scan itself.
const rules = (file, text, opts) => scanContent(file, text, opts).map((f) => f.rule);

test('flags real email addresses and allows documentation domains', () => {
  assert.deepEqual(rules('a.md', 'Contact jane.doe' + '@' + 'corp-mail.io'), ['email']);
  assert.deepEqual(rules('a.md', 'Contact architect' + '@' + 'example.com'), []);
});

test('flags phone numbers', () => {
  assert.ok(rules('a.md', 'Call +972 ' + '54 123 4567').includes('phone'));
  assert.ok(rules('a.md', 'Call 05' + '4-123-4567').includes('phone'));
  assert.deepEqual(rules('a.md', 'Version 2026-12-11 and port 8080'), []);
});

test('flags Salesforce org IDs and instance URLs', () => {
  assert.ok(rules('a.md', 'Org 00D' + '5g000004XyZaEAK').includes('salesforce-id'));
  assert.ok(rules('a.md', 'acme--uat.sandbox.my.' + 'salesforce.com').includes('salesforce-instance-url'));
});

test('flags URLs outside the allowlist only', () => {
  assert.ok(rules('a.md', 'See https://' + 'intranet.corp.local/page').includes('url-host'));
  assert.deepEqual(rules('a.md', 'See https://github.com/leadlike and https://docs.github.com/en'), []);
});

test('flags government domains, work item numbers and secrets', () => {
  assert.ok(rules('a.md', 'portal.' + 'gov.xx').includes('government-domain'));
  assert.ok(rules('a.md', 'Fixed in Bug #' + '48213').includes('work-item-number'));
  assert.ok(rules('a.md', 'token ghp_' + 'a'.repeat(36)).includes('secret'));
  assert.ok(rules('a.md', 'force:' + '//PlatformCLI::5Aep861abc' + '@' + 'acme.my.' + 'salesforce.com').includes('secret'));
  assert.deepEqual(rules('a.md', 'Use <item-ref> placeholders'), []);
});

test('allows Hebrew only in the Hebrew template folder', () => {
  const hebrew = '\u05e9\u05dc\u05d5\u05dd';
  assert.deepEqual(forbiddenScripts(hebrew, 'docs/templates/tracker-comments/he/comments.md'), []);
  assert.deepEqual(forbiddenScripts(hebrew, 'docs/procedures/closure.md'), ['hebrew']);
});

test('denylist matches whole words, case-insensitive, and never prints the term', () => {
  const denylist = parseDenylist('# comment\nGlobex\n\nQRS\n');
  assert.deepEqual(denylist, ['Globex', 'QRS']);
  const findings = scanContent('a.md', 'Built for globex\nqrst is fine\nthe qrs team', { denylist });
  assert.deepEqual(findings.map((f) => f.line), [1, 3]);
  assert.ok(findings.every((f) => f.match === '(denylisted term)'));
});

test('allowlist suppresses reviewed findings for a path prefix', () => {
  const allowlist = parseAllowlist('docs/:intranet\\.corp\\.local');
  const text = 'https://' + 'intranet.corp.local/x';
  assert.deepEqual(rules('docs/a.md', text, { allowlist }), []);
  assert.deepEqual(rules('README.md', text, { allowlist }), ['url-host']);
});
