# Tracker comments (English)

## spec-ready

```text
[SPEC READY] Specification approved
Change: {change_id}
Proposed owner: {owner}
Specification: {spec_link}
Next: sprint planning (SprintDriven)
```

## qa-passed

```text
[QA PASSED] Partial-copy sandbox
Build: {commit}
Cases: {passed}/{total} passed
Evidence: {evidence_link}
Next: UAT in the full-copy sandbox ({owner})
```

## qa-failed

```text
[QA FAILED] Partial-copy sandbox
Build: {commit}
Failed cases: {failed_cases}
Linked defect: {defect_ref}
Returned to development ({assignee})
Evidence: {evidence_link}
```

## uat-ready

```text
[UAT READY] Full-copy sandbox
Build: {commit}
UAT script: {uat_script_link}
Business approver: {approver_role}
```

## uat-signed-off

```text
[UAT SIGNED OFF] Full-copy sandbox
Signed off by: {approver_role} on {date}
Evidence: {evidence_link}
Included in release candidate {version}
```

## deployed

```text
[DEPLOYED] Production
Release: {version}
Date and time: {datetime}
Deployment record: {deployment_record_link}
Post-deployment verification: in progress
```

## post-deployment-verified

```text
[VERIFIED IN PRODUCTION]
Result: {result}
Post-deployment record: {record_link}
Functional acceptance: {acceptance}
```

## leftover

```text
[LEFTOVER] Remaining work moved
This item stays in sprint {sprint} with status {status}.
Remaining work is covered by the new linked task {new_task_ref} (sprint {next_sprint}).
Done: {done_summary}
Remaining: {remaining_summary}
```

## closed

```text
[CLOSED]
Functional acceptance: met (all Definition of Done items)
Evidence: spec {spec_link} | QA {qa_link} | UAT {uat_link} | deployment {deploy_link} | verification {verify_link}
```
