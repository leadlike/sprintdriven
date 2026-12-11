# Leftover work

| | |
| --- | --- |
| **Owner** | SprintDriven (proposes), Architect / Release Manager (approves) |
| **Trigger** | An item is not finished at sprint end |
| **Spec** | [`sprint-planning`](../../openspec/specs/sprint-planning/spec.md) |

## Rule

The original work item **stays in its sprint** with its real status. A **new task, linked to it**, is created in the next sprint and covers **only the remaining work**.

## Why

- Sprint history stays true: what was planned and what was done.
- The remaining scope is explicit and can be re-estimated.
- Evidence already collected stays attached to the original item.

## Steps

1. SprintDriven lists what is done and what remains for the item.
2. SprintDriven prepares the new task: title `Remaining: <original title>`, description of the remaining scope only, link to the original, proposed owner and estimate.
3. The tracker writes follow [tracker write approval](tracker-write-approval.md).
4. The original item gets a comment with the [leftover template](../templates/tracker-comments/README.md).
