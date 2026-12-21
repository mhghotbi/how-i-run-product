// RECONSTRUCTED EXAMPLE. Invented product ("hall booking"), invented IDs, invented helpers.
// It shows the shape of a filled acceptance test. It is not a copy of any company's test and cannot run.
//
// RM-2 - SPEC-HALL-1 - BE
// IF an open window is shorter than the requested rental length THEN the system shall offer
// no start time from it.
// Reason: a sixty-minute window cannot host a ninety-minute rental.
// Requirement text is copied from the approved spec, not derived from the code.

import { test, expect } from '@playwright/test';
import { api } from './helpers'; // invented helper, not included

test('RM-2: a window shorter than the rental offers no start time', async ({ request }) => {
  // A hall manager opens the hall for 60 minutes on one day.
  await api.setOpenWindow(request, { hall: 'H1', date: '2030-03-04', from: '09:00', to: '10:00' });

  // A renter asks for 90 minutes the same day.
  const offers = await api.getStartTimes(request, { hall: 'H1', date: '2030-03-04', minutes: 90 });

  expect(offers.status).toBe(200);
  expect(offers.startTimes).toEqual([]);
});
