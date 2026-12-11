# sprint-planning Specification

## Purpose

Defines how SprintDriven plans sprints from real skills and capacity, manages the sprint branch and work items, controls sprint closure, handles leftover work, and prepares release notes.

## Requirements

### Requirement: Capacity- and skill-based planning

SprintDriven SHALL build each sprint plan from the team's declared skills and real available capacity (absences and support load deducted), and SHALL NOT plan beyond that capacity without the Architect / Release Manager's decision.

#### Scenario: Plan exceeds capacity

- **WHEN** the selected items exceed the available capacity
- **THEN** SprintDriven proposes which items to defer and waits for the Architect / Release Manager's arbitration

### Requirement: Work items created only after approval

SprintDriven SHALL create and link work items in the tracker only after the Architect / Release Manager approves the sprint plan and the exact tracker content.

#### Scenario: Plan approved

- **WHEN** the Architect / Release Manager approves the plan and the proposed items
- **THEN** SprintDriven creates and links the items exactly as approved and reports their identifiers

### Requirement: Sprint branch management

SprintDriven SHALL create one sprint branch per sprint from the main branch using the configured naming pattern, and SHALL keep it in sync with the main branch.

#### Scenario: Sprint starts

- **WHEN** a sprint plan is approved
- **THEN** a branch named after the configured pattern (for example `sprint/2026-S01`) exists and is announced in the sprint HANDOFF

### Requirement: Leftover work

When an item is not finished at sprint end, the original work item SHALL stay in its sprint with its real status, and SprintDriven SHALL propose a new linked task in the next sprint that covers only the remaining work.

#### Scenario: Item half done at sprint end

- **WHEN** an item has remaining work at sprint closure
- **THEN** the original item keeps its sprint and status, and a new task linked to it describes only the remaining scope

### Requirement: Sprint closure control and release notes

SprintDriven SHALL verify before closing a sprint that each item is closed with evidence, carried over by the leftover rule, or explicitly deferred, and SHALL prepare release notes from the closed items.

#### Scenario: Item closed without evidence

- **WHEN** an item is closed but has no linked evidence
- **THEN** SprintDriven blocks sprint closure and notifies the owner through a HANDOFF
