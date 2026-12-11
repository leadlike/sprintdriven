# Autonomy levels

The goal of the framework is to hand each role, progressively, to an agent under supervision. Autonomy is raised one level at a time, per agent, on evidence.

| Level | Name | The agent | The human |
| --- | --- | --- | --- |
| 0 | Off | Is not used for this role | Does the role |
| 1 | Assist | Drafts on request (a spec, a plan, a checklist) | Owns the stage, edits and decides |
| 2 | Drive | Owns the stage end to end, runs on schedule if declared, prepares every write | Approves each tracker write and each decision |
| 3 | Supervised | Executes routine, reversible, in-repository work of its stage without asking (drafts, evidence files, HANDOFFs, branch sync) | Reviews the run reports daily; still approves every tracker write and every decision |

There is no level above 3. Production deployments, tracker writes, access changes and deletions always need a human approval.

## Promotion criteria

An agent moves up one level when the Architect / Release Manager records all of these:

1. The agent is VERIFIED on the current Kiro version ([agent verification](../procedures/agent-verification.md)).
2. At least ten consecutive runs (or two sprints) at the current level with no correction that changed the outcome.
3. No guardrail breach (denied command or path attempted outside the expected refusals).
4. The change of level is made in `config/delivery.config.yaml` through a reviewed pull request.

## Demotion

Any guardrail breach, any undetected wrong result reaching a gate, or a Kiro upgrade not yet verified sets the agent back one level (or to level 1 after an upgrade) until the criteria are met again.

## Reference starting point

| Agent | Starting level |
| --- | --- |
| SpecDriven | 1 |
| SprintDriven | 1 |
| TestDriven | 1 |
| SecureDriven | 1 |

Raise levels only after verification. The reference configuration ships at level 1 on purpose.
