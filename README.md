# SprintDriven

[![CI](https://github.com/leadlike/sprintdriven/actions/workflows/ci.yml/badge.svg)](https://github.com/leadlike/sprintdriven/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**SprintDriven** is a spec-driven delivery framework for Salesforce teams, built on [OpenSpec](https://github.com/Fission-AI/OpenSpec). It makes the delivery cycle explicit (who decides, who does, what evidence closes each stage) so that each role can be handed, step by step, to a supervised AI agent.

The repository is the whole framework: specs, procedures, templates, guardrails and agent definitions. SprintDriven is also the name of one of its four agents, the one that plans sprints. The agents currently run in [Kiro](https://kiro.dev), which is only the agent runtime: the specs and procedures do not depend on it.

It comes from a delivery model that runs in production with a small Salesforce team. Everything here is generic: the example organization is **Acme Salesforce Hub**.

## Why

Most delivery rules live in people's heads. Agents cannot take over a role that is not written down. This framework writes it down:

- **Responsibilities** are explicit: one accountable owner per stage.
- **Decisions** stay human: scope, assignment, tracker writes and production deployments are approved by the Architect / Release Manager.
- **Evidence** is required: no stage closes on a claim. Results are marked VERIFIED (with evidence) or NOT VERIFIED.

## Roles

| Role | Responsibility |
| --- | --- |
| **Architect / Team Lead / Release Manager** (human) | Arbitrates scope, assignment and priorities, approves every tracker write, decides releases, and deploys manually to Production inside the deployment window. |
| **SpecDriven** (agent) | Turns requests into specifications (title, description, user benefit, business value, Definition of Done, steps), proposes an owner, and assesses functional acceptance from evidence. |
| **SprintDriven** (agent) | Plans from real skills and capacity, creates and links tracker items after approval, manages the sprint branch, controls closure and prepares release notes. |
| **TestDriven** (agent) | Maintains test cases and evidence, verifies in the partial-copy sandbox then the full-copy sandbox, and keeps technical QA, business UAT and post-deployment verification distinct. |
| **SecureDriven** (agent) | Writes a private security report, reviews access and configuration, checks the weekly data export, and maintains recovery procedures on a protected `secure` branch. |
| **Assignee** (developer) | Develops, pushes, fixes defects, and closes the item once acceptance is assessed. |

## Delivery cycle

```mermaid
flowchart LR
    A[Request] --> B[Specification<br/>SpecDriven]
    B --> C[Planning<br/>SprintDriven]
    C --> D[Development and push<br/>Assignee]
    D --> E[QA in partial sandbox<br/>TestDriven]
    E -->|pass| F[UAT in full sandbox<br/>TestDriven + business]
    E -->|defect| D
    F -->|defect| D
    F -->|sign-off| G[Release decision and deployment<br/>Architect / Release Manager]
    G --> H[Post-deployment verification<br/>Architect / Release Manager]
    H -->|fail| D
    H -->|pass| I[Closure<br/>Assignee]
```

Agents pass work to each other with a [HANDOFF](docs/procedures/handoff.md). Every tracker write needs explicit approval of its exact content. Unfinished work at sprint end follows the [leftover rule](docs/procedures/leftover-work.md): the original item stays in its sprint and a new linked task covers the remaining work.

## Repository layout

```text
.
├── AGENTS.md                  Common rules for every agent and contributor
├── agents/                    The four agent definitions (Kiro format) and their prompts
├── config/                    Example delivery configuration (environments, window, levels)
├── docs/
│   ├── overview/              Lifecycle and RACI
│   ├── procedures/            Step-by-step procedures per stage
│   ├── evidence/              Evidence formats
│   ├── templates/             HANDOFF, records, release notes, tracker comments (en, he)
│   ├── governance/            Autonomy levels, branching, versioning, branch protection
│   ├── adoption-guide.md      How to adopt the framework in your team
│   └── glossary.md
├── openspec/
│   ├── specs/                 Established capabilities (normative SHALL rules)
│   └── changes/               Proposed changes, then archive/
├── schemas/                   JSON schemas for agent definitions and configuration
├── scripts/                   Validation, privacy scan, agent install
└── tests/                     Unit tests for the scripts
```

The tracker (for example Azure DevOps Server or TFS) keeps the operational tracking of items and sprints. This repository holds the rules. Evidence, security reports and recovery procedures live in your **private** delivery repository, never here.

## Quick start

Requirements: Node.js 20 or later, Git, and Kiro CLI for the agents.

```bash
npm ci
npm test                 # lint, OpenSpec validation, schemas, privacy scan, unit tests
npm run agents:install   # copies agents/ into .kiro/agents/ after review
```

Then read the [adoption guide](docs/adoption-guide.md) and [verify the agents](docs/procedures/agent-verification.md) against your Kiro version.

## Working with OpenSpec

```bash
npx openspec list                       # active changes
npx openspec list --specs               # established capabilities
npx openspec show bootstrap-delivery-framework
npx openspec validate --all --strict
npx openspec archive <change-id>        # once all tasks are done
```

The first change, [`bootstrap-delivery-framework`](openspec/changes/bootstrap-delivery-framework/proposal.md), frames this repository, verifies the four agent definitions, and assigns post-production evidence to the Architect / Release Manager (TestDriven works only in sandboxes).

## Project status

Version 0.1.0. The cycle and the roles are established. The agent definitions are versioned here; each team must verify them against its installed Kiro version before raising any agent's [autonomy level](docs/governance/autonomy-levels.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md). Never add personal or confidential data: the CI privacy scan blocks it.

## License

[MIT](LICENSE)
