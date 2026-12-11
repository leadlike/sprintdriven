# Agent definitions

This folder holds the reviewed source of the four Kiro agents. Install them locally with `npm run agents:install`, which copies them into `.kiro/agents/` (ignored by Git).

| Agent | File | Role | Auto-approved tools |
| --- | --- | --- | --- |
| SpecDriven | [`spec-driven.json`](spec-driven.json) | Requests to specifications, owner proposal, functional acceptance | `read` |
| SprintDriven | [`sprint-driven.json`](sprint-driven.json) | Capacity planning, tracker items after approval, sprint branch, closure, release notes | `read` |
| TestDriven | [`test-driven.json`](test-driven.json) | Test cases and evidence, partial then full sandbox, post-deployment checklist | `read` |
| SecureDriven | [`secure-driven.json`](secure-driven.json) | Access and configuration review, weekly export check, recovery procedures, private report | `read` |

## Format

The definitions follow the Kiro CLI custom agent configuration format: `name`, `description`, `prompt` (a `file://` path relative to the definition), `tools`, `allowedTools` (tools that run without a confirmation prompt), `toolsSettings`, `resources` (`file://` paths relative to the workspace root) and `hooks`.

In `toolsSettings`, `allowedPaths` and `allowedCommands` run without a confirmation prompt; anything else asks the user; `deniedPaths` and `deniedCommands` are always refused. Commands are regular expressions.

The keys used here are checked by [`schemas/kiro-agent.schema.json`](../schemas/kiro-agent.schema.json) in CI. Kiro may rename tools or keys between versions: follow [`docs/procedures/agent-verification.md`](../docs/procedures/agent-verification.md) before first use and after each Kiro upgrade.

## Least privilege

- Only `read` is auto-approved. Every write and every shell command outside the allowlist asks for confirmation.
- No agent has Production deployment rights. TestDriven is sandbox-only. SecureDriven uses a dedicated read-only Production user.
- No agent writes to the work item tracker without explicit approval of the exact payload ([procedure](../docs/procedures/tracker-write-approval.md)).

## Adapting

Replace the example aliases (`acme-partial`, `acme-full`, `acme-prod`, `acme-prod-readonly`) and paths with yours in a reviewed pull request. To connect a tracker, add its MCP server under `mcpServers`, add the server's tools to `tools`, and never add them to `allowedTools`.

## Versioning

Each definition carries its version at the start of `description` (for example `SpecDriven v0.1.0`). Bump it in the same pull request as any change to the definition or its prompt, and note it in [`CHANGELOG.md`](../CHANGELOG.md).
