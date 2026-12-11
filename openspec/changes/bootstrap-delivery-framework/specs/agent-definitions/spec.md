# Spec Delta

## Purpose

Defines how the four Kiro agent definitions are versioned, constrained to least privilege, verified against the installed Kiro version, and scheduled, so that the agents in use are always the reviewed ones.

## ADDED Requirements

### Requirement: Versioned agent definitions

Each agent (SpecDriven, SprintDriven, TestDriven, SecureDriven) SHALL have its definition and prompt versioned in `agents/`, with a semantic version recorded in the definition description, and changes SHALL go through a reviewed pull request approved by the Architect / Release Manager.

#### Scenario: Prompt edited locally

- **WHEN** an installed agent definition differs from the versioned one
- **THEN** the verification procedure reports the drift and the versioned definition prevails until a pull request is approved

### Requirement: Least-privilege tool settings

Each agent definition SHALL list only the tools its role needs, SHALL auto-approve only read-only tools, and SHALL restrict file writes and shell commands to the paths and commands of its role. Granting a new tool or path SHALL require the Architect / Release Manager's approval in the pull request.

#### Scenario: TestDriven tries to write outside its paths

- **WHEN** TestDriven attempts to write outside the test and evidence paths
- **THEN** the write is denied by the tool settings

### Requirement: Verification against the installed Kiro version

Before first use and after every Kiro upgrade, the installed Kiro version and the installed definitions SHALL be recorded and compared with the versioned definitions, and each agent SHALL be run once on the sample work item with the run evidence attached.

#### Scenario: Kiro upgraded

- **WHEN** Kiro is upgraded
- **THEN** agents stay at their current autonomy level and no level is raised until verification evidence is recorded

### Requirement: Declared and evidenced schedule

Any scheduled (for example nightly) agent run SHALL be declared in the delivery configuration with its agent, time and scope, and SHALL produce a run report. A declared schedule without a run report SHALL be reported as NOT VERIFIED.

#### Scenario: Nightly run missing

- **WHEN** a declared nightly run has no report for the previous night
- **THEN** the morning HANDOFF lists the schedule as NOT VERIFIED
