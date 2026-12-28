# Initiative: help new users send a first message

A growth initiative, from goal to a measured experiment.

## How the initiative is built

```mermaid
flowchart LR
    A[Goal] --> B[Where we are now] --> C[Competitors] --> D[Outcome roadmap]
    D --> E[Bets] --> F[One story per bet] --> G([Measured result])
```

> *Numeric targets are set only after the measurement exists. A guessed target becomes the yardstick the team is judged by.*

## The bet

New users arriving through partner apps may not know what to ask. Offering two ready-made starter prompts should increase the share who send a first message.

## Story: starter prompts on the first screen

**As a** new free user opening the partner app, **I want** ready-made prompts I can tap, **so that** I know what to ask.

**Experiment:** new users split 50/50, separately per partner. Existing and paid users see no change.

| Scenario | Expected behaviour |
|---|---|
| Tap a prompt | The text fills the message box. **Nothing is sent** until the user presses send |
| Edit the text | What is in the box is sent |
| Tap a second prompt | It replaces the first |
| First message sent | Prompts disappear and stay gone |
| Control group | Screen identical to before |
| Prompts fail to load | Normal screen, no error message, typing works |
| Same user, another device | Same group |

**Definition of done**

- Each user's group can be reconstructed for analysis, with no new personal data.
- One of the two starter prompts opens a small word game. It is played 10 times against the live model before launch. If it misbehaves, only the visible text is changed; no hidden instruction is added.
- Start time is recorded, so users before and after can be separated.

## How the result will be checked

| Field | Value (invented) |
|---|---|
| Metric | Share of new users who get a successful answer within 24 hours |
| Compared | Test group against control, per partner |
| Prediction (not a target) | +3 points, **low confidence** |
| Check date | Set from the real start, moved if the start moves |
| Last verified | Date of the last real reading, or "not yet" |
| Status | `pending` |

Every such promise goes into a metric registry. Rows are never deleted: a result is `checked`, `inconclusive` (with the reason) or `killed`.
