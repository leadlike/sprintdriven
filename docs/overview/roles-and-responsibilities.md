# Roles and responsibilities

R = responsible (does the work), A = accountable (decides, one per row), C = consulted, I = informed.

| Activity | Architect / RM | SpecDriven | SprintDriven | TestDriven | SecureDriven | Assignee | Business approver |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Accept request into scope | A, R | C | I | | | | C |
| Write specification | A | R | I | C | C | C | C |
| Propose owner | A | R | C | | | I | |
| Assign owner | A, R | C | C | | | I | |
| Sprint plan within capacity | A | C | R | | | C | |
| Create and link tracker items | A (approves each write) | | R | | | I | |
| Sprint branch | A | | R | | | I | |
| Develop and push | I | C | | C | | A, R | |
| QA in partial-copy sandbox | I | | | A, R | | C | |
| UAT in full-copy sandbox | I | C | | R | | C | A |
| Post-deployment checklist | C | C | | A, R | | | |
| Release decision | A, R | C | C | C | C | I | I |
| Production deployment | A, R | | | | | I | I |
| Post-deployment verification | A, R | | | C (completeness) | | I | C (optional) |
| Functional acceptance assessment | A | R | | C | | I | C |
| Closure | I | C | C | | | A, R | I |
| Release notes | A | C | R | C | | C | I |
| Security review and report | A | | | | R | | |
| Weekly export check | A | | | | R | | |
| Recovery procedures | A | | | | R | | |

## The human role

The framework is built around one person who is at the same time **architect**, **team lead** and **release manager**. A larger team can split the role; the framework only requires that each row keeps exactly one accountable person.

## Agents and the assignee

The assignee is a developer. Agents never develop or push production code in this framework; the developer owns development, push, defect fixes and closure.
