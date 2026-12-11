# Tracker write approval

Applies to every write an agent makes in the work item tracker (for example Azure DevOps Server or TFS): create, update, link, comment, state change, assignment, iteration change. Spec: [`tracker-write-control`](../../openspec/specs/tracker-write-control/spec.md).

## Steps

1. The agent prepares the exact payload:

   ```text
   TRACKER WRITE REQUEST
   Item: <item-ref or "new">
   Action: <create | update | link | comment | state | assign | iteration>
   Fields: <field: old value -> new value>
   Comment: <full text, from a template>
   Reason: <one line>
   ```

2. The Architect / Release Manager reviews it and answers explicitly: approved, approved with edits, or rejected.
3. The agent writes exactly the approved content. If anything changed, it asks again.
4. The agent logs the write in `delivery/tracker-write-log.md`: time, item, action, approver role, summary.

## Rules

- One approval covers one write. Silence is not approval.
- Batch requests are allowed for review comfort, but each line is approved or rejected individually.
- Comments use the [templates](../templates/tracker-comments/README.md) in the team's working language.
