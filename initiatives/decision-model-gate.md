# Initiative: adopting a small decision model

> [!NOTE]
> **A proposal, not pursued.** Shown for how the adoption gate is designed.

## Outcome

Routine yes/no and pick-one decisions (is this request allowed, does it need a web search, which path should it take) move to a faster, cheaper model **only where it is shown, on our own traffic, to be at least as good as what decides today.** Where it is not, the current code keeps deciding.

It does not replace any model that writes text.

## How the proposal is built

| Part | Content |
|---|---|
| Vendor facts | What the model does, its limits and price, each with its source and date. Marked as vendor claims, not verified by us |
| Our facts | Where each decision is made today, read from the code at a stated commit |
| One plan per decision | Each ships or is dropped on its own |
| Gate per plan | Measured on our own language and traffic before switching |
| Fallback | If the model is slow or unavailable, today's behaviour applies |

## Risks written into the proposal

- The vendor's price may not last.
- A moving "latest" version can change behaviour without notice, so a version is pinned.
- Vendor benchmarks are not evidence about our users.
