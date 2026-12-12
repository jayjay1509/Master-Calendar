import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exampleEvents } from '../src/domain/examples.ts';
import { decodeSnapshot, emptySnapshot, validateDraft } from '../src/domain/calendar.ts';

test('example events are valid, localised templates and never populate a new calendar', () => {
  const fr = exampleEvents('2026-12-12', 'fr');
  const en = exampleEvents('2026-12-12', 'en');
  assert.equal(fr.length, 5);
  assert.equal(new Set(fr.map((event) => event.id)).size, 5);
  assert.ok(fr.every((event) => validateDraft(event) === null));
  assert.notEqual(fr[0].title, en[0].title);
  assert.equal(fr[0].date, '2026-12-12');
  assert.equal(emptySnapshot().events.length, 0);
  assert.equal(decodeSnapshot(JSON.stringify({ ...emptySnapshot(), events: fr })).events.length, 5);
});
