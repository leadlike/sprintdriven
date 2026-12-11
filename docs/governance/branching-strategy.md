# Branching strategy

For the private delivery repository that holds the Salesforce metadata.

| Branch | Purpose | Created by | Merges into | Protection |
| --- | --- | --- | --- | --- |
| `main` | Production state; every release is tagged here | Repository setup | - | Protected, pull request and review required, no force-push |
| `sprint/<year>-S<nn>` | Integration branch of one sprint | SprintDriven, after plan approval | `main` at release | Pull request required |
| `feature/<item-ref>-<name>` | One work item | Assignee | Sprint branch | - |
| `hotfix/<item-ref>` | Urgent production fix | Assignee, on Architect / RM decision | `main` and the active sprint branch | - |
| `secure` | Recovery procedures and security baseline (no secrets) | Repository setup | - | Protected, restricted to the Architect / RM, reviewed pull requests only |

## Tags

- `release/<version>` on `main` for each production release.
- The framework repository itself uses `v<MAJOR>.<MINOR>.<PATCH>` ([versioning](versioning-and-releases.md)).

## Rules

- Never force-push shared branches.
- Keep the sprint branch in sync with `main` (merge `main` into it after each hotfix).
- Delete feature branches after merge.
