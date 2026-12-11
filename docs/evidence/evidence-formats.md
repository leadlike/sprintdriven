# Evidence formats

Evidence proves that a gate was passed. Spec: [`test-evidence`](../../openspec/specs/test-evidence/spec.md).

## Types

| Type | Environment | Produced by | Proves | Template |
| --- | --- | --- | --- | --- |
| Technical QA | Partial-copy sandbox | TestDriven | The build behaves as specified | [QA evidence](../templates/qa-evidence.md) |
| Business UAT | Full-copy sandbox | Business UAT approver, recorded by TestDriven | The business accepts the behavior | [UAT sign-off](../templates/uat-signoff.md) |
| Deployment | Production | Architect / Release Manager | What was deployed, when, with which result | [Deployment record](../templates/deployment-record.md) |
| Post-deployment verification | Production | Architect / Release Manager, reviewed by TestDriven | The release works in Production | [Post-deployment record](../templates/post-deployment-record.md) |

One record has exactly one type. Never reuse a record as another type.

## Mandatory fields for every record

- Work item reference(s)
- Type
- Environment (alias, never an instance URL)
- Date and time with timezone
- Role of the person or agent who produced it
- Build reference: commit SHA, release tag or package version
- Cases or steps run, with the result of each (PASS, FAIL, BLOCKED, NOT RUN)
- Location of attachments
- Status line: VERIFIED or NOT VERIFIED, and why

## Storage

`delivery/evidence/<item-ref>/<yyyy-mm-dd>-<type>.md` in the private delivery repository, attachments in `delivery/evidence/<item-ref>/attachments/`. Releases: `delivery/releases/<version>/`.

## Data rules

- No personal data, no real customer records, no production data in sandboxes evidence. Use test data or mask it before saving.
- No credentials, tokens, session IDs, org IDs or instance URLs in text or screenshots.
- Keep evidence for the retention period set in the configuration.
