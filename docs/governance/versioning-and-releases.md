# Versioning and releases

This framework follows [Semantic Versioning](https://semver.org/) and [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

| Change | Version bump |
| --- | --- |
| A requirement removed or made stricter in `openspec/specs/`, a renamed agent, a changed configuration key | MAJOR |
| A new capability, requirement, agent permission, procedure or template | MINOR |
| Wording, typo, link fix, CI maintenance | PATCH |

Before 1.0.0, minor versions may contain breaking changes; they are listed under "Changed" in the changelog.

## Release procedure

1. Make sure every OpenSpec change included in the release is archived (`npx openspec archive <change-id>`).
2. Move the "Unreleased" entries of [CHANGELOG.md](../../CHANGELOG.md) under a new `## [x.y.z] - yyyy-mm-dd` heading and update `package.json`.
3. Open a pull request `release: vx.y.z`, get it reviewed, merge it.
4. Tag `main`: `git tag -s vx.y.z -m "vx.y.z" && git push origin vx.y.z`.
5. The `Release` workflow checks the changelog entry and publishes the GitHub release with that section as notes.

Agent definitions carry their own version in their `description`. Bump it whenever the definition or its prompt changes.
