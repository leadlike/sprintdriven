# Scheduled runs

Agents may run on a schedule (for example at night) when their autonomy level allows it. Spec: [`agent-definitions`](../../openspec/changes/bootstrap-delivery-framework/specs/agent-definitions/spec.md).

## Declaring a schedule

Declare each scheduled run in `config/delivery.config.yaml`:

```yaml
agents:
  test-driven:
    level: 2
    schedule:
      - cron: "0 2 * * 1-5"
        scope: "Nightly regression in the partial-copy sandbox"
```

Run it with your scheduler (cron, a CI runner with access to the sandbox, or Kiro's own scheduling if your version offers it), for example:

```bash
kiro-cli chat --agent test-driven --no-interactive "Run the nightly regression in acme-partial and write the report."
```

Check the exact command-line flags of your Kiro version before relying on them.

## Rules

1. A scheduled run never writes to the tracker or to Production. It writes a report and, if needed, a HANDOFF.
2. Every run produces a report in `delivery/runs/<agent>/<yyyy-mm-dd>.md` ending with the STATUS block.
3. A declared schedule with no report for the previous run is reported as NOT VERIFIED in the morning HANDOFF.
