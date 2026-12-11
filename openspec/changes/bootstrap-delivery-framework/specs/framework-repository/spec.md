# Spec Delta

## Purpose

Defines the content rules, quality gates and release process of the public framework repository, so that it stays valid, reusable and free of any personal or confidential information.

## ADDED Requirements

### Requirement: No personal or confidential data

The repository SHALL NOT contain names of employers, clients or individuals, real work item identifiers, org IDs, instance URLs, email addresses, phone numbers, credentials, or text copied from real tickets. Examples SHALL use the neutral organization "Acme Salesforce Hub".

#### Scenario: Pull request adds an email address

- **WHEN** a pull request adds a line that matches the email pattern outside the allowlist
- **THEN** the privacy scan fails and the pull request cannot be merged

### Requirement: Blocking quality gates

Every push and pull request SHALL run Markdown lint, a local link check, OpenSpec strict validation, agent definition validation, configuration validation, the privacy scan, a secret scan and the unit tests, and a failure of any gate SHALL block the merge.

#### Scenario: Invalid spec delta

- **WHEN** a change adds a requirement without a scenario
- **THEN** OpenSpec strict validation fails in CI

### Requirement: Semantic versioning and changelog

Releases SHALL follow Semantic Versioning, SHALL be tagged `vMAJOR.MINOR.PATCH`, and SHALL be described in CHANGELOG.md before the tag is pushed.

#### Scenario: Tag without changelog entry

- **WHEN** a tag is pushed whose version has no CHANGELOG.md section
- **THEN** the release workflow fails and no release is published
