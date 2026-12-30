import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, readingTime } from '../src/lib/format.ts';

test('formatDate is ISO and independent of the time zone', () => {
  assert.equal(formatDate(new Date('2026-12-14')), '2026-12-14');
});
test('readingTime is at least one minute', () => {
  assert.equal(readingTime(''), 1);
  assert.equal(readingTime('wort '.repeat(1000)), 5);
});
