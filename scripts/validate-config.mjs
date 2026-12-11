#!/usr/bin/env node
// Validates the delivery configuration against its schema and semantic rules.
// Usage: node scripts/validate-config.mjs [path]
import { readFileSync, existsSync } from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import { parse } from 'yaml';

const path = process.argv[2] || (existsSync('config/delivery.config.yaml') ? 'config/delivery.config.yaml' : 'config/delivery.config.example.yaml');
const config = parse(readFileSync(path, 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: true });
const validate = ajv.compile(JSON.parse(readFileSync('schemas/delivery-config.schema.json', 'utf8')));

const errors = [];
if (!validate(config)) {
  for (const err of validate.errors) errors.push(`${err.instancePath || '/'} ${err.message}`);
} else {
  const aliases = config.environments.map((e) => e.alias);
  const dup = aliases.filter((a, i) => aliases.indexOf(a) !== i);
  if (dup.length) errors.push(`duplicate environment aliases: ${[...new Set(dup)].join(', ')}`);

  for (const env of config.environments) {
    if (env.type === 'production' && !env.readOnly && env.agentsAllowed.length) {
      errors.push(`${env.alias}: no agent may use a writable Production environment`);
    }
    if (env.type === 'production' && env.agentsAllowed.includes('test-driven')) {
      errors.push(`${env.alias}: TestDriven is sandbox-only`);
    }
    if (env.readOnly && env.agentsAllowed.some((a) => a !== 'secure-driven')) {
      errors.push(`${env.alias}: only SecureDriven uses read-only Production access`);
    }
  }
  for (const name of ['spec-driven', 'sprint-driven', 'test-driven', 'secure-driven']) {
    if (!config.agents[name]) errors.push(`agents.${name} is missing`);
    if (!existsSync(`agents/${name}.json`)) errors.push(`agents/${name}.json does not exist`);
  }
  if (!existsSync(`docs/templates/tracker-comments/${config.tracker.commentLocale}/comments.md`)) {
    errors.push(`tracker.commentLocale "${config.tracker.commentLocale}" has no templates in docs/templates/tracker-comments/`);
  }
  const { earliestStart, latestStart } = config.deploymentWindow;
  if (latestStart && latestStart <= earliestStart) errors.push('deploymentWindow.latestStart must be after earliestStart');
}

if (errors.length) {
  for (const e of errors) console.error(`${path}: ${e}`);
  process.exit(1);
}
console.log(`Configuration valid: ${path}`);
