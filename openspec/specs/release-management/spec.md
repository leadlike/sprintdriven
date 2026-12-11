# release-management Specification

## Purpose

Defines how the release decision is made, who deploys to Production and when, and what record a deployment leaves, so that every production change is deliberate, timed and traceable.

## Requirements

### Requirement: Human release decision

Only the Architect / Release Manager SHALL decide to release, based on QA evidence, UAT sign-off, the security review status and the release notes.

#### Scenario: Release requested without UAT sign-off

- **WHEN** a release is requested and an included item has no UAT sign-off
- **THEN** the release checklist shows the item as blocking and the Architect / Release Manager decides to exclude it or postpone

### Requirement: Manual production deployment

Production deployments SHALL be performed manually by the Architect / Release Manager. Agents SHALL NOT hold Production deployment credentials.

#### Scenario: Deployment executed

- **WHEN** the release is approved
- **THEN** the Architect / Release Manager deploys and records a deployment record

### Requirement: Configurable deployment window

Production deployments SHALL happen only inside the deployment window defined in the delivery configuration. The reference configuration allows deployments from 16:00 local time and blocks Thursdays. Any deployment outside the window SHALL be recorded as an exception with its reason.

#### Scenario: Deployment on a blocked day

- **WHEN** a deployment is planned on a blocked weekday
- **THEN** the release checklist flags it and requires a recorded exception approved by the Architect / Release Manager

#### Scenario: Deployment inside the window

- **WHEN** a deployment is planned after the configured start time on an allowed day
- **THEN** the release checklist marks the window check as passed

### Requirement: Deployment record

Each production deployment SHALL leave a deployment record with the release version, the included work items, the deployed components or package version, the validation or quick-deploy result, the start and end time, and the rollback plan.

#### Scenario: Record incomplete

- **WHEN** a deployment record lacks the rollback plan
- **THEN** post-deployment verification cannot start until the record is completed
