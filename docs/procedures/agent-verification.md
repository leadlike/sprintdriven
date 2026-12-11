# Agent verification

Run this procedure before first use, after each Kiro upgrade, and after any change to `agents/`. Spec: [`agent-definitions`](../../openspec/changes/bootstrap-delivery-framework/specs/agent-definitions/spec.md).

## Steps

1. **Record the Kiro version**: `kiro-cli --version`. Write it in `delivery/runs/agent-verification-<yyyy-mm-dd>.md`.
2. **Validate the definitions**: `npm run validate:agents`.
3. **Install**: `npm run agents:install`. Then list the installed agents with your Kiro version's agent list command and confirm all four appear.
4. **Compare**: `diff -r agents .kiro/agents` must show no difference except local, untracked overrides that you list explicitly.
5. **Check resources**: start each agent and ask it to quote the first heading of `AGENTS.md`. This proves the `file://` resources resolve.
6. **Check guardrails**, for each agent:
   - a write outside its allowed paths asks for confirmation or is denied;
   - a denied command (for example any command containing `acme-prod` for TestDriven) is refused.
7. **Dry run**: run each agent once on the sample work item in [the adoption guide](../adoption-guide.md#sample-work-item) and attach the output.
8. **Schedule**: for each declared schedule, attach the report of one real run.
9. Mark each agent VERIFIED or NOT VERIFIED in the record. Only VERIFIED agents may move up an [autonomy level](../governance/autonomy-levels.md).

If a key or tool name is rejected by your Kiro version, fix the definition in a pull request, update [`schemas/kiro-agent.schema.json`](../../schemas/kiro-agent.schema.json) if needed, and bump the agent's version.
