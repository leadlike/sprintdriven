import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse, stringify } from 'yaml';

const run = (script, args = []) => spawnSync('node', [script, ...args], { encoding: 'utf8' });

test('repository structure is valid', () => {
  const r = run('scripts/check-structure.mjs');
  assert.equal(r.status, 0, r.stderr);
});

test('agent definitions are valid', () => {
  const r = run('scripts/validate-agents.mjs');
  assert.equal(r.status, 0, r.stderr);
});

test('example configuration is valid', () => {
  const r = run('scripts/validate-config.mjs', ['config/delivery.config.example.yaml']);
  assert.equal(r.status, 0, r.stderr);
});

function withConfig(mutate) {
  const config = parse(readFileSync('config/delivery.config.example.yaml', 'utf8'));
  mutate(config);
  const dir = mkdtempSync(join(tmpdir(), 'kdf-'));
  const file = join(dir, 'delivery.config.yaml');
  writeFileSync(file, stringify(config));
  return run('scripts/validate-config.mjs', [file]);
}

test('configuration rejects TestDriven on Production', () => {
  const r = withConfig((c) => {
    const prod = c.environments.find((e) => e.type === 'production' && !e.readOnly);
    prod.agentsAllowed = ['test-driven'];
  });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Production/);
});

test('configuration rejects duplicate environment aliases', () => {
  const r = withConfig((c) => {
    c.environments[1].alias = c.environments[0].alias;
  });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /duplicate/);
});

test('every agent prompt ends with the STATUS block', () => {
  for (const name of ['spec-driven', 'sprint-driven', 'test-driven', 'secure-driven']) {
    const prompt = readFileSync(`agents/prompts/${name}.md`, 'utf8');
    assert.match(prompt, /STATUS\s*\nDone:/, name);
  }
});

test('no agent may run Salesforce deployments', () => {
  for (const name of ['spec-driven', 'sprint-driven', 'test-driven', 'secure-driven']) {
    const def = JSON.parse(readFileSync(`agents/${name}.json`, 'utf8'));
    const denied = def.toolsSettings?.shell?.deniedCommands ?? [];
    const allowed = def.toolsSettings?.shell?.allowedCommands ?? [];
    // Only a check-only validation ("deploy validate") may be allowed.
    assert.ok(!allowed.some((p) => /deploy(?! validate)/.test(p)), `${name} allows a deploy command`);
    const blocksAllSf = denied.includes('sf .*');
    const blocksDeploy = denied.some((p) => /deploy( start)?\.\*/.test(p) || /deploy start/.test(p));
    assert.ok(blocksAllSf || blocksDeploy, `${name} must deny Salesforce deployments`);
    assert.ok(denied.some((p) => p.startsWith('git push')), `${name} must deny pushes`);
  }
});

test('the privacy scan passes on the repository', () => {
  const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' });
  assert.ok(files.length > 0);
  const r = run('scripts/check-privacy.mjs');
  assert.equal(r.status, 0, r.stderr);
});
