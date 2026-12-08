# B27: Negotiated usage discount

Status: Approved · Owner: Product · Roadmap goal: [M2](../roadmap.md) · Standing rule from: [ADR-026](../decisions/ADR-026-settlement-never-refuses.md)

> **In one line:** a negotiated price that ends by itself, and never surprises anyone.

## Summary

**What changes for the customer:** an account with a negotiated discount pays less on one model, up to a set amount of usage, then pays the normal price again. Their API requests and replies stay exactly the same.

**The shape:** one account, one model, a percentage off, and a cap on usage. No end date.

**Slices:** `S1` discounts are charged · `S2` administrators manage them · `S3` customers see their own

## Problem

Business customers negotiate. The product needs a way to give one customer a better price on one model, as a general capability, not a one-off. Today every call is priced from the model's single list price, so there is no way to do it. The existing discount codes only lower the price of a wallet top-up; they have nothing to do with what a call costs.

## A grant's life, in five moments

*Invented numbers.* An administrator gives one account 20% off one model, with a cap of $100 of list-price usage.

| Moment | List price of the call | Customer pays | Used / cap | Rule |
|---|---|---|---|---|
| Grant created | | | $0 / $100 | `INV-1`: past usage does not count |
| A day of calls | $60 | $48 | $60 / $100 | 20% off |
| One call crosses the cap | $50 | $32 + $10 = **$42** | $100 / $100 | `GUARD-1`: split at the cap |
| Next call | $10 | $10 | $100 / $100 | `GUARD-2`: list price, no error |
| Cap raised to $150 | $10 | $8 | $110 / $150 | `INV-14`: the discount resumes |

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Discounting: created, used = 0
    Discounting --> Discounting: edited, used kept
    Discounting --> AtCap: used reaches cap, or cap lowered to it
    AtCap --> Discounting: cap raised
    Discounting --> [*]: deleted or replaced
    AtCap --> [*]: deleted or replaced
```

**Trace one row:** decision of 16 Aug, *split a call that crosses the cap* → rule `GUARD-1` → test `AC-3` → the third moment above.

## Goals

1. An administrator can give one account a percentage off one model.
2. The discount applies by itself. The caller does nothing different.
3. The discount is bounded. Once the account's usage under it reaches the cap, the normal price returns with no admin action.
4. The customer can see every discount on their own account.

## Non-goals

- A discount across several models or a whole account. One grant covers exactly one (account, model) pair.
- A time-limited offer. A grant has no expiry date, only a usage cap.
- Stacking. Two grants never combine on one pair.
- A pause switch. Ending a grant means deleting it.
- Any change to discount codes or top-up prices.

## Rules this spec must respect

| Standing rule | In short | This spec |
|---|---|---|
| `R-BILL-01` | No charge for work the caller did not receive | Complies: a grant changes only the price of a charge that was going to happen anyway |
| `R-BILL-11` | A delivered charge is never refused | Complies: reaching the cap returns the normal price; it never blocks the call (`AC-4`) |
| `R-API-01` | Existing client code keeps working | Complies: nothing in the API changes (`AC-13`) |
| `R-API-03` | No internal detail reaches the caller | Complies: a grant is shown only on the account holder's own Usage screen |

## This spec's rules

### Pricing a call

| ID | Rule |
|---|---|
| `INV-1` | A grant's used amount **shall** count only usage from the moment the grant was created. *So a customer's past usage never eats into a new discount.* |
| `INV-2` | **While** a grant is active, the pre-call balance check **shall** price the request at the discounted rate. *So a customer is never refused at full price for a call they could afford at their own price.* |
| `INV-3` | A grant **shall** affect only the exact account and model it names. |
| `GUARD-1` | **If** a call would carry the used amount past the cap, **then** the part up to the cap is charged at the discount and the rest of that same call at the normal price. |
| `GUARD-2` | **If** the cap is already reached, **then** every further call on that pair is charged at the normal price, with no error and no admin action. |

### Changing a grant

| ID | Rule |
|---|---|
| `INV-8` | A pair **shall** hold at most one grant. A confirmed replacement ends the old grant and starts the new one at zero. |
| `GUARD-4` | **If** an administrator creates a grant for a pair that already has one and has not confirmed the replacement, **then** it is refused and the existing grant stays exactly as it was. *So nobody resets a customer's usage by accident.* |
| `INV-9` | Editing a grant's percentage or cap **shall** never change its used amount. |
| `GUARD-5` | **If** a cap is edited to or below the used amount, **then** the next call is charged at the normal price. |
| `INV-13` | A call **shall** be priced against its grant as it stands when the call is settled, even if the grant changed while the call was running. |
| `INV-14` | Raising a cap above the used amount **shall** make the discount apply again to the new headroom. |
| `INV-15` | Every create, edit, replacement and delete **shall** record which administrator made it and when. |

> [!IMPORTANT]
> **Judgment call: no new locking for the cap.** When several calls settle at the same instant, each may still see headroom, so a grant can pass its cap by a little. That is accepted: the overshoot is small, it only ever favours the customer, and preventing it would mean new locking in the charge path. What is never accepted is a lost count: `INV-16` below.

| ID | Rule |
|---|---|
| `INV-16` | Every settled call **shall** add the list-price cost of its discounted part to the used amount exactly once, however many settle together. The only overshoot allowed is from calls settling at the same moment, *never from a count being lost*. |

### Who sees what

| ID | Rule |
|---|---|
| `INV-12` | The account holder **shall** see every grant on their own account: model, percentage, cap, used and remaining. **Where** the account has no grant, no discount section is shown. *So a customer without a negotiated price is never told one exists.* |
| `GUARD-6` | **If** an account holder views grants, **then** only their own are shown. |

## Acceptance criteria (selection)

*Excerpt: missing IDs are omitted, not lost.*

### S1: discounts are charged

| ID | Given | When | Then | Proves |
|---|---|---|---|---|
| `AC-2` | A grant below its cap | A call keeps the total under the cap | The whole call is discounted; used amount rises by its full-price cost | `INV-1` |
| `AC-3` | A grant with less headroom than the next call | That call is billed | Discount up to the cap, normal price on the rest; used amount lands exactly on the cap | `GUARD-1` |
| `AC-4` | A grant at its cap | Another call is made | Normal price, no error, no admin action | `GUARD-2` |
| `AC-5` | Usage on a model before any grant | A grant is created, then a call is made | The used amount counts from zero | `INV-1` |
| `AC-6` | A grant for account A on model X | B calls X, or A calls another model | Neither call is affected | `INV-3` |
| `AC-8` | A balance that covers a call at the discount but not at full price | The request arrives | It is admitted | `INV-2` |
| `AC-13` | An account with a grant | Any API request or reply is compared with an account without one | Nothing differs | `R-API-01` |
| `AC-14` | A pair with a grant already in use | A new grant is created without confirming | Refused; the old grant is unchanged | `GUARD-4` |
| `AC-16` | The same pair | A new grant is created and the replacement confirmed | One grant, new terms, used amount zero | `INV-8` |
| `AC-18` | A grant in use | Its cap is lowered to or below the used amount | Next call at normal price; used amount unchanged | `GUARD-5` `INV-9` |
| `AC-24` | A call admitted under a grant | The grant is deleted before the call settles | The call is charged at the normal price | `INV-13` |
| `AC-25` | A used-up grant | Its cap is raised | The next call is discounted again, up to the new headroom | `INV-14` |
| `AC-28` | An administrator creates, edits, replaces and deletes a grant | The records are read afterwards | Each of the four shows who did it and when | `INV-15` |
| `AC-29` | A grant with plenty of headroom | Several calls settle at the same time | Used amount rises by exactly the sum of their list-price costs | `INV-16` |

### S2 and S3: the two screens

| ID | Given | When | Then | Proves |
|---|---|---|---|---|
| `AC-21` | Grants on several accounts | An administrator opens the admin screen | Each shows account, model, percentage, cap and used amount; a replacement asks for confirmation first | `GUARD-4` |
| `AC-22` | An account with grants on two models | The holder opens the Usage screen | Both are listed with all five fields | `INV-12` |
| `AC-23` | Accounts A and B, each with a grant | A looks at their discounts in any way open to them | Only A's grant appears | `GUARD-6` |
| `AC-27` | An account with no grant | The holder opens the Usage screen | No discount section appears | `INV-12` |

## Slices

| Slice | Delivers | Not yet |
|---|---|---|
| `S1` | Discounts are charged, and edits, replacements and deletes take effect | No screen; grants are managed through an admin-only interface |
| `S2` | Administrators manage grants in the console and see each one's usage | The customer cannot see their grants |
| `S3` | The customer sees their own grants on the Usage screen | Nothing; this completes the item |

The first slice is worth something alone: a discounted charge is money to the customer before any screen exists.

## Decisions

The spec went through two review rounds. Every open question was answered on the record, and the answers are kept here with their dates.

| When | Question | Decision |
|---|---|---|
| 16 Aug | Who manages grants? | Administrators only. A grant covers all of the account's keys, not one key. |
| 16 Aug | What if one call crosses the cap? | Split it: discount up to the cap, normal price for the rest. |
| 16 Aug | Does a grant expire? | No. It is bounded by usage only. |
| 16 Aug | Does past usage count? | No. A grant counts from its creation forward. |
| 16 Aug | Build new locking for the cap? | No. A small overshoot when calls settle together is accepted. |
| 30 Sep | Can two grants exist on one pair? | No. A new one replaces the old only after a confirmation saying so, and starts from zero. |
| 30 Sep | Can terms be edited? | Yes, percentage and cap. An edit keeps the used amount. No pause switch: ending means deleting. |
| 30 Sep | What if a grant changes while a call is running? | The call is priced against the grant as it stands when it settles. |
| 30 Sep | Does the customer see their grants? | Yes, every grant on their own account, with used and remaining amounts. |
| 30 Sep | Who changed what? | Every change records the administrator and the time. |
| 30 Sep | How much overshoot is "small"? | Only what calls settling at the same moment can cause. A lost count, never (`INV-16`). |

---

**END OF CONTRACT.** Rules live only above this line. Below is context for the developer; it creates no obligation.

## Evidence

*Checked read-only against the product code at a stated commit (ID removed).*

- Every billable call is priced from the model's list rate. The pricing step takes no account or discount input.
- The nearest existing feature is discount codes: admin-managed, percentage-based and capped, but applied to a top-up order, never to a call.

## Questions left to the developer

- How a grant and its used amount are stored. Constraint: `INV-1`, `INV-8`, `INV-15`, and every discounted charge can be reconstructed later, even after the grant is deleted.
- Where the discount is applied in the pricing path. Constraint: the pre-call check and settlement compute the same price for the same account, model and moment (`INV-2`).
- How the account holder's view knows whose grants to return. Constraint: nothing the caller sends can select another account (`GUARD-6`).
