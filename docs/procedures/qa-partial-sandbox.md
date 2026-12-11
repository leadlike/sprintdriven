# QA in the partial-copy sandbox

| | |
| --- | --- |
| **Owner** | TestDriven |
| **Trigger** | HANDOFF from the assignee |
| **Gate** | QA evidence record with every case passed |
| **Spec** | [`test-evidence`](../../openspec/specs/test-evidence/spec.md) |

## Steps

1. Acknowledge the HANDOFF; reject it if the commit or components are missing.
2. Confirm the sprint branch is deployed to the partial-copy sandbox (alias `acme-partial` in the reference configuration).
3. Select or write the test cases in `delivery/tests/<capability>/` that cover the Definition of Done.
4. Run the automated tests (`sf apex run test --target-org acme-partial ...`) and the manual or scripted functional cases.
5. Record the [QA evidence](../templates/qa-evidence.md): environment, time, commit, cases, result per case, attachments. Label it **technical QA**.
6. On failure: record a defect, link it, and return the item to the assignee with a HANDOFF.
7. On success: HANDOFF to UAT in the full-copy sandbox.

Technical QA checks that the build behaves as specified. It is never a business sign-off.
