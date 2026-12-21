# Workflows and agent skills

> *An agent that follows a written procedure the same way every time is a colleague. One that improvises is a risk.*

I run product work through written **skills**: step-by-step procedures an AI agent follows the same way every time. Across my workspaces I maintain more than 30 workflow skills, plus small helpers (writing, translation, data queries); a few are adapted from open source. A workflow skill says who decides, what counts as evidence and when to stop.

## Three skills that carry the idea

| | [Intake](skill-intake.md) | [Spec approval](skill-spec-approve.md) | [Acceptance check](skill-ac-check.md) |
|---|---|---|---|
| When | A new idea, bug or finding | A spec is ready | Developers say it is done |
| Its one rule | Search the code first | Do not read the code: tests come from the spec | Do not take "done" on trust |
| It refuses to | Write specs or set priority | Approve with an open question | Fix anything |
| I decide | Whether it enters | Approve or defer | What goes back to developers |

## The workflows

These are patterns; not every product uses every step. Steps with their own page are linked above or in the [index](../README.md#behind-the-four-cases); the others are used but not published here.

**Not everything takes the full path.** A bug, a copy change or a config change goes from intake straight to a one-day task. Specs and approval gates are for features that change money, permissions or behaviour customers rely on.

| Workflow | Steps | What a person decides |
|---|---|---|
| Idea to release | intake → roadmap → spec writer → spec check → release check | Whether it enters, its goal, accepting the release |
| Spec to proof | spec writer → spec approval → plan → test writer → acceptance check | Approval; what a failing test means |
| Design to rules | design extract → design audit → rule intake | Which proposed edits to apply |
| Production to action | system scan → trace root cause → finding deepen → task | Priority and ownership |
| Code to communication | changelog → deck → translation | What may be said, and to whom |
| Metrics upkeep | metric sync → metric fix → metric tracking | Which numbers are trusted |
| Discovery | competitor scan → market radar → opportunity brief | What becomes work |
| Improving the setup | retro → writing for agents | Which rule changes |

**Used, not just written.** One workspace, a booking product's spec work, logs skill runs: spec writer 33, rule intake 30, task writer 27, test writer 19, spec approval 11. The investigation workspace keeps no such log, so those skills have no count here.

## Design principles

- **A skill never approves.** It reports what blocks approval and offers options with a recommendation. The decision is mine.
- **One door per artifact.** One skill may add to the backlog; one may move a spec to Approved.
- **A step ends on something checkable.** "Every touched rule marked complies, amends or exempt", not "rules reviewed".
- **Some skills run only when I call them,** so they cost nothing the rest of the time and cannot start by themselves.
- **One meaning, one place.** A rule copied into a second file will disagree with the first.

## Guard rails

The written rules and hooks are in [operating rules](operating-rules.md).

Instructions can be ignored, so some rules are enforced by code.

| Risk | Guard in code |
|---|---|
| An agent edits a shared design file, or shared code it may only read | The agent's edit tools are blocked |
| A remote server command runs unnoticed | It asks me first, except one reviewed read-only script, pinned so any edit to it asks again |
| A database write | Asks first |
| A helper agent silently inherits the main model | Blocked until a model is named; a cheaper one is not forced |
| The rule files drift from each other | A check blocks the commit |

**A check people bypass protects nothing.** Matters of taste, such as length limits, only warn: a blocking check that annoys gets switched off, and the important checks go with it.

One safeguard is a procedure, not code: before a serious finding is reported, a second agent re-reads the code and answers confirmed, wrong, name-only or unsure.

**When the agent is wrong anyway:** [a rate-limit wave misjudged](../evidence/agent-mistake-rate-limit.md), how it was caught, and the rule it produced.
