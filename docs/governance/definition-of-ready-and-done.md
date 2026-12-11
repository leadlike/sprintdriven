# Definition of Ready and Definition of Done

## Definition of Ready (before planning)

An item is ready for sprint planning when:

- [ ] Its OpenSpec change validates with `--strict`.
- [ ] Title, description, user benefit, business value, Definition of Done and steps are filled.
- [ ] Every Definition of Done item is observable and mapped to a test case.
- [ ] Dependencies and data or configuration needs are listed.
- [ ] An owner is proposed and the Architect / Release Manager has approved the specification.
- [ ] Open questions are answered or explicitly accepted as risks.

## Definition of Done (team level)

An item is done when:

- [ ] Code is reviewed and merged into the sprint branch.
- [ ] Apex tests pass with assertions on behavior and at least the org-required coverage.
- [ ] Static analysis shows no new high-severity issue.
- [ ] QA evidence (partial-copy sandbox) is recorded and passed.
- [ ] UAT sign-off (full-copy sandbox) is recorded.
- [ ] The item is deployed to Production inside the window, with a deployment record.
- [ ] Post-deployment verification is recorded and reviewed.
- [ ] SpecDriven reports every item-level Definition of Done item as MET.
- [ ] Documentation and release notes are updated.
- [ ] The item is closed in the tracker with links to its evidence.
