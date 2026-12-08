import test from 'node:test';
import assert from 'node:assert/strict';
import { isPublished } from './publish.js';

test('a post goes out on its own day, not before', () => {
  assert.equal(isPublished('2026-12-21', '2026-12-20'), false);
  assert.equal(isPublished('2026-12-21', '2026-12-21'), true);
  assert.equal(isPublished('2026-12-21', '2027-01-02'), true);
});
test('it takes the Date the content schema produces', () => assert.equal(isPublished(new Date('2026-12-21'), '2026-12-21'), true));
test('a post that is already out stays out', () => assert.equal(isPublished('2024-12-17', '2026-12-08'), true));
