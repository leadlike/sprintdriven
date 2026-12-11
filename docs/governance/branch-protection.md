# Branch protection

Recommended settings for this framework repository and for your private delivery repository. Apply them with a repository ruleset (Settings, Rules, Rulesets) or with classic branch protection.

## `main`

- Require a pull request before merging, with at least one approval.
- Dismiss stale approvals when new commits are pushed.
- Require review from code owners (`.github/CODEOWNERS`).
- Require status checks to pass: the `CI` workflow jobs (`lint-and-validate`, `privacy-and-secrets`, `unit-tests`).
- Require branches to be up to date before merging.
- Require conversation resolution.
- Require linear history.
- Block force pushes and deletions.
- Do not allow bypassing the above, including for administrators, except in a recorded emergency.

## `secure` (private delivery repository only)

- Same as `main`, and restrict who can push to the Architect / Release Manager.

## Repository settings

- Enable secret scanning and push protection.
- Enable Dependabot alerts and security updates.
- Enable private vulnerability reporting (used by [SECURITY.md](../../SECURITY.md)).
- Allow squash merge only; automatically delete head branches.

## Applying with the GitHub CLI

```bash
gh api -X POST repos/<owner>/<repo>/rulesets --input ruleset-main.json
```

where `ruleset-main.json` encodes the rules above. Check the ruleset in the web interface after applying it.
