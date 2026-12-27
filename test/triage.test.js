import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestLabel } from '../src/triage.js';

test('labels bugs', () => {
  assert.equal(suggestLabel('App crashes on start'), 'bug');
});

test('labels documentation', () => {
  assert.equal(suggestLabel('Fix typo in README'), 'documentation');
});

test('labels feature requests', () => {
  assert.equal(suggestLabel('Add dark mode'), 'enhancement');
});

test('labels questions', () => {
  assert.equal(suggestLabel('How do I run this?'), 'question');
});

test('falls back when nothing matches', () => {
  assert.equal(suggestLabel('Hello there'), 'needs-triage');
});
