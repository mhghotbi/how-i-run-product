# Initiative: what can one server carry, and what should we charge?

This separate single-server example illustrates my method. The production API used a pool of servers. The pool test results are private.

A pilot customer needs a price for an open-weight model served on our own GPU servers. A price is only as good as the capacity number under it, so I ran load tests on one server and, with AI agents, built a calculator on the results.

> [!NOTE]
> No volumes, prices, speeds or hardware details from the real work are shown.

## The chain

```mermaid
flowchart LR
    A[Real traffic shape] --> B[Pass rule<br/>written first]
    B --> C[Load tests]
    C --> D[Server model]
    D --> E[Price calculator]
    E --> F([Recommendation])
```

## How the testing was set up

- **Pass rule written before the test:** no errors, no growing queue, a limit on time to first token, and a floor on speed for the slowest 5% of users.
- **Realistic request shape** (input length, answer length, cache share) taken from observed traffic.
- **Server taken out of live traffic** first, and the logs checked to confirm nothing real reached it.
- **One question per test:** reading new input, reading cached input, writing answers, images.

## From measurements to a price

The calculator answers: what price gives the target margin, how many servers the volume needs, where break-even is, and what minimum monthly fee protects us if the customer sends less.

| Every input is labelled | Meaning |
|---|---|
| measured | Taken from a named test |
| lower bound | The value is at least this high, e.g. a sustained rate that passed |
| upper bound | The value is at most this high |
| provisional | An estimate, with the test that will replace it |
| not known yet | Left visible and empty, not guessed |

Capacity is planned for the **busiest hour**, not the monthly average, with a safety margin while testing is incomplete.

The calculator's predictions are checked against a test that was not used to build it, and the gap is written down and built into the estimate.

## Limits stated with the result

Most tests ran once, for minutes rather than hours, on one server, mostly with synthetic text. Replay of real traffic, burst and long-duration tests are listed as the next tests.
