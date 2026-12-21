# Mohammad Hossein Ghotbi · Technical Product Manager

**AI agents & API platforms** · [Portfolio](https://mhghotbi.github.io/how-i-run-product/) · [فارسی](https://mhghotbi.github.io/how-i-run-product/#fa)

I work on model selection, failure recovery and the cost of serving AI models. My background is in data analytics. Today I design workflows with Claude Code and Codex to investigate production issues, review specifications and test what ships.

- **Model selection.** I led a [staged migration](evidence/vision-evaluation.md) to a self-hosted vision model. Third-party API spend on image interpretation fell to zero during the period reviewed.
- **API economics.** I used load tests to recommend pricing and capacity for an LLM API that handled **over 3 million requests in one month**. I recommended leaving room for bursts because the peak test rate included rejections. [Pricing method](initiatives/capacity-and-pricing.md) · separate example

## How I work with agents

Across projects I maintain **30+ reusable skills**. Each defines a task, the evidence it needs and where the agent must stop.

| Stage | What the agent does | My decision |
| --- | --- | --- |
| [Investigate](evidence/disconnect-recovery.md) | Compares planned runs, tool results and saved replies. | Which failure matters to users and what should change? |
| [Review](workflows/skill-intake.md) | Checks a request against existing code and flags discrepancies. | Is there a gap worth building for? |
| [Verify](workflows/skill-spec-approve.md) | Drafts tests from approved criteria before development and [checks delivery](workflows/skill-ac-check.md) afterwards. | Does the release meet the promise? |

**One example.** My investigation agent found that nearly 1 in 10 planned runs had no saved answer. Sometimes a tool had already created the requested file. I defined the rule with engineering. A disconnect preserves the work. Only an explicit stop cancels it. A follow-up review found fewer missing replies. The baseline included other errors, and we don't have a comparable final rate.

**Where I intervene.** An agent mistook one client's rejected requests for a possible outage. I asked for a source check and revised the workflow. [What happened when the agent skipped that check again](evidence/agent-mistake-rate-limit.md).

## Behind the four cases

[Vision evaluation](evidence/vision-evaluation.md) · [Disconnected runs](evidence/disconnect-recovery.md) · [Slide recovery](evidence/slide-recovery.md) · [Capacity and pricing](initiatives/capacity-and-pricing.md)

<details>
<summary>More work samples and technical notes</summary>

- **Agent workflows** · [Skills and review steps](workflows/README.md) · [Operating rules](workflows/operating-rules.md)
- **Billing** · [Negotiated discounts](specs/B4-negotiated-usage-discount.md) · [Settlement decision](decisions/ADR-6-settlement-never-refuses.md) · [Decision log](decisions/README.md) · [Acceptance tests for a fictional booking product](tests/README.md)
- **Analytics** · [Reporting](reporting/README.md) · [Conversation analysis](initiatives/conversation-analytics.md) · [First-message experiment design](initiatives/first-message-experiment.md)
- **Planning** · [Roadmap](roadmap.md) · [Technical roadmap](initiatives/technical-roadmap.md) · [Model adoption proposal](initiatives/decision-model-gate.md)

</details>

[About the evidence](evidence/README.md) · Examples are reconstructed. Reported outcomes are identified separately from illustrative data.
