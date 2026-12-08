// EDGE-2 - SPEC-09 - Phase 1 - BE
// IF a declared range is shorter than the requested session duration THEN the system shall derive
// no bookable start time from it.
// Reason: a thirty-minute range cannot host a fifty-minute session.
// Requirement text transcribed from the approved spec.
// Filling this in: take HOW from the code, never WHAT. If the code disagrees with the
// requirement above, that is a finding - do not tune the test to match it.
// Backend row: assert through APIRequestContext, not a browser. A browser-level test
// can never prove an API-only rule.

import { test, expect } from '@playwright/test';
import { signInAs } from '../support/auth-api';
import {
  deleteException,
  getBookableAvailability,
  isoDatePlusDays,
  putWeekly,
  signInAndIdentify,
  weekdayIndexOf,
  type BookableAvailability,
} from '../support/availability-api';

test('EDGE-2: a range shorter than the requested duration yields no bookable start time', async ({ request }) => {
  const teacher = await signInAndIdentify(request, 'T1');
  const date = isoDatePlusDays(29);
  const weekday = weekdayIndexOf(date);

  // Thirty minutes declared, fifty minutes requested - the case the reason clause names.
  expect((await putWeekly(request, teacher.token, [{ weekday, slots: [{ from: '09:00', to: '09:30' }] }])).status).toBe(200);
  await deleteException(request, teacher.token, date);

  const student = await signInAs(request, 'S1');
  const { status, body } = await getBookableAvailability(request, student, teacher.userId, {
    from: date,
    to: date,
    durationMinutes: 50,
  });
  expect(status).toBe(200);
  const day = (body as BookableAvailability).days.find((row) => row.date === date);
  expect(day?.bookableStartTimes ?? []).toEqual([]);
});
