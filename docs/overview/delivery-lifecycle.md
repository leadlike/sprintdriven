# Delivery lifecycle

Every work item follows the same nine stages. A stage starts only when the gate of the previous stage is recorded. Normative rules: [`openspec/specs/delivery-lifecycle`](../../openspec/specs/delivery-lifecycle/spec.md).

```mermaid
sequenceDiagram
    autonumber
    participant R as Requester
    participant A as Architect / Release Manager
    participant SP as SpecDriven
    participant SD as SprintDriven
    participant D as Assignee
    participant T as TestDriven
    participant B as Business UAT approver
    R->>A: Request
    A->>SP: Accept into scope
    SP->>A: Specification + proposed owner
    A->>SD: Approve spec, assign owner
    SD->>A: Sprint plan + tracker payloads
    A->>SD: Approve plan and each tracker write
    SD->>D: HANDOFF (sprint branch, item)
    D->>T: HANDOFF (commit, components)
    T->>T: QA in partial-copy sandbox
    T->>B: UAT in full-copy sandbox
    B->>T: Sign-off
    T->>A: Post-deployment checklist + evidence
    A->>A: Release decision, deploy inside window
    A->>T: Post-deployment record
    T->>SP: Completeness confirmed
    SP->>D: Acceptance assessment
    D->>D: Close item
```

## Stages and gates

| # | Stage | Owner | Gate (evidence that closes the stage) |
| --- | --- | --- | --- |
| 1 | Request | Architect / Release Manager | Request accepted into scope, with priority |
| 2 | Specification | SpecDriven | Valid OpenSpec change; six mandatory fields; proposed owner; approved by the Architect / Release Manager |
| 3 | Planning | SprintDriven | Approved sprint plan within capacity; items created and linked after approval; sprint branch exists |
| 4 | Development and push | Assignee | Code pushed to the sprint branch; developer checks done; HANDOFF to TestDriven |
| 5 | QA (partial-copy sandbox) | TestDriven | QA evidence record, all cases passed |
| 6 | UAT (full-copy sandbox) | TestDriven with the business UAT approver | UAT sign-off by the named approver |
| 7 | Release decision and deployment | Architect / Release Manager | Release checklist passed; deployment record inside the window |
| 8 | Post-deployment verification | Architect / Release Manager (TestDriven prepares and reviews) | Post-deployment record, reviewed for completeness |
| 9 | Closure | Assignee | Acceptance assessed by SpecDriven; item closed in the tracker after approval |

## Loops

- **Defect**: any failed gate after stage 4 returns the item to stage 4 with a linked defect. Every later stage is repeated. See [Defects, rollback and hotfix](../procedures/defects-rollback-hotfix.md).
- **Leftover work**: at sprint end, the unfinished item stays in its sprint with its real status and a new linked task covers the rest. See [Leftover work](../procedures/leftover-work.md).

## Who provides the evidence after Production

TestDriven works only in sandboxes, so it cannot verify Production. The rule, introduced by the change [`bootstrap-delivery-framework`](../../openspec/changes/bootstrap-delivery-framework/proposal.md):

1. **Before the release**, TestDriven derives a read-only post-deployment checklist from the UAT cases.
2. **After the deployment**, the Architect / Release Manager (or the delegate named in the configuration) runs the checklist in Production and records the results.
3. TestDriven reviews the record for completeness; SpecDriven assesses acceptance from it; the assignee closes the item.
4. A business user may confirm in Production as an extra step. That confirmation is recorded but does not replace the checklist.
