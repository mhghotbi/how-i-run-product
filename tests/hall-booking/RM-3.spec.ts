// RECONSTRUCTED EXAMPLE. Invented product, invented IDs. A skeleton: it cannot run.
//
// RM-3 - SPEC-HALL-1 - BE
// IF a hall manager changes the hall's timezone THEN the system shall keep the declared
// open hours as local clock times, and keep every confirmed rental at its stored instant.
// Reason: "open 9 to 5" means local time, so open hours follow the hall;
// a renter paid for a specific moment, so a sold rental does not move.

import { test } from '@playwright/test';

// Written when the spec is approved: the requirement is fixed before the check is.
test.fixme('RM-3: a timezone change keeps open hours as clock times and confirmed rentals at their instant', async () => {});
