# Evidence: a disconnected user should not lose their work

Status: **Implemented. Early result: fewer lost runs; target not measured.** The one-in-ten figure is from the work; the scenarios are reconstructed.

*A separate problem from [unfinished presentations](slide-recovery.md): there the agent runs out of budget; here the user's connection drops.*

## Problem found

In production data, about one in ten planned agent runs ended with no saved answer. Those runs mixed two causes: real errors, and users who closed or lost the connection while the agent was still working. The two were counted together, so the true disconnect share is smaller than one in ten and was not separated.

## Gap between behaviour and expectation

A user who starts a long task and loses signal expects the answer to be there on return. The system treated a lost connection as the end of the run.

## Options

| Option | Cost |
|---|---|
| Show an error and ask the user to resend | Cheapest to build. Repeats paid work and loses trust. **Rejected.** |
| Keep running after a connection drop; cancel only when the user presses Stop | Needs stored results and a way to reconnect. Some runs finish for users who never come back. **Chosen.** |
| Keep today's rule: a dropped connection ends the run | This is what lost the work. Rejected. |

The decision turns on one distinction: a dropped connection is not an intent to stop. Pressing Stop is.

## Acceptance scenarios (reconstructed)

| Given | When | Then |
|---|---|---|
| A run in progress | The connection drops | The run continues |
| The run finished while the user was away | The user returns | The saved answer is shown |
| A run in progress | The user presses Stop | The run is cancelled and is not recorded as a failure |
| A run that failed for a real reason | The user returns | The failure is shown as a failure |

## Acceptance target

Runs with no saved answer fall from about one in ten to under 2% of planned runs within a week of release, measured with the same query as the baseline.

Engineering shipped the behaviour with a different mechanism from the one my spec proposed. The product rule (a drop continues, Stop cancels) held.

## Unknown

How many of the lost runs this recovers. A follow-up review found fewer runs ending with no saved answer, but I have no figure to set against the target, so I do not publish one or claim it was met. What I would watch: runs with no saved answer, split by cause, before and after.
