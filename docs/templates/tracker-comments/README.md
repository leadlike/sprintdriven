# Tracker comment templates

Standard comments that agents prepare for the work item tracker (for example Azure DevOps Server or TFS). Every comment is still a tracker write: it is posted only after explicit approval of its exact text ([procedure](../../procedures/tracker-write-approval.md)).

| Language | File |
| --- | --- |
| English (reference) | [`en/comments.md`](en/comments.md) |
| Hebrew (localized example) | [`he/comments.md`](he/comments.md) |

## Placeholders

`{commit}`, `{version}`, `{sprint}`, `{next_sprint}`, `{status}`, `{datetime}`, `{date}`, `{owner}`, `{assignee}`, `{approver_role}`, `{passed}`, `{total}`, `{failed_cases}`, `{defect_ref}`, `{new_task_ref}`, `{result}`, `{acceptance}`, `{done_summary}`, `{remaining_summary}` and `{..._link}` for links to evidence in the private delivery repository.

Every placeholder must be filled before the approval request. Never put personal data, credentials or production data in a comment.

## Adding a language

1. Copy `en/comments.md` to `<language-code>/comments.md`.
2. Translate the text, keep the template IDs and placeholders unchanged.
3. Add the folder to the language allowlist in [`scripts/lib/privacy-rules.mjs`](../../../scripts/lib/privacy-rules.mjs) if the script is not Latin.
4. Set `tracker.commentLocale` in `config/delivery.config.yaml`.
