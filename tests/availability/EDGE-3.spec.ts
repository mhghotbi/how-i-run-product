// EDGE-3 - SPEC-09 - Phase 1 - BE
// IF a teacher changes their timezone THEN the system shall leave the declared
// clock times unchanged, and shall leave every confirmed session at its stored
// instant and stored timezone.
// Reason: a declaration means "the hours I work", stated in local clock time, so
// free time follows the teacher; sold time does not move, because a student paid
// for a specific instant.
// Requirement text transcribed from the approved spec.
// Filling this in: take HOW from the code, never WHAT. If the code disagrees with the
// requirement above, that is a finding - do not tune the test to match it.
// Backend row: assert through APIRequestContext, not a browser. A browser-level test
// can never prove an API-only rule.

import { test } from '@playwright/test';

// The skeleton, trimmed: the requirement is fixed before the check is.
test.fixme("EDGE-3: a timezone change leaves declared clock times and every confirmed session's stored instant unchanged", async () => {});
