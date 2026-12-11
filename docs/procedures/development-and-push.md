# Development and push

| | |
| --- | --- |
| **Owner** | Assignee |
| **Trigger** | HANDOFF from SprintDriven |
| **Gate** | Code pushed to the sprint branch, developer checks done, HANDOFF to TestDriven |

## Steps

1. Create a feature branch from the sprint branch: `feature/<item-ref>-<short-name>`.
2. Build in a developer sandbox or scratch org. Never develop in the partial-copy or full-copy sandboxes.
3. Retrieve and commit metadata in source format (`sf project retrieve start`), with meaningful commits.
4. Developer checks before push:
   - Apex tests for changed classes pass, with at least the org-required coverage and assertions on behavior.
   - Static analysis (for example Salesforce Code Analyzer) shows no new high-severity issue.
   - `sf project deploy validate` against the partial-copy sandbox succeeds.
5. Open a pull request into the sprint branch. Another developer or the Architect / Release Manager reviews it.
6. After merge, write a HANDOFF to TestDriven: commit, components, data or configuration steps, and test hints.

## Do not

- Push directly to `main` or to the sprint branch without review.
- Commit credentials, auth URLs, org IDs or real data.
