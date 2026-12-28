# Evidence: recovering an unfinished presentation

Status: **Implemented and tested.** Reconstructed scenarios. Engineering built it; this page shows the behaviour, not who wrote which part.

*A separate problem from [disconnected runs](disconnect-recovery.md): here the agent runs out of generation budget mid-deck.*

| Given | When | Then |
|---|---|---|
| A deck where one slide exceeds the output limit | Generation retries that slide alone | Earlier finished slides are untouched |
| The slide fails again | The fallback runs | A simpler slide is built from its outline, and the fallback is recorded |
| The budget is exhausted | A retry would be needed | No retry; finished slides are kept |
| A temporary service error | The slide fails | Another attempt is allowed |

## What these tests do not show

The regression checks covered whether finished slides survived. The table above reconstructs the expected behaviour. They do not show whether people found the simpler slides useful. That needs a review of real decks, which I have not published.
