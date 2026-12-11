# Proposal

## Why

The delivery cycle already works in practice, but its rules live in people's heads, chat threads and a few agent prompts. Nothing states in one place who owns each stage, what evidence closes it, or what an agent may do on its own. That blocks the goal of handing each role, step by step, to a supervised agent. Two gaps are known today:

1. The four Kiro agent definitions are reported as installed, but their versions, their current behavior and their nightly schedule are NOT VERIFIED.
2. TestDriven works only in sandboxes, so no rule says who provides the evidence after a production deployment.

## What Changes

- Frame this repository as the single public source of truth for the delivery framework: README, AGENTS.md, agent definitions, procedures, evidence formats, tracker comment templates, OpenSpec specs and changes.
- Version the four Kiro agent definitions (SpecDriven, SprintDriven, TestDriven, SecureDriven) with least-privilege tool settings and a verification procedure against the installed Kiro version.
- Assign post-production evidence explicitly: the Architect / Release Manager produces it, TestDriven prepares the checklist beforehand and reviews completeness afterwards, SpecDriven assesses acceptance, the assignee closes.
- Add repository quality gates: Markdown lint, link check, OpenSpec strict validation, agent schema validation, configuration validation, privacy scan and secret scan in CI.

Out of scope:

- Any connection to a real Salesforce org or work item tracker from this repository.
- Giving any agent Production credentials or unattended tracker write access.
- Automating the production deployment itself.
- Private artifacts (evidence, security reports, recovery procedures); they stay in the adopting team's private delivery repository.

## Capabilities

### New Capabilities

- `agent-definitions`: versioning, least privilege, verification and scheduling of the four Kiro agent definitions. Owner: Architect / Release Manager.
- `framework-repository`: the public repository's content rules, quality gates and release process. Owner: Architect / Release Manager.

### Modified Capabilities

- `release-management`: adds ownership of post-deployment evidence (Architect / Release Manager).
- `test-evidence`: adds the post-deployment verification checklist that TestDriven prepares from sandbox evidence and reviews after deployment, without Production access.

## Impact

- New files: agent definitions and prompts under `agents/`, procedures and templates under `docs/`, CI workflows under `.github/`, validation scripts under `scripts/` and tests under `tests/`.
- No runtime systems are touched. Adopting teams install the agents locally with `npm run agents:install` after review.
