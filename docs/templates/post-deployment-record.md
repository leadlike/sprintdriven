# Post-deployment record: <version>

| Field | Value |
| --- | --- |
| Type | Post-deployment verification |
| Environment | Production |
| Executed by | Architect / Release Manager (or delegate `<role>`) |
| Date and time | `<yyyy-mm-dd hh:mm tz>` |
| Checklist | `post-deployment-checklist.md` prepared by TestDriven |

## Results

| Step | Item | Check (read-only) | Result | Note |
| --- | --- | --- | --- | --- |
| S1 | all | Login and main app navigation | PASS | |
| 1 | `<item-ref>` | <check> | PASS | |

## Optional business confirmation

<Role, time, comment, or "None">. This confirmation does not replace the checklist.

## Outcome

- [ ] All steps passed
- [ ] Failure: rollback / fix-forward / accept and track (decision and reason)

## Review

- Completeness confirmed by TestDriven on `<date>`
- Acceptance assessed by SpecDriven on `<date>`: MET / NOT MET / NOT VERIFIED
