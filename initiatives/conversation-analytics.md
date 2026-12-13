# Data product: what do people ask the assistant for?

Leadership wanted to know what users ask an AI assistant for, on each platform it runs on, month by month. I specified and built a monthly pipeline that answers that, with AI coding agents, and a dashboard that reads it.

> *A topic share is only as good as the sample under it and the label on each row.*

> [!NOTE]
> No traffic, shares or results are shown. Platform, table and file names are removed.

## The chain

```mermaid
flowchart LR
    A[Sample conversations<br/>per platform and month] --> B[Copy only<br/>the sampled messages]
    B --> C[Split into episodes<br/>one objective each]
    C --> D[Classify each episode<br/>topic, work-related, work intent]
    D --> E[(Store with model<br/>and prompt versions)]
    E --> F([Weighted dashboard])
```

**Episode, not conversation.** One conversation often holds several unrelated requests. The unit is an *episode*: a stretch of turns with one user objective. An LLM reads the conversation turn by turn and decides whether each turn continues the episode or starts a new one, and writes the episode's objective in the same call.

**Three classifiers per episode.** Topic (24 topics in 7 groups), whether the request is work-related, and, only when it is, what kind of work. The third one never runs on an episode it cannot apply to.

## Design choices, with their reasons

| Choice | Why |
|---|---|
| **Sample, don't classify everything.** Each platform and month is its own stratum, sized by Cochran's formula (95% confidence, 5% margin, finite-population correction) and picked deterministically | Classifying every conversation costs far more and answers the same question. A deterministic pick means a rerun reads the same conversations |
| **Weight by population.** Each stratum stores its population and its sample size, and the dashboard weights by them | A small platform's sample must not count as much as a large one's. Unweighted shares would describe the sample, not the users |
| **A population floor at report time.** A stratum below a minimum size is not reported | A share from a tiny population looks as solid on a chart as any other |
| **Monthly, not weekly** | Weekly buckets were too noisy: holiday cycles, two calendars that don't line up, and too few samples per bucket. Timestamps keep full precision, so a weekly question can still be answered by hand |
| **Every row records its model and prompt version,** for segmentation and classification separately | When a prompt changes, old and new labels never mix silently in one chart |
| **Reruns are no-ops.** Rows have a natural key, and every model call is logged with its outcome | A crashed run resumes where it stopped and pays only for the calls that failed |
| **A failed label stays empty.** It is never written as "error" or a default topic | An empty cell is counted as missing. A fake label would be counted as a topic |
| **Labels checked by hand before scaling.** A sample was classified first and a person reviewed the labels before the full run | A wrong prompt run over every month costs a full run and puts a wrong chart in front of leadership |
| **No model agent runs in the pipeline.** Agents helped build it; at run time it is plain code calling fixed prompts | The monthly run is predictable, testable and cheap |

## Decisions, dated (selection)

| When | Question | Decision |
|---|---|---|
| May | What is the sampling unit? | Platform × month, sized by Cochran's formula. A sampling-plan file was dropped; every platform found in the month is sampled |
| May | Which conversations can be sampled? | Only those with at least one message, so the candidate list matches what can actually be read |
| May | How do shares become fair across platforms? | Store population and sample size per stratum; the dashboard weights by them |
| May | A worker setting was parsed but never used. Keep it? | Removed. The pipeline is sequential and the docs now say so |
| Jun | The topic list changed. What happens to old rows? | New rows record the new prompt version. Old rows keep theirs |
| Jul | Months were Gregorian but labelled with the local calendar. Fix the label or the data? | The data. Months were re-bucketed to the real local calendar, and strata left short of their Cochran size were topped up with new samples |
| Jul | A platform has very few conversations in a month. Show it? | Not below a floor set at report time. Sampling is unchanged |
| Oct | The cloud model provider becomes unreachable mid-run. Fail the rows? | No. An outage pauses and retries, so it is never recorded as bad data |

## Limits stated with the result

- Before the full run, a person checked a sample of the model's labels by hand, and the run went ahead only once their accuracy held up. That is a spot check by one reviewer, not a study with several labellers and an agreement measure, so the dashboard shows what the model says users asked for, checked once rather than proven.
- The margin of error is per stratum. A share for a small platform is far less certain than the headline.
- Re-labelling old months after a prompt change is possible but manual.
