# How I run product work

**Mohammad Hossein Ghotbi · Technical Product Manager · AI agents and API platforms**

[Try four decisions in English](https://mhghotbi.github.io/how-i-run-product/) · [نسخهٔ فارسی](https://mhghotbi.github.io/how-i-run-product/#fa)

I work on AI agents and API platforms, with a focus on **model selection, failure recovery and inference economics**. I shaped capacity planning and pricing for a self-hosted LLM API serving around 3 million requests a month, and led a staged migration to a self-hosted vision model that eliminated third-party API spend on image interpretation.

A former data analyst, I design AI-assisted workflows for production investigations, specification reviews and acceptance testing, using Claude and Codex. Implementation is shared with engineering; the product decisions are mine.

| Focus | Decision below |
|---|---|
| Model selection | Replacing a paid vision model |
| Failure recovery | Disconnected runs · Unfinished presentations |
| Inference economics | Pricing a self-hosted LLM API |

## Four decisions

Each case: what I decided, what I turned down, and what the evidence does and does not show. The status links to the evidence page. [All evidence](evidence/README.md) is reconstructed and labelled.

### Replacing a paid vision model (model selection)

**Rolled out** · [Evidence](evidence/vision-evaluation.md) · [Make the call](https://mhghotbi.github.io/how-i-run-product/#vision)

A self-hosted model could replace a paid third-party API for reading images, but scored lower when answering image questions directly. In our workflow it only reads the image; a separate model writes the answer. I held the answer model constant and varied only the reader. The two tied at 24 of 25 on a small, mostly synthetic set. The evaluation justified a staged migration, which I led: 20% of image traffic, then 60%, then 100%, with the paid API kept as a fallback. Third-party API spend on image interpretation fell to zero over the observed period.

Turned down: choosing by direct-answer score. Not covered by the test set: handwriting, several images, misread amounts. Those are the next checks on live traffic; the fallback stays until they pass. See also the [decision model proposal](initiatives/decision-model-gate.md).

### When a disconnected user shouldn't lose their work (failure recovery)

**Implemented, early result** · [Evidence](evidence/disconnect-recovery.md) · [Make the call](https://mhghotbi.github.io/how-i-run-product/#disconnect)

About one in ten planned agent runs ended with no saved answer, mixing real errors and dropped connections. I decided that a dropped connection continues the run and only Stop cancels it. I rejected "show an error and ask to resend". I set the acceptance target (under 2% within a week of release). Engineering shipped it with a different mechanism from my spec's; the rule held. A follow-up review found fewer runs ending with no saved answer. I have no figure to set against the 2% target, so I do not claim it was met.

### Recovering unfinished presentations (failure recovery)

*A separate problem from disconnected runs: here the agent itself runs out of budget.*

**Implemented and tested** · [Evidence](evidence/slide-recovery.md) · [Make the call](https://mhghotbi.github.io/how-i-run-product/#recovery)

A complex slide could exhaust the generation budget, and restarting the deck put finished work at risk. A difficult slide is retried alone, then simplified from its outline, and the fallback is recorded. The cost is less detail. Tests show earlier slides survive; they cannot show whether the simpler slides were useful.

### Pricing a self-hosted LLM API (inference economics)

**Load tested** · [Method](initiatives/capacity-and-pricing.md) · [Make the call](https://mhghotbi.github.io/how-i-run-product/#capacity)

The API serves around 3 million requests a month. I shaped capacity planning and pricing for it. In load tests, the highest sustained rate included rejected requests. I recommended pricing below that ceiling with headroom, and checking recovery after bursts. A different partner traffic mix could change the answer. The [linked page](initiatives/capacity-and-pricing.md) is a separate single-server pricing exercise with invented numbers: it shows the method, not this pool test.

## Billing and delivery

[Explore a negotiated discount](https://mhghotbi.github.io/how-i-run-product/#billing) · [See the workflows](https://mhghotbi.github.io/how-i-run-product/#system) · [Try ten more decisions](https://mhghotbi.github.io/how-i-run-product/#claims)

```mermaid
flowchart LR
    B[Intake<br/>search the code first] --> C[Spec<br/>rules with reasons]
    C --> D[Approval<br/>my call]
    D --> E[Tests<br/>before the code]
    E --> F[Acceptance<br/>evidence, not trust]
```

## Where to start

| If you have | Read | You will see |
|---|---|---|
| 30 seconds | [Five habits](#five-habits), below | How I work, in five sentences |
| 2 minutes | [Spec B4: a negotiated discount](specs/B4-negotiated-usage-discount.md#a-grants-life-in-five-moments) | One feature in five moments, then its rules, acceptance criteria and key decisions by review round |
| 5 minutes | [Workflows and agent skills](workflows/README.md) | The written procedures my AI agents follow, and the guard rails that stop them |
| 10 minutes | [The reporting system](reporting/README.md) | A portal I designed so people look instead of asking |

## Follow one thread

| | Step | What it shows |
|---|---|---|
| 1 | [Feature spec B4](specs/B4-negotiated-usage-discount.md) | The shape, a worked example, rules with their reasons, acceptance criteria (AC), and each decision by review round |
| 2 | [Decision ADR-6](decisions/ADR-6-settlement-never-refuses.md) | A standing rule the feature had to respect |
| 3 | [Roadmap](roadmap.md) | The outcome the work serves (goal M2) |

**And see rules become tests** in another product: [acceptance tests](tests/README.md), reconstructed with an invented booking product.

## Five habits

| | Habit | In practice |
|---|---|---|
| **1** | **Claims are grounded in the code, at a stated commit.** | A document never says "the system does X" from memory. When the code moves, the claim is checked again, and a wrong line is struck through, not silently rewritten. |
| **2** | **Decisions are surfaced and recorded, not made silently.** | A product choice is written as an open question. The answer becomes a numbered decision. Choices that bind future features become an Architecture Decision Record (ADR), with the options rejected and the cost accepted. → [decision log](decisions/README.md) |
| **3** | **The roadmap is a list of outcomes.** | Each row says what must become true for the customer, not which features ship. Adding work means writing down its cost. → [roadmap](roadmap.md) |
| **4** | **Acceptance tests belong to the product side.** | Skeletons are written from the approved criteria, not from the code. The code may decide *how* a test checks, never *what*. → [tests](tests/README.md) |
| **5** | **Every number says what it means, where it comes from, and when it was last checked.** | Metric promises live in a registry and are never deleted. A number with no trustworthy source is shown as missing, not estimated. → [example](initiatives/first-message-experiment.md) |

## The reporting system

An internal reporting site I designed and run, built with AI coding agents. Leadership, product and developers each find their own view.

| Report | The question it answers |
|---|---|
| [System health](reporting/system-health.md) | What went wrong in production, and who is hurt? |
| [Changelogs](reporting/changelogs.md) | What really shipped, told four ways |
| [Monitoring watch](reporting/monitoring-watch.md) | Can we still trust our dashboards? |
| [Opportunity briefs](reporting/opportunity-briefs.md) | What should we work on that nobody has asked for? |

## Initiatives

| Initiative | The idea |
|---|---|
| [Capacity and pricing](initiatives/capacity-and-pricing.md) | From load tests to a price |
| [What people ask the assistant for](initiatives/conversation-analytics.md) | A data product: sampled, weighted, versioned LLM labels |
| [First message in partner apps](initiatives/first-message-experiment.md) | Goal → bet → story → experiment |
| [Adoption gate for a new model](initiatives/decision-model-gate.md) | Replace nothing until it proves itself |
| [Half-year technical roadmap](initiatives/technical-roadmap.md) | Outcomes, evidence, and when to stop |

---

> [!NOTE]
> **About this sample.** Figures in the four decision cases are from the work. Built from my working method, with employer-specific details removed or replaced. Company, customer, product and people names are removed. Test examples are reconstructed from scratch with an invented product and invented IDs. Evidence pages are reconstructed and labelled as such. Money, traffic and metric values elsewhere are invented. Counts of my own work are real. The supporting documents omit release status and open defects.
