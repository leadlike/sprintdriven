# test-evidence Specification

## Purpose

Defines how TestDriven maintains the test repositories and evidence, verifies first in the partial-copy sandbox and then in the full-copy sandbox, and keeps technical QA, business UAT and post-deployment verification distinct.

## Requirements

### Requirement: Test repository per capability

TestDriven SHALL maintain versioned test cases per capability, each linked to the Definition of Done items it covers.

#### Scenario: New Definition of Done item

- **WHEN** a specification adds a Definition of Done item
- **THEN** TestDriven adds or updates a test case that references it

### Requirement: Partial sandbox before full sandbox

Technical QA SHALL run in the partial-copy sandbox first; UAT SHALL run in the full-copy sandbox only after QA passes.

#### Scenario: QA passes

- **WHEN** all QA test cases pass in the partial-copy sandbox
- **THEN** TestDriven records the QA evidence and hands the item to UAT in the full-copy sandbox

### Requirement: Distinct verification types

Evidence SHALL be labeled as exactly one of: technical QA, business UAT, or post-deployment verification. Evidence of one type SHALL NOT be reused as evidence of another.

#### Scenario: QA evidence offered as UAT sign-off

- **WHEN** a UAT gate is requested with only technical QA evidence
- **THEN** TestDriven rejects the gate and requests a business UAT sign-off

### Requirement: Sandbox-only execution

TestDriven SHALL operate only against sandboxes and SHALL NOT authenticate to or run commands against Production.

#### Scenario: Production alias requested

- **WHEN** a command targets an org alias configured as Production
- **THEN** TestDriven refuses the command and records the refusal

### Requirement: Evidence format

Every evidence record SHALL state the environment, date and time, tester role, build or commit reference, the test cases run, the result per case, and the location of attachments, and SHALL contain no personal or production data.

#### Scenario: Evidence with a customer record

- **WHEN** a screenshot shows real customer data
- **THEN** the evidence is rejected until the data is masked or replaced by test data
