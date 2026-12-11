# Handoff

A HANDOFF passes responsibility for a work item from one role to another. Spec: [`agent-handoff`](../../openspec/specs/agent-handoff/spec.md). Template: [`docs/templates/handoff.md`](../templates/handoff.md).

## When

At every change of owner: SpecDriven to SprintDriven, SprintDriven to assignee, assignee to TestDriven, TestDriven to the Architect / Release Manager, and back on any defect.

## Where

In the private delivery repository: `delivery/handoffs/<yyyy-mm-dd>-<item-ref>-<from>-to-<to>.md`. A link to the HANDOFF goes in the tracker comment, after approval.

## Rules

1. Every mandatory field is filled. "None" is a valid value; an empty field is not.
2. VERIFIED results carry an evidence link. Without a link, the receiver reads them as NOT VERIFIED.
3. The receiver acknowledges (`Accepted by <role> at <time>`) or rejects with the missing fields.
4. A HANDOFF never carries secrets, credentials or personal data.
