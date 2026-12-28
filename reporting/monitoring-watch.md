# Monitoring watch

> **Has anything changed that makes our numbers mean something different?**

Dashboards go wrong quietly: a log field is renamed, a tracking event stops, a source goes empty. *The chart still draws.*

## How a run works

1. **Snapshot** the monitoring configuration, the live dashboards, the analytics events and the tracking code in each client app.
2. **Compare** with the last accepted baseline and report **only what changed**.
3. **Explain each change** by reading what caused it, before filing it. Internal documents count as claims until checked live.
4. **Update the maps** that other reports read, and list which of them are affected.

## Checks on every run

- **Freshness:** is each source still receiving data?
- **Drift:** does the live system match what the repository says?
- **Definitions:** did a metric jump, or start contradicting another? Then re-read how it is produced.
- **Privacy:** counts only. No personal rows in any report.

## Example change entry (invented)

| What changed | Why | Who is affected |
|---|---|---|
| Event `code_sample_copied` no longer sent by the documentation site | Renamed in last release | The developer-onboarding metric reads zero; scorecard and funnel need the new name |

A permissions change that hides dashboards is not reported as "dashboards deleted": it is verified first.
