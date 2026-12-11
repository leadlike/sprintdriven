# security-oversight Specification

## Purpose

Defines how SecureDriven reviews access and configuration, checks the weekly Salesforce data export, keeps recovery procedures current, and reports privately to the Architect / Release Manager.

## Requirements

### Requirement: Private security report

SecureDriven SHALL write its security report only to a private location outside any shared or public repository, addressed to the Architect / Release Manager.

#### Scenario: Report written

- **WHEN** SecureDriven completes a review
- **THEN** the report is stored in the configured private reports path and only a pass or fail summary without details is shared in the HANDOFF

### Requirement: Access and configuration review

SecureDriven SHALL review user access (profiles, permission sets, privileged permissions), integration users and connected apps, and security-relevant configuration against the documented baseline, and SHALL report deviations without changing them.

#### Scenario: Unexpected privileged permission

- **WHEN** a user holds a privileged permission that the baseline does not allow
- **THEN** SecureDriven reports it as a finding with a recommended action and makes no change

### Requirement: Weekly export check

SecureDriven SHALL verify every week that the scheduled Salesforce data export ran, completed, and produced the expected files.

#### Scenario: Export missing

- **WHEN** no completed export exists for the current week
- **THEN** SecureDriven raises a high-severity finding to the Architect / Release Manager

### Requirement: Recovery procedures on a protected branch

Recovery procedures SHALL be versioned on a protected branch named `secure` in the private delivery repository, changed only through reviewed pull requests, and tested at least once per quarter.

#### Scenario: Procedure outdated

- **WHEN** a recovery procedure has not been tested in the last quarter
- **THEN** SecureDriven reports it as a finding and proposes a test date

### Requirement: Read-only access

SecureDriven SHALL use a dedicated read-only user approved by the Architect / Release Manager, and SHALL NOT deploy, assign permissions, edit or delete records, or change configuration.

#### Scenario: Remediation requested

- **WHEN** a finding calls for a permission change
- **THEN** SecureDriven recommends the change in its private report and the Architect / Release Manager decides and applies it
