# ADR-026: Settlement never refuses a delivered charge

Status: Accepted. Its change to the admission rule was later superseded by ADR-036; the settlement decision stands.

## Context

The streaming-billing spec had to say what happens when a delivered call costs more than the customer has left. Reading the code showed that all routes share one settlement step, so a rule written for streaming alone would split that step into two behaviours.

## Options

| Option | Why not, or why |
|---|---|
| Change streaming only | Two payment rules in one system, which would drift apart |
| Charge what the customer can pay, drop the rest | The unpaid part disappears from the record |
| **Never refuse, on any route** | **Chosen** |

## Decision

A charge for delivered work is recorded in full, even if the balance goes below zero or past the key's cap. Refusing work a customer cannot pay for happens **before** the work starts, not after.

## Consequences

- New standing rule `R-BILL-11`.
- A negative balance becomes a real state. The console must show it and top-ups must handle it.

## Accepted costs

- A balance can go below zero. This decision makes that visible; limiting it is the admission rule's job.
