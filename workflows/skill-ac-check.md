# Skill: acceptance check

*Condensed from the working skill.*

Developers, often with their own AI, return a table saying each requirement is done. This skill's job is **not to take that table's word for it**, to find requirements silently dropped, and to give me a verdict per requirement.

> **It audits. It does not fix.**

## Evidence levels

| Verdict | Meaning |
|---|---|
| **Proven** | A check was actually run and passed |
| **Present, unproven** | The logic is visible in the code, but nothing exercised it |
| **Attested only** | The developer says so; it could not be confirmed |
| **Missing** | No evidence |
| **Contradicts** | The behaviour differs from the requirement, with both quoted |

A weaker level is never presented as a stronger one.

## Also

- How each requirement will be proven is agreed when the spec is written, not after delivery.
- Layout and wording are marked for me to look at, named one by one.
- A missing developer table is itself a finding.
