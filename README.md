# How I run product work

**Technical Product Manager** · LLM API and AI assistant · agents, evaluation and production health · usage billing, pricing and booking products

I work on a self-hosted, OpenAI-compatible LLM API and the AI assistant built on it, and on B2B products for booking and payments. This repository is a small, sanitized sample of how I work, drawn from several products.

> *A sentence someone says in a meeting becomes a written rule, then a test, then proof.*
> *AI agents do much of the reading and drafting. The product decisions stay mine.*

**[Try the interactive version →](https://mhghotbi.github.io/how-i-run-product/)** A map of the workflows, then ten claims about how I work. Make the call yourself, compare it with mine, then read the document behind it. In English or Persian.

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
> **About this sample.** Adapted from real working documents, translated into plain English and shortened. Company, customer, product and people names are removed; internal paths and commit IDs are removed or replaced; test helper names are kept. **All money, traffic and metric values, and all example report entries, are invented.** Counts of my own work (skills, specs, test files, skill runs) are real. Delivery status and open defects are left out on purpose. The two test files are real, lightly renamed and trimmed; their helper code is not included, so they are for reading, not running.
