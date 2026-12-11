# Security Policy

## Supported versions

| Version | Supported               |
| ------- | ----------------------- |
| 0.x     | Yes (latest minor only) |

## Reporting a vulnerability

Do not open a public issue for security problems.

Use GitHub private vulnerability reporting: open the repository's
**Security** tab and choose **Report a vulnerability**. You will receive an
acknowledgement within five working days and a status update at least every
ten working days until the report is resolved.

Please include:

- what is affected (agent definition, schema, script, workflow or procedure);
- how to reproduce it;
- the impact you expect.

## What counts as a security issue here

- An agent definition or prompt that lets an agent deploy, write to the
  tracker, push to protected branches or reach Production without approval.
- A script or workflow that leaks secrets or executes untrusted input.
- Personal, client or confidential data committed to the repository.

## Accidental data exposure

If you find personal or confidential data in this repository, report it
privately as above. Maintainers will remove it, rewrite history when needed
and rotate any exposed credential.
