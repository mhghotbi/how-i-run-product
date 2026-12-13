# Acceptance tests

> *If the test and the code disagree, that is a finding, not a test to edit.*

## How a requirement becomes a test

```mermaid
flowchart LR
    A[Approved spec] -->|requirement text| B[Skeleton<br/>test.fixme]
    B -->|after delivery| C[Filled test]
    C --> D{Agrees with<br/>the code?}
    D -->|yes| E([Proven])
    D -->|no| F([A finding,<br/>not a test edit])
```

1. **At spec approval:** one file per requirement is created. It holds the requirement's text, taken from the spec and not from the code, and is marked *not yet written* (`test.fixme`).
2. **After delivery:** the file is filled in. The code may decide *how* to check, never *what*.

I run this mainly on a booking product: 28 specs have about 2,100 acceptance tests, in about 2,000 files. They are written at approval and filled in as each feature ships.

## One spec, from rule to test

From SPEC-09, *teacher calendar and free time*. The problem it solves: a student pays without waiting for the teacher to approve, so the teacher's declared free time is the only thing protecting their hours.

| ID | Rule | Test |
|---|---|---|
| `EDGE-2` | A free range shorter than the session offers no start time | [filled](availability/EDGE-2.spec.ts) |
| `EDGE-3` | A teacher changes timezone: free time follows the teacher, sold sessions stay at the moment the student paid for | [skeleton](availability/EDGE-3.spec.ts) |

`EDGE` is an unusual case with a required answer.

## What the filled test does, in plain words

1. A teacher declares 30 free minutes on one day.
2. A student asks for a 50-minute session that day.
3. The system must offer no start time.

## About these two files

They are real test files, lightly renamed and trimmed. Their shared helper code is not included, so they are for reading, not running.
