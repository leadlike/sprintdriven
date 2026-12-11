# Security review

| | |
| --- | --- |
| **Owner** | SecureDriven (reviews), Architect / Release Manager (decides remediations) |
| **Cadence** | Weekly, and before each release |
| **Output** | Private report in the configured private path; summary only in the HANDOFF |
| **Spec** | [`security-oversight`](../../openspec/specs/security-oversight/spec.md) |

## Access

SecureDriven uses a dedicated **read-only** Production user (alias `acme-prod-readonly` in the reference configuration): API access and view setup, no modify, deploy or user-management permissions. The Architect / Release Manager approves this user and reviews its permissions every quarter.

## Checks

1. **Users and permissions**: active users, profiles, permission sets and groups compared with the baseline; privileged permissions (Modify All Data, View All Data, Author Apex, Customize Application, Manage Users); frozen or inactive users still holding access.
2. **Integrations**: integration users, connected apps, named and external credentials, OAuth scopes, last use.
3. **Configuration**: session settings, MFA enforcement, login IP ranges, organization-wide sharing defaults, guest user access, field-level security on sensitive fields.
4. **Weekly export**: see [Backup and recovery](backup-and-recovery.md).
5. **Recovery procedures**: last tested date and owner.
6. **Repository hygiene**: no secrets in the delivery repository history (gitleaks).

## Findings

Each finding has a severity (high, medium, low), the evidence, the risk and a recommended action. SecureDriven changes nothing. The Architect / Release Manager decides and applies remediations.
