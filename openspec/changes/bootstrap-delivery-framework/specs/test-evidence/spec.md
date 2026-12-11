# Spec Delta

## ADDED Requirements

### Requirement: Post-deployment verification checklist

Before each release, TestDriven SHALL derive a post-deployment verification checklist from the UAT cases of the included items. Each step SHALL be executable in Production without creating or changing business data, or SHALL state the test record to use and how to remove it. TestDriven SHALL prepare the checklist from sandbox evidence only and SHALL NOT access Production.

#### Scenario: Checklist prepared

- **WHEN** the release candidate is frozen
- **THEN** a checklist with one or more steps per included item is attached to the release record for the Architect / Release Manager

#### Scenario: Step would change business data

- **WHEN** a UAT case creates or edits business records
- **THEN** the checklist step is rewritten as a read-only check or names a dedicated test record and its cleanup
