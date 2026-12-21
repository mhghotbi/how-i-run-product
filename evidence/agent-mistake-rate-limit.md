# When my investigation agent got it wrong: a rate-limit wave

Status: **Real case, sanitized.** The sequence and the rule change are from the work. Route names, identifiers and exact counts are left out. Percentages are rounded.

*This shows the [production-to-action workflow](../workflows/README.md#the-workflows) (system scan → root cause → task) failing, and what changed because of it.*

## What the agent reported

A routine production scan found thousands of "too many requests" rejections on a public help page, repeating every day or two for about two weeks. It grouped them by the identifier the service logs for each caller, found most of them under one identifier, and treated the wave as a possible outage: *every visitor may be sharing one identity, so real users are being locked out.*

## Why that was wrong

The logged identifier was not a visitor. Every web request passed through one front server, so all web visitors carried the same identifier. "One identifier" therefore could not separate *one noisy client* from *everyone*. The agent rated the wave before it had any way to tell which.

## How it was caught

I did not accept the rating. Under the [evidence rules](../workflows/operating-rules.md) a severity is a claim until its source is checked. Request traces carry the real client address. They showed that about 97% of the rejections in 24 hours came from **one external source**, hitting the page about ten times a second. The rate limiter was doing its job and other visitors were almost never rejected.

| | Before the check | After the check |
|---|---|---|
| Who was rejected | Possibly every web user | One external client |
| Severity | Possible outage | Warning: a noisy client, not a fault |
| What it would have triggered | Urgent work on the rate limiter | Log the real client address at the front server, so the next wave can be traced directly |

## What changed in the workflow

A rule went into the scan skill the same day: **for a wave of rejected requests, find who is sending them before rating severity.** It names the query to run, warns that the logged identifier is the front server rather than a visitor, and sets the thresholds. The original rule capped severity at a warning when one source accounted for almost all rejections. That shortcut can miss a serious incident. A single client may represent thousands of users. A stronger check would consider the affected client, the share of legitimate requests rejected, the duration and the availability of a workaround before assigning severity.

## What still went wrong

About three weeks later, a scan rated a new rejection wave on counts alone, and its report shows no source check. A rule written in a skill is followed most of the time, not every time. That is why the rules that protect money, data or servers are enforced in code ([guard rails](../workflows/README.md#guard-rails)) and the rest are checked when I review a report.

## What it shows about how I work

- An agent's severity rating is a draft. The source check is mine to require.
- A mistake becomes a written rule the same day, not a memory.
- I check whether the rule is followed afterwards, and say so when it is not.
