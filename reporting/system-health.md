# System health scan

> **What went wrong in production in this window, and who is hurt?**

## How a run works

1. **Collect** from three places: service metrics, error logs, and what users' apps report.
2. **Check freshness first.** A stale source is the first finding. Nobody reports a "drop in users" from a feed that stopped.
3. **Group into incidents.** One cause is one incident, however many alerts it raised.
4. **Investigate** every critical incident, user-facing ones first.
5. **Publish** one top page for the product side, with links to detailed pages for developers.

Numbers from different monitoring systems are never added or compared with each other.

A known problem that has not moved keeps its entry. It is not rediscovered every day.

## Example incident (invented)

> **Some webhook notifications arrive late** · Warning
>
> **For product:** a few customers are told about a finished batch job an hour late. Nothing is lost.
>
> **For developers:** the notification queue retries slowly after a receiving server times out.
>
> **Cause:** slow receiving servers. **Certainty:** medium, from logs only.
>
> **Not checked:** whether email alerts use the same queue.
>
> **How we will know it is fixed:** no notification older than five minutes in the queue for 24 hours.

*Each incident has a plain-language half and a technical half, so one page serves both readers.*
