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

I write skeletons when a spec is approved and fill them in as each feature ships. A skeleton counts as a requirement with its text fixed, not as a proven check.

## One spec, from rule to test

> **These examples are reconstructed.** The product (a hall-booking app), the spec number, the IDs and the helpers are invented. They show the shape of the method and are not copies of any employer's tests or specs. They cannot run.

From SPEC-HALL-1, *open hours for a hall*. The problem it solves: a renter pays at once, so the hall's declared open hours are the only thing protecting the hall's day.

| ID | Rule | Test |
|---|---|---|
| `RM-2` | An open window shorter than the rental offers no start time | [filled](hall-booking/RM-2.spec.ts) |
| `RM-3` | The hall changes timezone: open hours follow the hall, confirmed rentals stay at the moment the renter paid for | [skeleton](hall-booking/RM-3.spec.ts) |

## What the filled test does, in plain words

1. A manager opens the hall for 60 minutes on one day.
2. A renter asks for a 90-minute rental that day.
3. The system must offer no start time.

## How these were made

Rebuilt from the method, not from any real test: a new scenario, new IDs, no dates, no helper code. Real work of this kind exists, but publishing it would publish an employer's requirements.
