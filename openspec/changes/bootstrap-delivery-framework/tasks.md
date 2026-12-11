# Tasks

## 1. Repository framing

- [x] 1.1 Publish README.md, AGENTS.md, LICENSE, CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md and CHANGELOG.md
- [x] 1.2 Write the procedures, evidence formats and tracker comment templates under `docs/`
- [x] 1.3 Write the established capabilities under `openspec/specs/`
- [ ] 1.4 Architect / Release Manager reviews and approves this change (human approval)

## 2. Agent definitions

- [x] 2.1 Version the four agent definitions and prompts under `agents/`
- [x] 2.2 Add a JSON schema and a validation script for the definitions
- [ ] 2.3 Record the installed Kiro version and compare each installed definition with the versioned one (`docs/procedures/agent-verification.md`)
- [ ] 2.4 Run each agent once on the sample work item and attach the run evidence
- [ ] 2.5 Confirm or correct the nightly schedule and record the evidence of one nightly run

## 3. Post-deployment evidence

- [x] 3.1 Add the post-deployment verification checklist and record templates
- [ ] 3.2 Run the procedure on the next production release and attach the completed record (human approval)

## 4. Quality gates

- [x] 4.1 Add CI: Markdown lint, link check, OpenSpec validation, agent and configuration validation, privacy scan, secret scan, unit tests
- [x] 4.2 Add Dependabot for GitHub Actions and npm
- [ ] 4.3 Enable branch protection or a ruleset on `main` once the repository is public (human approval)

## 5. Release

- [ ] 5.1 Tag v0.1.0 and publish the release notes from CHANGELOG.md (human approval)
- [ ] 5.2 Archive this change with `openspec archive bootstrap-delivery-framework` once every task above is done
