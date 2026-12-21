# How I run product work

**Mohammad Hossein Ghotbi · Technical Product Manager · AI assistants and API platforms**

[Try three decisions in English](https://mhghotbi.github.io/how-i-run-product/) · [نسخهٔ فارسی](https://mhghotbi.github.io/how-i-run-product/#fa)

What should a user get when an AI assistant finishes most of a presentation and gets stuck on one slide?

I work on an AI assistant and a model API. I use Claude and Codex throughout the work, from exploring logs and drafting queries to prototyping changes and preparing tests. My role is to understand the failure, weigh the alternatives and decide what evidence would support a change. Implementation is shared with engineering.

These examples are adapted from real work. Names and internal references are removed. Numerical examples are illustrative. The status of each case describes the evidence available here.

## Recovery

**Implemented with regression tests** · [Make the call](https://mhghotbi.github.io/how-i-run-product/#recovery)

A complex slide could exhaust the generation budget. Starting the entire presentation again put all the usable work at risk. I helped change the recovery behaviour so a difficult slide could be retried individually, then simplified using its outline. The system records when it takes that fallback.

The cost is less detail. A test can show that earlier slides survive. It takes review of the resulting decks to tell whether the fallback preserved what mattered.

## Vision

**Evaluation completed** · [Choose the comparison](https://mhghotbi.github.io/how-i-run-product/#vision)

A candidate model performed worse when answering image questions directly. In our workflow, a separate model writes the answer. I held that second model constant and varied only the image reader, using the same questions and images. The gap disappeared on a small, mostly synthetic set.

That gave us a reason to test a narrower rollout with fallback. I would check difficult handwriting, multiple images and errors in amounts before expanding. The separate [decision model proposal](initiatives/decision-model-gate.md) shows how I would approach a different model choice.

## Capacity

**Load tested** · [Choose a planning assumption](https://mhghotbi.github.io/how-i-run-product/#capacity)

The highest sustained rate included rejected requests. I recommended planning below that ceiling and pricing in headroom. We also looked at recovery after bursts. A different mix of partner requests could change the recommendation.

The [capacity and pricing example](initiatives/capacity-and-pricing.md) illustrates the calculator using a separate single-server exercise.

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
| 2 minutes | [Spec B27: a negotiated discount](specs/B27-negotiated-usage-discount.md#a-grants-life-in-five-moments) | One feature in five moments, then its rules, acceptance criteria and key decisions with their dates |
| 5 minutes | [Workflows and agent skills](workflows/README.md) | The written procedures my AI agents follow, and the guard rails that stop them |
| 10 minutes | [The reporting system](reporting/README.md) | A portal I designed so people look instead of asking |

## Follow one thread

| | Step | What it shows |
|---|---|---|
| 1 | [Feature spec B27](specs/B27-negotiated-usage-discount.md) | The shape, a worked example, rules with their reasons, acceptance criteria (AC), and each decision with its date |
| 2 | [Decision ADR-026](decisions/ADR-026-settlement-never-refuses.md) | A standing rule the feature had to respect |
| 3 | [Roadmap](roadmap.md) | The outcome the work serves (goal M2) |

**And see rules become tests** in another product: [acceptance tests](tests/README.md), real files from a booking product.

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
> **About this sample.** Adapted from real working documents, translated into plain English and shortened. Company, customer, product and people names are removed; internal paths and commit IDs are removed or replaced; test helper names are kept. **All money, traffic and metric values, and all example report entries, are invented.** Counts of my own work (skills, specs, test files, skill runs) are real. The supporting documents omit release status and open defects. The two test files are real, lightly renamed and trimmed; their helper code is not included, so they are for reading, not running.
