import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, readingTime, slugify } from '../src/lib/format.ts';

test('slugify keeps similar tags apart', () => {
  assert.equal(slugify('C'), 'c');
  assert.equal(slugify('C++'), 'c-plus-plus');
  assert.equal(slugify('C#'), 'c-sharp');
  assert.equal(slugify('Übung & Größe'), 'uebung-groesse');
  assert.equal(slugify('  Web Security '), 'web-security');
});
test('slugify never returns an empty string', () => {
  assert.notEqual(slugify('漏洞'), '');
  assert.notEqual(slugify('漏洞'), slugify('逆向'));
});
test('formatDate is ISO and independent of the time zone', () => {
  assert.equal(formatDate(new Date('2026-12-14')), '2026-12-14');
});
test('readingTime is at least one minute', () => {
  assert.equal(readingTime(''), 1);
  assert.equal(readingTime('wort '.repeat(1000)), 5);
});
