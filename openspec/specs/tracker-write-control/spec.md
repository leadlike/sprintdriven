# tracker-write-control Specification

## Purpose

Defines how agents write to the work item tracker (for example Azure DevOps Server or TFS): never on their own, always with the exact content reviewed and explicitly approved by the Architect / Release Manager.

## Requirements

### Requirement: Explicit approval for every tracker write

Every tracker write (create, update, link, comment, state change, assignment) by an agent SHALL require the explicit approval of the Architect / Release Manager for that specific write.

#### Scenario: Agent proposes a state change

- **WHEN** an agent wants to move a work item to a new state
- **THEN** it presents the item, the current state, the target state and the comment, and writes nothing until approval

#### Scenario: Approval given for one write

- **WHEN** approval is given for one write
- **THEN** the approval does not extend to any other write, even a similar one

### Requirement: Review before write

The exact payload of a tracker write SHALL be shown for review before it is sent, and what is sent SHALL be identical to what was approved.

#### Scenario: Content changed after approval

- **WHEN** the content changes after approval
- **THEN** the agent asks for approval again before writing

### Requirement: Write log

Each approved tracker write SHALL be logged with the approver role, the time, the work item and a summary of the change.

#### Scenario: Audit of a sprint

- **WHEN** the Architect / Release Manager reviews a sprint
- **THEN** the write log lists every agent write and its approval

### Requirement: Standard comment templates

Tracker comments SHALL follow the versioned templates in `docs/templates/tracker-comments/`, in the team's working language.

#### Scenario: QA result comment

- **WHEN** TestDriven reports a QA result
- **THEN** the comment uses the QA result template with every placeholder filled
