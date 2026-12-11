# Defects, rollback and hotfix

## Defects before Production

1. Whoever finds the defect (TestDriven, the business approver) records it: steps to reproduce, expected, actual, environment, evidence.
2. The defect is linked to the item. The item returns to development.
3. After the fix, the item repeats QA in the partial-copy sandbox and then UAT in the full-copy sandbox.

## Failure after a production deployment

The Architect / Release Manager decides within the timebox set in the configuration:

| Option | When | How |
| --- | --- | --- |
| **Rollback** | The failure blocks users or corrupts data, and the rollback plan is safe | Redeploy the previous release tag (validated, then quick-deploy) or roll back the package version, then record it |
| **Fix-forward** | The failure is contained and a fix is small and testable today | Hotfix procedure below |
| **Accept and track** | Cosmetic or low-impact | Defect in the next sprint, decision recorded |

Destructive changes (deleted fields, objects or data) are not reversible by redeploying. The release checklist requires a data backup or a recovery path before any destructive change.

## Hotfix

1. Branch `hotfix/<item-ref>` from `main` at the release tag.
2. Fix, test in the partial-copy sandbox, and get a business confirmation in the full-copy sandbox when the change is functional.
3. The Architect / Release Manager approves and deploys. A hotfix outside the window is a recorded exception.
4. Merge the hotfix back into `main` and into the active sprint branch.
5. Run the relevant post-deployment checks and record them.
