#!/usr/bin/env node
// Checks that the repository keeps its required structure.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const REQUIRED = [
  'README.md', 'AGENTS.md', 'LICENSE', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'CHANGELOG.md',
  '.github/CODEOWNERS', '.github/pull_request_template.md', '.github/dependabot.yml', '.github/workflows/ci.yml',
  'openspec/config.yaml', 'openspec/specs', 'openspec/changes/archive',
  'agents/README.md', 'config/delivery.config.example.yaml',
  'docs/README.md', 'docs/glossary.md', 'docs/adoption-guide.md',
  'docs/templates/handoff.md', 'docs/templates/tracker-comments/en/comments.md',
  'schemas/kiro-agent.schema.json', 'schemas/delivery-config.schema.json',
];

const errors = REQUIRED.filter((p) => !existsSync(p)).map((p) => `missing: ${p}`);

const changesDir = 'openspec/changes';
for (const name of readdirSync(changesDir)) {
  const dir = join(changesDir, name);
  if (name === 'archive' || !statSync(dir).isDirectory()) continue;
  for (const f of ['.openspec.yaml', 'proposal.md', 'tasks.md']) {
    if (!existsSync(join(dir, f))) errors.push(`${dir}: missing ${f}`);
  }
}
for (const name of readdirSync('openspec/specs')) {
  const spec = join('openspec/specs', name, 'spec.md');
  if (!existsSync(spec)) errors.push(`missing: ${spec}`);
}
const en = 'docs/templates/tracker-comments/en/comments.md';
for (const lang of readdirSync('docs/templates/tracker-comments')) {
  const dir = join('docs/templates/tracker-comments', lang);
  if (!statSync(dir).isDirectory()) continue;
  if (!existsSync(join(dir, 'comments.md'))) errors.push(`${dir}: missing comments.md`);
}
if (existsSync(en)) {
  const { readFileSync } = await import('node:fs');
  const ids = (t) => [...t.matchAll(/^## ([a-z-]+)$/gm)].map((m) => m[1]).join(',');
  const ref = ids(readFileSync(en, 'utf8'));
  for (const lang of readdirSync('docs/templates/tracker-comments')) {
    const f = join('docs/templates/tracker-comments', lang, 'comments.md');
    if (existsSync(f) && ids(readFileSync(f, 'utf8')) !== ref) errors.push(`${f}: template IDs differ from the English reference`);
  }
}

if (errors.length) {
  for (const e of errors) console.error(e);
  process.exit(1);
}
console.log('Repository structure valid.');
