# Adoption guide

How to use this framework in your own team.

## 1. Two repositories

| Repository | Visibility | Holds |
| --- | --- | --- |
| This framework (or your fork) | Public or internal | Rules, agents, procedures, templates, specs |
| Your delivery repository | **Private** | Salesforce metadata, `delivery/` (sprints, tests, evidence, releases, handoffs, runs), the `secure` branch |

Never put evidence, security reports or real ticket content in the framework repository.

## 2. Set up the delivery repository

```text
delivery/
├── sprints/<sprint>/        capacity.md, plan.md, release-notes.md
├── tests/<capability>/      test cases
├── evidence/<item-ref>/     QA and UAT records, attachments
├── releases/<version>/      release checklist, deployment record, post-deployment checklist and record
├── handoffs/                HANDOFF records
├── runs/<agent>/            scheduled run reports
└── tracker-write-log.md
```

Copy `AGENTS.md`, `agents/`, `config/`, `docs/` and `openspec/` from this framework (or add the framework as a Git submodule and copy only `AGENTS.md` and `config/`).

## 3. Configure

1. Copy `config/delivery.config.example.yaml` to `config/delivery.config.yaml`.
2. Set your environments (aliases), deployment window and timezone, branch names, tracker type and comment locale, private reports path and the delegate for post-deployment verification.
3. Run `npm run validate:config`.

## 4. Install and verify the agents

1. Replace the example aliases in `agents/*.json` with yours.
2. `npm run agents:install`.
3. Run the [agent verification](procedures/agent-verification.md). Keep every agent at level 1 until it is VERIFIED.

## 5. Connect the tracker

Add your tracker's MCP server to the agents that need it (SprintDriven, and optionally SpecDriven and TestDriven for comments). Never add tracker tools to `allowedTools`. Every write follows [tracker write approval](procedures/tracker-write-approval.md).

## 6. Run a first cycle

Use the sample work item below end to end, then raise levels one agent at a time.

## Sample work item

> **Request**: "Support agents at Acme Salesforce Hub should see a warning on a Case when the related Account has more than three open high-priority Cases."

Expected outputs:

- SpecDriven: change `add-case-account-warning` with the six fields, one ADDED requirement and two scenarios, a proposed owner.
- SprintDriven: a plan line with estimate and owner, a tracker payload awaiting approval, the sprint branch name.
- TestDriven: two test cases (threshold reached, threshold not reached), a QA evidence draft for `acme-partial`, a post-deployment checklist step.
- SecureDriven: a dry-run report confirming the read-only user cannot edit the Case object.
