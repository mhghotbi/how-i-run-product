# The reporting system

An internal web portal I designed and run, built with AI coding agents, so that people stop asking "what is going on?" and can look. AI agents and scripts collect and draft. People decide.

> [!NOTE]
> Every example on these pages is invented. No screenshots or real values are published.

```mermaid
flowchart LR
    S1[Code history] --> C
    S2[Error logs] --> C
    S3[Service data] --> C
    S4[User analytics] --> C
    C[Collectors<br/>scripts] --> L[(Findings ledger<br/>one ID per problem)]
    L --> P[Generated pages<br/>never typed by hand]
    P --> R([Readers])
```

## Organised by reader

| Reader | Their pages |
|---|---|
| Me, daily | Today, system health, findings, investigations |
| Leadership | Changelog (leadership view), weekly report, presentations |
| Developers | Roadmap and initiatives, standards, changelog (engineering view) |
| Data upkeep | Metric catalogue sync, database schema changes |

Access is by role. Each reader sees their own sections.

## The Today page

It opens on what needs attention, then a scorecard. **Every cell names its source and date, or says why it has no value.**

| Measure | Value | Source |
|---|---|---|
| Quickstart guide completed | 41% | database, as of last month |
| Code samples copied | — | paused: event renamed, see [monitoring watch](monitoring-watch.md) |
| Webhook delivered | — | partial: counts attempts, not successes |

## Four rules shared by every report

**1. One problem, one ID.** A finding gets an ID once, never reused. If it is reworded it keeps the ID, so its age is real.

**2. Seen is not judged.** A detector noticing something and a person deciding about it are counted separately. The agent never records a decision.

**3. Critical means interrupt.** A finding is critical only if all four are true: it is live in production, it harms money, data, access or a decision, it can happen today, and someone verified it. The test question: *would we stop the current sprint for this?*

**4. Say what was not checked.** An unread path or an unreachable source is written down, not smoothed over.

## Reports

- [System health](system-health.md)
- [Changelogs](changelogs.md)
- [Monitoring watch](monitoring-watch.md)
- [Opportunity briefs](opportunity-briefs.md)
