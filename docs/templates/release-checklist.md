# Release checklist: <version>

| Check | Owner | Result |
| --- | --- | --- |
| Every included item has QA evidence (partial-copy sandbox) | TestDriven | ☐ |
| Every included item has a UAT sign-off (full-copy sandbox) | TestDriven | ☐ |
| Release notes ready | SprintDriven | ☐ |
| Post-deployment checklist ready and read-only | TestDriven | ☐ |
| Latest security review status known (PASS / PASS WITH FINDINGS / FAIL) | SecureDriven | ☐ |
| Destructive changes listed, with backup or recovery path | Architect / RM | ☐ |
| Validation against Production succeeded (required tests run) | Architect / RM | ☐ |
| Rollback plan written | Architect / RM | ☐ |
| Deployment inside the window (or exception recorded) | Architect / RM | ☐ |
| Communication to users prepared, if needed | Architect / RM | ☐ |

Decision: ☐ Release ☐ Release without `<items>` ☐ Postpone

Decided by the Architect / Release Manager on `<date>`.
