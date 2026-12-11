# Spec Delta

## ADDED Requirements

### Requirement: Post-deployment evidence ownership

After each production deployment, the Architect / Release Manager (or the delegate named in the delivery configuration) SHALL execute the post-deployment verification checklist in Production and record the results with the deployment record. TestDriven SHALL review the returned record for completeness, SpecDriven SHALL assess functional acceptance from it, and the assignee SHALL close the item only after that assessment.

#### Scenario: Verification completed

- **WHEN** the Architect / Release Manager records every checklist step as passed
- **THEN** TestDriven confirms completeness, SpecDriven reports acceptance, and the assignee closes the item

#### Scenario: Verification step fails

- **WHEN** a checklist step fails in Production
- **THEN** the Architect / Release Manager decides between rollback and a fix-forward, the item returns to development with a linked defect, and the item is not closed

#### Scenario: Evidence not returned

- **WHEN** no post-deployment record exists by the end of the next working day
- **THEN** TestDriven reports the item as NOT VERIFIED in its HANDOFF and the item stays open
