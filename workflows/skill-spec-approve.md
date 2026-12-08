# Skill: spec approval

*Condensed and translated from the working skill.*

> **Approval is a gate, not a label.** Requirements freeze, and acceptance tests get written.

## The one rule that makes it worth having

**The agent must not open the product code, not even to check a field name.** A test written while looking at the implementation describes what was built, not what was agreed, and passes by construction. How to check is filled in later; what to check is already locked.

If a requirement cannot be turned into a test without knowing how it was built, the requirement is defective.

## Five conditions, all required

1. Every requirement has exactly one row in the contract ledger, checked by a script.
2. No open question blocks a criterion. Either close it or defer that criterion. Never approve something whose meaning is undecided.
3. Every affected screen is backed by a design, or the gap is a recorded question.
4. The test environment and test accounts are named, even if they do not exist yet.
5. The scope boundary reads as an instruction: each excluded item says *ruled out*, *owned elsewhere* or *deferred*.

Deferred criteria are held, not deleted, and their IDs are never reused. The consequence of shipping without them is written in the spec.

## Then

One test skeleton per ledger row, marked *not yet written*. → [what that looks like](../tests/availability/EDGE-3.spec.ts)
