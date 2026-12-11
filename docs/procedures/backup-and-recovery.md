# Backup and recovery

| | |
| --- | --- |
| **Owner** | SecureDriven (checks), Architect / Release Manager (owns the procedures) |
| **Where** | Protected `secure` branch of the private delivery repository |

## Weekly data export check

1. The scheduled Salesforce data export runs weekly (Setup, Data Export) or through your backup tool.
2. SecureDriven checks the evidence source declared in the configuration (for example the export files in the backup location, or the backup tool's run report): the export ran this week, completed, and produced the expected files with a plausible size.
3. A missing or failed export is a high-severity finding reported the same day.

## Metadata backup

`main` and the release tags in the private delivery repository are the metadata backup. Each release is reproducible from its tag.

## Recovery procedures

Versioned on the protected `secure` branch, changed only by reviewed pull requests:

- restore metadata from a release tag;
- restore data from the latest export (order of objects, external IDs, owner mapping);
- recover access when an administrator account is locked;
- rotate the credentials of an integration user.

Each procedure records its owner and last test date. Test each one at least once per quarter, in a sandbox.
