#!/usr/bin/env bash
# Installs the reviewed agent definitions into the local Kiro workspace folder.
# Usage: bash scripts/install-agents.sh [target-dir]   (default: .kiro/agents)
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
target="${1:-${repo_root}/.kiro/agents}"

node "${repo_root}/scripts/validate-agents.mjs"

mkdir -p "${target}/prompts"
cp "${repo_root}"/agents/*.json "${target}/"
cp "${repo_root}"/agents/prompts/*.md "${target}/prompts/"

echo "Installed $(ls "${repo_root}"/agents/*.json | wc -l | tr -d ' ') agents into ${target}"
echo "Next: run the agent verification procedure (docs/procedures/agent-verification.md)."
