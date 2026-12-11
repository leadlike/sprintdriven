# UAT in the full-copy sandbox

| | |
| --- | --- |
| **Owner** | TestDriven (organizes and records), business UAT approver (signs off) |
| **Trigger** | QA passed in the partial-copy sandbox |
| **Gate** | UAT sign-off by the named business approver |

## Steps

1. Confirm the same commit that passed QA is deployed to the full-copy sandbox (alias `acme-full`).
2. Prepare the UAT script from the Definition of Done, in business language, with test data that contains no personal data.
3. The business UAT approver runs the script or watches it run, and records the result per step.
4. TestDriven records the [UAT sign-off](../templates/uat-signoff.md) and labels it **business UAT**.
5. On rejection: record the defect, return the item to development, and repeat QA before UAT resumes.
6. On sign-off: add the item's UAT cases to the release candidate, for the post-deployment checklist.
