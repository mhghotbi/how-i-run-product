# Opportunity briefs

> **What should we work on that is not on anyone's roadmap?**

A discovery scan across every product surface, producing a ranked list. I decide what becomes a story or an initiative.

## Eight lenses

**User journeys** *(always first)* · technical debt · performance · security · reliability · data integrity · client app integrity · dead weight

## Rules

- **Users first.** A finding is written from its consequence: who is hurt, how, and their way out. The mechanism goes underneath.
- **A name is a lead, never evidence.** A function called `validate` is read before anyone says input is validated.
- **Balance the surfaces.** If most findings are backend, the scan was shallow elsewhere.
- **Counts are clues.** "44 debug statements" is not a finding unless a specific harm is shown.
- **Group by root cause.** A few causes explain most findings, each with the one change that would close the group, or "no single fix", said plainly.
- **Decided findings are cheap.** Once the team schedules or defers one, it is not re-argued until its date passes or the code changes.
- **One deep dive per run,** rotating through the riskiest areas.

## Example finding (invented)

> **A team admin who closes the invite screen loses the typed addresses** · Warning · age: 3 runs
>
> **Consequence:** the list must be typed again. No on-screen way to get it back.
>
> **Evidence:** the invite screen and its storage code, read at a stated commit.
>
> **Decision:** waiting.
