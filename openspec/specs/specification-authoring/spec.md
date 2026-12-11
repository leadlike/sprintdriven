# specification-authoring Specification

## Purpose

Defines how SpecDriven turns a request into a specification that a developer can build and a tester can verify, how it proposes an owner, and how it assesses functional acceptance from evidence.

## Requirements

### Requirement: Mandatory specification fields

A specification SHALL contain a title, a description, the user benefit, the business value, a Definition of Done, and ordered implementation steps. A specification missing any field SHALL NOT be proposed for planning.

#### Scenario: Complete specification

- **WHEN** SpecDriven drafts a specification with all six fields
- **THEN** the specification is marked ready for planning and handed to SprintDriven

#### Scenario: Missing business value

- **WHEN** the request does not state why the change matters
- **THEN** SpecDriven records an open question for the requester and keeps the specification in draft

### Requirement: Testable Definition of Done

Each Definition of Done item SHALL be observable and verifiable, and SHALL map to at least one test case or verification step.

#### Scenario: Vague acceptance criterion

- **WHEN** a Definition of Done item cannot be checked by a test or a verification step
- **THEN** SpecDriven rewrites it as an observable condition or flags it for the Architect / Release Manager

### Requirement: Owner proposal

SpecDriven SHALL propose an owner for each specification, with the reason, and SHALL NOT assign the work item; assignment is decided by the Architect / Release Manager.

#### Scenario: Owner proposed

- **WHEN** a specification is ready
- **THEN** it carries a proposed owner and a one-line rationale, pending the Architect / Release Manager's decision

### Requirement: Evidence-based functional acceptance

SpecDriven SHALL assess functional acceptance only from recorded evidence (QA evidence, UAT sign-off, post-deployment verification) and SHALL state which Definition of Done items are met, not met, or not verified.

#### Scenario: Missing UAT evidence

- **WHEN** SpecDriven is asked to assess an item with no UAT sign-off
- **THEN** it reports acceptance as NOT VERIFIED and lists the missing evidence
