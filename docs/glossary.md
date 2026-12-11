# Glossary

| Term | Meaning |
| --- | --- |
| **Acceptance (functional)** | SpecDriven's assessment, from evidence, that every Definition of Done item is MET. |
| **Architect / Release Manager** | The human role that arbitrates scope, assignment and priorities, approves tracker writes, decides releases and deploys to Production. Also team lead. |
| **Assignee** | The developer who owns an item's development, push, fixes and closure. |
| **Autonomy level** | How much of a role an agent performs without asking (0 to 3). See [autonomy levels](governance/autonomy-levels.md). |
| **Capability** | A cohesive area of behavior described by one spec in `openspec/specs/<capability>/spec.md`. |
| **Change (OpenSpec)** | A proposed evolution in `openspec/changes/<change-id>/` with `proposal.md`, spec deltas, `design.md` and `tasks.md`; archived once done. |
| **Definition of Done (DoD)** | Observable, testable conditions an item must meet. Item-level DoD lives in the specification; team-level DoD in [governance](governance/definition-of-ready-and-done.md). |
| **Deployment window** | The days and hours when Production deployments are allowed, set in the configuration. |
| **Evidence** | A record that proves a gate was passed: technical QA, business UAT, deployment, post-deployment verification. |
| **Full-copy sandbox** | A sandbox with a full copy of production data and metadata, used here for UAT. |
| **Gate** | The evidence that closes a stage and allows the next one to start. |
| **HANDOFF** | The record that passes responsibility for an item from one role to another. |
| **Kiro** | The agentic IDE and CLI in which the four agents run. |
| **Leftover rule** | An unfinished item stays in its sprint; a new linked task covers the remaining work. |
| **NOT VERIFIED** | A result that was not checked against evidence. Never treated as passed. |
| **OpenSpec** | The spec-driven development tool used to version requirements and changes. |
| **Partial-copy sandbox** | A sandbox with metadata and a sample of data, used here for technical QA. |
| **Post-deployment verification** | Read-only checks run in Production right after a deployment, by the Architect / Release Manager. |
| **Private delivery repository** | The adopting team's private repository holding metadata, evidence, HANDOFFs and the `secure` branch. |
| **Release candidate** | The set of items proposed for one production release. |
| **Tracker** | The work item tracking system (for example Azure DevOps Server or TFS). |
| **UAT** | User acceptance testing by a business approver, in the full-copy sandbox. |
| **VERIFIED** | A result backed by a linked evidence record. |
