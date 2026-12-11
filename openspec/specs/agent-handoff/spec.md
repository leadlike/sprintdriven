# agent-handoff Specification

## Purpose

Defines the HANDOFF record that agents and humans use to pass work between roles, so that no stage starts without knowing what was done, what was verified and what is expected next.

## Requirements

### Requirement: HANDOFF at every role change

A HANDOFF SHALL be written whenever responsibility for a work item passes from one role to another.

#### Scenario: Specification ready

- **WHEN** SpecDriven finishes a specification
- **THEN** it writes a HANDOFF addressed to SprintDriven

### Requirement: HANDOFF content

A HANDOFF SHALL contain: the work item reference, the sender role, the receiver role, the stage being closed, what was done, what is VERIFIED with its evidence, what is NOT VERIFIED, open questions, the expected next action, and the decision required from a human, if any.

#### Scenario: HANDOFF without evidence links

- **WHEN** a HANDOFF claims a result as VERIFIED without an evidence link
- **THEN** the receiver treats the result as NOT VERIFIED and asks the sender for evidence

### Requirement: Acceptance by the receiver

The receiver SHALL acknowledge a HANDOFF before starting work, or reject it with a reason.

#### Scenario: Incomplete HANDOFF

- **WHEN** the receiver finds a mandatory field empty
- **THEN** it rejects the HANDOFF with the missing fields listed

### Requirement: Status block

Every agent report SHALL end with a status block listing Done, Waiting for, and Next.

#### Scenario: Agent report

- **WHEN** an agent finishes a run
- **THEN** its report ends with the three status lines
