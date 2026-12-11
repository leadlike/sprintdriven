# Release decision and deployment

| | |
| --- | --- |
| **Owner** | Architect / Release Manager |
| **Trigger** | Release candidate with QA evidence and UAT sign-off for each included item |
| **Gate** | Release checklist passed and deployment record completed inside the window |
| **Spec** | [`release-management`](../../openspec/specs/release-management/spec.md) |

## Release decision

1. SprintDriven assembles the release candidate and the release notes.
2. TestDriven attaches QA evidence, UAT sign-offs and the post-deployment checklist.
3. SecureDriven confirms the latest security review status (PASS, PASS WITH FINDINGS or FAIL) without details.
4. The Architect / Release Manager walks through the [release checklist](../templates/release-checklist.md) and decides: release, release without some items, or postpone.

## Deployment window

The window is set in `config/delivery.config.yaml`. The reference configuration:

```yaml
deploymentWindow:
  timezone: UTC          # set your own IANA timezone
  earliestStart: "16:00"
  blockedWeekdays: [thursday]
```

A deployment outside the window is an exception: record the reason and the approval in the deployment record.

## Deployment

1. Merge the release into `main` and tag it (`release/<version>` in the private delivery repository).
2. Validate first (`sf project deploy validate` with the required tests), then quick-deploy the validated job, or deploy the approved package version.
3. Fill the [deployment record](../templates/deployment-record.md): version, items, components or package version, validation and deployment results, start and end times, rollback plan.
4. Run [post-deployment verification](post-deployment-verification.md) immediately.

Agents never deploy to Production and never hold Production deployment credentials.
