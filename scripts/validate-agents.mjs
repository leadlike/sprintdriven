#!/usr/bin/env node
// Validates agents/*.json against schemas/kiro-agent.schema.json and checks
// that prompts and resources exist and that guardrails are present.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';

const EXPECTED = ['spec-driven', 'sprint-driven', 'test-driven', 'secure-driven'];
const ajv = new Ajv2020({ allErrors: true, strict: true });
const validate = ajv.compile(JSON.parse(readFileSync('schemas/kiro-agent.schema.json', 'utf8')));

const errors = [];
const files = readdirSync('agents').filter((f) => f.endsWith('.json'));
const names = files.map((f) => basename(f, '.json'));

for (const name of EXPECTED) if (!names.includes(name)) errors.push(`agents/${name}.json is missing`);
for (const name of names) if (!EXPECTED.includes(name)) errors.push(`agents/${name}.json is not an expected agent`);

for (const file of files) {
  const path = join('agents', file);
  let def;
  try {
    def = JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    errors.push(`${path}: invalid JSON (${e.message})`);
    continue;
  }
  if (!validate(def)) {
    for (const err of validate.errors) errors.push(`${path}: ${err.instancePath || '/'} ${err.message}`);
    continue;
  }
  if (def.name !== basename(file, '.json')) errors.push(`${path}: name "${def.name}" does not match the file name`);

  const promptPath = join('agents', def.prompt.replace('file://./', ''));
  if (!existsSync(promptPath)) {
    errors.push(`${path}: prompt ${promptPath} not found`);
  } else {
    const prompt = readFileSync(promptPath, 'utf8');
    if (!prompt.includes('AGENTS.md')) errors.push(`${promptPath}: must tell the agent to read AGENTS.md`);
    if (!/STATUS\s*\nDone:.*\nWaiting for:.*\nNext:/m.test(prompt)) errors.push(`${promptPath}: missing the STATUS block`);
  }

  for (const r of def.resources) {
    const p = r.replace('file://', '');
    if (p.includes('*')) continue;
    if (!existsSync(p)) errors.push(`${path}: resource ${p} not found`);
  }

  for (const tool of def.tools) {
    if (!['read', 'write', 'shell'].includes(tool) && !tool.startsWith('@')) {
      errors.push(`${path}: tool "${tool}" is not reviewed by this framework`);
    }
    if (tool === 'write' && !def.toolsSettings.write) errors.push(`${path}: "write" needs toolsSettings.write`);
    if (tool === 'shell' && !def.toolsSettings.shell) errors.push(`${path}: "shell" needs toolsSettings.shell`);
  }

  const denied = (def.toolsSettings.shell?.deniedCommands || []).join('\n');
  if (!/git push/.test(denied) && !/git push -f|git push --force/.test(denied)) {
    errors.push(`${path}: deniedCommands must block force pushes or all pushes`);
  }
  if (!/deploy/.test(denied) && !/^sf \.\*$/m.test(denied)) {
    errors.push(`${path}: deniedCommands must block Salesforce deployments`);
  }
  for (const pattern of [...(def.toolsSettings.shell?.allowedCommands || []), ...(def.toolsSettings.shell?.deniedCommands || [])]) {
    try {
      new RegExp(pattern);
    } catch (e) {
      errors.push(`${path}: invalid command pattern ${pattern}`);
    }
  }
  if (def.name === 'test-driven' && !/prod/.test(denied)) errors.push(`${path}: TestDriven must deny Production aliases`);
}

if (errors.length) {
  for (const e of errors) console.error(e);
  console.error(`\n${errors.length} agent definition error(s).`);
  process.exit(1);
}
console.log(`Agent definitions valid: ${files.length} agents.`);
