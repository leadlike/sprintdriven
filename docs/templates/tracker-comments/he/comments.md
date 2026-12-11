# Tracker comments (Hebrew)

Localized example of [the English reference](../en/comments.md). Template IDs and placeholders are unchanged.

## spec-ready

```text
[SPEC READY] האפיון אושר
שינוי: {change_id}
אחראי מוצע: {owner}
אפיון: {spec_link}
השלב הבא: תכנון ספרינט (SprintDriven)
```

## qa-passed

```text
[QA PASSED] סביבת Partial
גרסה: {commit}
מקרי בדיקה: {passed}/{total} עברו
ראיות: {evidence_link}
השלב הבא: UAT בסביבת Full ({owner})
```

## qa-failed

```text
[QA FAILED] סביבת Partial
גרסה: {commit}
מקרים שנכשלו: {failed_cases}
באג מקושר: {defect_ref}
הפריט הוחזר לפיתוח ({assignee})
ראיות: {evidence_link}
```

## uat-ready

```text
[UAT READY] סביבת Full
גרסה: {commit}
תסריט בדיקה: {uat_script_link}
מאשר עסקי: {approver_role}
```

## uat-signed-off

```text
[UAT SIGNED OFF] סביבת Full
אושר על ידי: {approver_role} בתאריך {date}
ראיות: {evidence_link}
נכלל במועמד לגרסה {version}
```

## deployed

```text
[DEPLOYED] Production
גרסה: {version}
תאריך ושעה: {datetime}
רשומת התקנה: {deployment_record_link}
אימות לאחר התקנה: בתהליך
```

## post-deployment-verified

```text
[VERIFIED IN PRODUCTION]
תוצאה: {result}
רשומת אימות: {record_link}
קבלה פונקציונלית: {acceptance}
```

## leftover

```text
[LEFTOVER] העבודה שנותרה הועברה
הפריט נשאר בספרינט {sprint} בסטטוס {status}.
העבודה שנותרה מכוסה במשימה מקושרת חדשה {new_task_ref} (ספרינט {next_sprint}).
הושלם: {done_summary}
נותר: {remaining_summary}
```

## closed

```text
[CLOSED]
קבלה פונקציונלית: הושגה (כל סעיפי ה-Definition of Done)
ראיות: אפיון {spec_link} | QA {qa_link} | UAT {uat_link} | התקנה {deploy_link} | אימות {verify_link}
```
