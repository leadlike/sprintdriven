# Closure

| | |
| --- | --- |
| **Owner** | Assignee |
| **Trigger** | SpecDriven reports acceptance as MET for every Definition of Done item |
| **Gate** | Item closed in the tracker with links to its evidence, after approval of the tracker write |

## Steps

1. Check that the item links to: the specification, QA evidence, UAT sign-off, deployment record and post-deployment record.
2. Prepare the closure comment with the [closure template](../templates/tracker-comments/README.md).
3. The tracker write follows [tracker write approval](tracker-write-approval.md).
4. Close the item. SprintDriven counts it as done for the sprint.

If any Definition of Done item is NOT MET or NOT VERIFIED, the item stays open. Remaining work follows the [leftover rule](leftover-work.md).
