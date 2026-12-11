# delivery-lifecycle Specification

## Purpose

Defines the ordered stages of the Salesforce delivery cycle, the gate that closes each stage, and the role that owns it, so that every work item follows the same path from request to closure and can be audited afterwards.

## Requirements

### Requirement: Ordered delivery stages

Every work item SHALL move through these stages in order: request, specification, planning, development and push, QA in the partial-copy sandbox, UAT in the full-copy sandbox, release decision and deployment, post-deployment verification, closure. A stage SHALL NOT start before the gate of the previous stage is recorded.

#### Scenario: Item skips QA

- **WHEN** a work item is proposed for UAT without recorded QA evidence from the partial-copy sandbox
- **THEN** TestDriven refuses to start UAT and records the missing gate in a HANDOFF to the owner

#### Scenario: Item follows the full path

- **WHEN** each stage records its gate evidence in order
- **THEN** the item reaches closure with a complete evidence trail linked from the work item

### Requirement: Single accountable owner per stage

Each stage SHALL have exactly one accountable owner: the Architect / Release Manager for scope, assignment, release decision and production deployment; SpecDriven for specifications and functional acceptance assessment; SprintDriven for planning and sprint closure; the assignee for development, push and closure; TestDriven for QA and UAT evidence; SecureDriven for security review.

#### Scenario: Two roles claim the same stage

- **WHEN** a HANDOFF assigns the same stage to two roles
- **THEN** the HANDOFF is rejected and the Architect / Release Manager arbitrates

### Requirement: Human authority over irreversible actions

Agents SHALL NOT deploy to Production, write to the work item tracker, change user access, or delete data without the explicit, recorded approval of the Architect / Release Manager.

#### Scenario: Agent prepares a tracker update

- **WHEN** an agent has a tracker comment or field change ready
- **THEN** it presents the exact content for review and writes it only after explicit approval

#### Scenario: Agent is asked to deploy

- **WHEN** any request asks an agent to deploy to Production
- **THEN** the agent declines and prepares the deployment record template for the Architect / Release Manager instead

### Requirement: Defect loop

A defect found in QA, UAT or post-deployment verification SHALL return the item to development with a linked defect record, and the item SHALL repeat every later stage it had already passed.

#### Scenario: Defect found in UAT

- **WHEN** UAT in the full-copy sandbox fails an acceptance criterion
- **THEN** the item returns to development, a defect is linked, and QA in the partial-copy sandbox is repeated before UAT resumes
