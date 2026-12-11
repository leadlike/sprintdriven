# Contributing

Thank you for helping improve the Kiro Delivery Framework. This repository is a
public, generic framework: every contribution must stay free of personal,
client or employer data.

## Ground rules

- Write in English. Tracker comment templates in other languages live under
  `docs/templates/tracker-comments/<locale>/` and keep the same template IDs as
  the English reference.
- Never commit real names, email addresses, phone numbers, organization IDs,
  instance URLs, ticket numbers, credentials or text copied from real work
  items. Use the fictional "Acme Salesforce Hub" and role names instead.
- Behavior changes go through OpenSpec: propose a change under
  `openspec/changes/<change-id>/` before editing `openspec/specs/`.
- Keep humans in charge of irreversible actions. A change that lets an agent
  deploy, write to the tracker or touch Production without explicit approval
  will not be accepted.

## Workflow

1. Open an issue (bug, feature or change proposal) to discuss the idea.
2. Create a branch from `main`: `feat/<short-name>`, `fix/<short-name>` or
   `docs/<short-name>`.
3. For behavior changes, create the OpenSpec change:

   ```bash
   npx openspec new change "<change-id>"
   ```

   Fill in `proposal.md`, the delta specs, `design.md` when needed and
   `tasks.md`.
4. Run the full check locally:

   ```bash
   npm ci
   npm test
   ```

5. Open a pull request using the template. CI must pass and a code owner must
   approve.
6. After merge and release, archive the change:

   ```bash
   npx openspec archive "<change-id>"
   ```

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):
`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `refactor:`, `test:`. Mark breaking
changes with `!` and explain them in the body.

## Privacy check

`npm run check:privacy` runs generic rules (emails, phone numbers, Salesforce
IDs and URLs, government domains, work item numbers, secrets). Add the terms
that are specific to your organization to an untracked `.privacy-denylist`
file (one term per line, matched as a whole word, case-insensitive) or to the `PRIVACY_DENYLIST` environment
variable. Never commit that list.

If a finding is a false positive, add a reviewed entry to `.privacy-allowlist`
(`path-prefix:regex`) and explain it in the pull request.

## Code of conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
