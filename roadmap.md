# Product roadmap (excerpt)

> *Why, and in what order. Not when.*

Format: GO Product Roadmap (Roman Pichler). It answers *why* and *in what order*. It does not list status or explain work items; those live in the work register.

| # | Order | Name | Goal (the outcome) | Work |
|---|---|---|---|---|
| M1 | Now | Billing guarantees proven | Every billable call is charged exactly once, only for work the customer received | `G1` `G2` `G3` |
| M6 | Next | Top-up guarantees proven | Every top-up reaches the balance exactly as paid | `G4` `B9` |
| M2 | Next | Pilot customer live | A first business customer is served in production, and every request can be traced end to end | `W1` `B3` [`B4`](specs/B4-negotiated-usage-discount.md) |
| M5 | Next | Drop-in compatibility | A developer's existing code runs unchanged, and errors arrive in a form their program understands | `B5` `B6` `B7` |
| M3 | Next | Public launch readiness | A stranger can find the product, see the price, sign up and pay, without exposing us to abuse | `G5` `G6` `G7` |
| M4 | Next | Visible usage and cost | A customer can answer "what did I spend, on what, and why" without asking support | `G8` `G9` `G10` |

Every goal is pass/fail: its sentence is true, proven item by item at release check. Work IDs: `G` guarantee, `B` backlog item, `W` workstream.

## What each change cost

A roadmap that adds work without naming its cost is a wish list.

| Change | Effect | Why accepted |
|---|---|---|
| Split M6 out of M1 | More committed goals than the format advises | M1's sentence covers charges, never money coming in, so top-up items needed a goal of their own |
| Add one billing item to M1 | M1 grows past the advised size | Its goal sentence could not be called true without it. Size rule exceeded knowingly, and recorded |
| Move M2 ahead of M3 | The pilot comes before the public launch | Settles an open sequencing question, on the record, rather than leaving two goals competing |
