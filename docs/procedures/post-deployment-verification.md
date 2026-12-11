# Post-deployment verification

| | |
| --- | --- |
| **Owner** | Architect / Release Manager (or the configured delegate) |
| **Prepared and reviewed by** | TestDriven (sandbox only) |
| **Trigger** | Production deployment completed |
| **Gate** | Post-deployment record, reviewed for completeness by TestDriven |

## Before the release (TestDriven)

1. Derive `delivery/releases/<version>/post-deployment-checklist.md` from the UAT cases of the included items.
2. Make every step read-only (open a page, check a field, run a report or query), or name a dedicated test record and how to remove it.
3. Add the generic smoke checks: login, main app navigation, key flows active, scheduled jobs present, integrations reachable.
4. Timebox the checklist (target: 30 minutes or less).

## After the deployment (Architect / Release Manager)

1. Run each step in Production and record PASS or FAIL with a short note and, if useful, a masked screenshot.
2. Save the [post-deployment record](../templates/post-deployment-record.md) next to the deployment record.
3. On any FAIL: decide between rollback and fix-forward (see [Defects, rollback and hotfix](defects-rollback-hotfix.md)). The item returns to development with a linked defect and stays open.

## Review

1. TestDriven checks that every step has a result and that evidence types are not mixed. Missing record at the end of the next working day: report NOT VERIFIED.
2. SpecDriven assesses acceptance item by item from the record.
3. The assignee closes the item after the assessment (see [Closure](closure.md)).

An optional business confirmation in Production is recorded as such. It does not replace the checklist.
