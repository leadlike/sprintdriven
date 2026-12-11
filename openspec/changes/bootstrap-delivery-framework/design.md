# Design

## Context

The framework must be usable by a small Salesforce team that works in sprints, tracks work in a tracker such as Azure DevOps Server (TFS), validates in a partial-copy sandbox then a full-copy sandbox, and deploys manually to Production under one Architect / Release Manager. Agents run in Kiro and must stay supervised. The repository is public, so it cannot contain any real data.

## Goals / Non-Goals

**Goals:**

- One place that states, for every stage, the owner, the gate and the evidence.
- Agent definitions that are reviewable as code, least-privilege by default, and verifiable against the installed Kiro version.
- A progressive autonomy model so each role can move from "human does, agent assists" to "agent does, human approves".
- Automated gates that keep the repository valid and free of private data.

**Non-Goals:**

- Replacing the tracker. The tracker keeps operational tracking of items and sprints.
- A generic DevOps pipeline. Deployment tooling is out of scope; only the decision, window and record are specified.

## Decisions

1. **OpenSpec for requirements, Markdown for procedures.** Specs hold the normative rules (SHALL); `docs/` holds the how-to. Alternative considered: Kiro native specs (`.kiro/specs/`). Rejected because they are scoped to features in one IDE workspace, while OpenSpec keeps a change history (`changes/` then `archive/`) that reviewers can diff.
2. **Agent definitions in `agents/`, installed into `.kiro/agents/` by a script.** Alternative: commit `.kiro/agents/` directly. Rejected so that the reviewed source is separate from the local install and a team can keep local overrides untracked.
3. **Post-deployment evidence owned by the Architect / Release Manager.** The person who deploys is the only role with Production access in this model. TestDriven prepares a checklist derived from the UAT cases before the release and reviews the returned evidence for completeness after it. Alternatives: give TestDriven read-only Production access (rejected for now: it breaks the sandbox-only rule and needs a separate security review), or ask business users to verify (kept as an optional extra step, recorded as business confirmation, not as the gate).
4. **Approval per tracker write.** Agents prepare the exact payload; nothing is written without explicit approval of that payload. Alternative: batch approval per sprint. Rejected until the write log shows a stable error rate.
5. **Privacy scan as a blocking CI gate.** A denylist of patterns (emails, phone numbers, org IDs, instance URLs, credentials, non-English text outside localization folders) runs on every push, together with gitleaks.

## Risks / Trade-offs

- Kiro agent configuration keys may change between versions. Mitigation: a JSON schema in `schemas/` that covers the keys used here, and a verification task against the installed version before each upgrade.
- The privacy scanner can produce false positives on examples. Mitigation: an explicit allowlist file reviewed in pull requests.
- Manual production verification depends on one person. Mitigation: the checklist is prepared in advance and timeboxed; a delegate can be named in the delivery configuration.
