# Intake and specification

| | |
| --- | --- |
| **Owner** | SpecDriven (drafts), Architect / Release Manager (approves) |
| **Trigger** | A request accepted into scope by the Architect / Release Manager |
| **Gate** | Valid OpenSpec change with the six mandatory fields, approved |
| **Spec** | [`specification-authoring`](../../openspec/specs/specification-authoring/spec.md) |

## Steps

1. The Architect / Release Manager accepts the request into scope, sets a priority and passes it to SpecDriven.
2. SpecDriven reads the established capabilities in `openspec/specs/` to find the ones affected.
3. SpecDriven creates the change: `npx openspec new change "<change-id>"`. Use a short kebab-case verb phrase, for example `add-case-escalation-rule`.
4. SpecDriven writes `proposal.md`, the spec deltas (`ADDED`, `MODIFIED`, `REMOVED` or `RENAMED Requirements`), `design.md` when the change is not trivial, and `tasks.md`.
5. SpecDriven fills the [specification template](../templates/specification.md): title, description, user benefit, business value, Definition of Done, steps.
6. Every Definition of Done item must be observable. Each maps to at least one test case.
7. SpecDriven proposes an owner with a one-line reason (skills, current load, context).
8. SpecDriven runs `npx openspec validate <change-id> --strict`. It fixes every error before going further.
9. Open questions go back to the requester; the change stays in draft until they are answered.
10. The Architect / Release Manager reviews, approves the specification and assigns the owner.
11. SpecDriven writes a [HANDOFF](handoff.md) to SprintDriven.

## Do not

- Invent business value or acceptance criteria.
- Assign the item. Proposing is the limit.
- Write to the tracker. Prepare the comment with a [template](../templates/tracker-comments/README.md) and ask for approval.
