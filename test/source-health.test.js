const assert = require('node:assert/strict');
const test = require('node:test');

const {
  deriveSourceObservationStates,
  describeSourceHealth,
  SOURCE_STALE_AFTER_DAYS,
  SourceObservationStateSchema,
} = require('../scripts/source-health');
const { Schema } = require('../scripts/effect-runtime');

const AS_OF = new Date('2026-08-31T12:00:00.000Z');

test('source health distinguishes active, quiet, stale, and never-observed feeds at exact boundaries', () => {
  const described = describeSourceHealth([
    {
      name: 'Active Feed',
      itemCount: 1,
      lastContributedAt: '2026-08-31T11:00:00.000Z',
    },
    {
      name: 'Quiet Feed',
      itemCount: 0,
      lastContributedAt: '2026-08-01T12:00:00.001Z',
    },
    {
      name: 'Stale Feed',
      itemCount: 0,
      lastContributedAt: '2026-08-01T12:00:00.000Z',
    },
    {
      name: 'Never Observed Feed',
      itemCount: 0,
      lastContributedAt: null,
    },
  ], AS_OF);

  assert.equal(SOURCE_STALE_AFTER_DAYS, 30);
  assert.deepEqual(described, [
    {
      name: 'Active Feed',
      itemCount: 1,
      lastContributedAt: '2026-08-31T11:00:00.000Z',
      status: 'active',
      quietForDays: 0,
    },
    {
      name: 'Quiet Feed',
      itemCount: 0,
      lastContributedAt: '2026-08-01T12:00:00.001Z',
      status: 'quiet',
      quietForDays: 29,
    },
    {
      name: 'Stale Feed',
      itemCount: 0,
      lastContributedAt: '2026-08-01T12:00:00.000Z',
      status: 'stale',
      quietForDays: 30,
    },
    {
      name: 'Never Observed Feed',
      itemCount: 0,
      lastContributedAt: null,
      status: 'unobserved',
      quietForDays: null,
    },
  ]);
});

test('source health rejects an invalid observation time instead of silently aging feeds', () => {
  assert.throws(
    () => describeSourceHealth([], 'not-a-date'),
    /source health observation time must be a valid date/,
  );
  assert.throws(
    () => deriveSourceObservationStates([], 'not-a-date'),
    /source health observation time must be a valid date/,
  );
});

test('source observation state machine distinguishes active, evicted, empty, degraded, stale, and unobserved sources', () => {
  const isObservationState = Schema.is(SourceObservationStateSchema);
  const states = deriveSourceObservationStates([
    {
      name: 'Active Feed',
      fetchSucceeded: true,
      fetchedEligibleCount: 5,
      selectedItemCount: 3,
      lastContributedAt: '2026-08-31T11:00:00.000Z',
    },
    {
      name: 'Krebs on Security',
      fetchSucceeded: true,
      fetchedEligibleCount: 4,
      selectedItemCount: 0,
      lastContributedAt: '2026-08-25T12:00:00.000Z',
    },
    {
      name: 'Empty Recent Feed',
      fetchSucceeded: true,
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: '2026-08-15T12:00:00.000Z',
    },
    {
      name: 'Degraded Feed',
      fetchSucceeded: false,
      fetchError: 'Feed returned status 503',
      fetchedEligibleCount: 0,
      selectedItemCount: 2,
      retainedItemCount: 2,
      lastContributedAt: '2026-08-30T12:00:00.000Z',
    },
    {
      name: 'Stale Evicted Feed',
      fetchSucceeded: true,
      fetchedEligibleCount: 2,
      selectedItemCount: 0,
      lastContributedAt: '2026-07-15T12:00:00.000Z',
    },
    {
      name: 'Stale Empty Feed',
      fetchSucceeded: true,
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: '2026-08-01T12:00:00.000Z',
    },
    {
      name: 'Unobserved Feed',
      fetchSucceeded: true,
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: null,
    },
  ], AS_OF);

  assert.ok(states.every((entry) => isObservationState(entry)));
  assert.deepEqual(states, [
    {
      state: 'active',
      name: 'Active Feed',
      fetchedEligibleCount: 5,
      selectedItemCount: 3,
      lastContributedAt: '2026-08-31T11:00:00.000Z',
      quietForDays: 0,
    },
    {
      state: 'evicted_by_top_n',
      name: 'Krebs on Security',
      fetchedEligibleCount: 4,
      selectedItemCount: 0,
      lastContributedAt: '2026-08-25T12:00:00.000Z',
      quietForDays: 6,
    },
    {
      state: 'empty_feed',
      name: 'Empty Recent Feed',
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: '2026-08-15T12:00:00.000Z',
      quietForDays: 16,
    },
    {
      state: 'degraded_fetch_error',
      name: 'Degraded Feed',
      fetchedEligibleCount: 0,
      selectedItemCount: 2,
      retainedItemCount: 2,
      fetchError: 'Feed returned status 503',
      lastContributedAt: '2026-08-30T12:00:00.000Z',
      quietForDays: 1,
    },
    {
      state: 'stale',
      name: 'Stale Evicted Feed',
      fetchedEligibleCount: 2,
      selectedItemCount: 0,
      lastContributedAt: '2026-07-15T12:00:00.000Z',
      quietForDays: 47,
    },
    {
      state: 'stale',
      name: 'Stale Empty Feed',
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: '2026-08-01T12:00:00.000Z',
      quietForDays: 30,
    },
    {
      state: 'unobserved',
      name: 'Unobserved Feed',
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: null,
      quietForDays: null,
    },
  ]);
});
