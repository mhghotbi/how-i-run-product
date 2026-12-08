# Changelogs

> **What actually shipped, and what does it mean to each reader?**

## Rule one: read the code, not the commit message

A message saying "done" that changes a database table is a schema change. If the change and the message disagree, the change wins. If it is too large to summarise with confidence, it is marked "needs manual review".

## How a run works

1. **Collect** every repository's changes since the last run.
2. **Classify mechanically** from the files touched: database, API or settings change, user-visible behaviour, cleanup.
3. **Place each item** as *in development*, *on staging* or *on production*. "Reached users" needs deployment evidence and a second check.
4. **Enrich** from the diffs and the task tracker, then compare with the last run.
5. **Write once as data;** a renderer builds the pages.

## One scan, four readers

| Version | Reader | What it contains | What it leaves out |
|---|---|---|---|
| Engineering | Tech leads | Actions first, contract changes and anomalies | Long descriptions of routine work |
| Product | Product managers | Work the tracker does not show: untasked changes, tasks closed with no code, finished capabilities no screen uses | Metrics |
| Leadership | Executives, weekly | Delivered, released, reliability, effort, promised vs kept, risks | Individual names and blame |
| Marketing | Marketing lead | Ideas for what reached users, and **what must not be said yet** | Numbers |

If two versions read too much alike, the run fails: each reader needs their own text.

## Example leadership entry (invented)

> **Promised vs kept:** three items were planned for release. Two are on production. The third, the usage export, is on staging waiting for a design review.

## A small honesty rule

No percentages from tiny samples. "From 1 to 2" is not "up 100%".
