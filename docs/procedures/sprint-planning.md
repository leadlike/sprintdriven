# Sprint planning

| | |
| --- | --- |
| **Owner** | SprintDriven (plans), Architect / Release Manager (approves) |
| **Trigger** | Sprint start, or approved specifications waiting for planning |
| **Gate** | Approved plan within capacity; items created and linked after approval; sprint branch exists |
| **Spec** | [`sprint-planning`](../../openspec/specs/sprint-planning/spec.md) |

## Steps

1. Collect capacity in `delivery/sprints/<sprint>/capacity.md`: for each person, working days, absences, support or run load, and main skills.
2. Compute available capacity: working days minus absences minus support load. Never plan on nominal capacity.
3. List candidate items: approved specifications, carried-over leftover tasks, and defects, in priority order.
4. Match each item to a proposed owner by skill, then check the load per person.
5. If the selection exceeds capacity, propose what to defer and why. Wait for the Architect / Release Manager's arbitration.
6. Write `delivery/sprints/<sprint>/plan.md`: items, owner, estimate, skill match, load versus capacity, risks.
7. Prepare the exact tracker payloads (create, link, assign, iteration) and follow [tracker write approval](tracker-write-approval.md). Write only after explicit approval.
8. Create the sprint branch from `main` with the configured pattern (default `sprint/<year>-S<nn>`) and push it after approval.
9. Send one HANDOFF per assignee with the item, the branch and the specification link.

## Sprint end

1. For each item, check: closed with evidence, carried over by the [leftover rule](leftover-work.md), or explicitly deferred by the Architect / Release Manager.
2. Block closure while any item is closed without evidence.
3. Prepare `delivery/sprints/<sprint>/release-notes.md` from the [template](../templates/release-notes.md).
4. Report velocity (planned versus done) without judging individuals.
