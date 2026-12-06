const test = require('node:test');
const assert = require('node:assert/strict');
const { average, letter } = require('../src/grades');

test('average of [90, 80, 70] is 80', () => {
  assert.equal(average([90, 80, 70]), 80);
});

test('average throws on an empty array', () => {
  assert.throws(() => average([]), /non-empty/);
});

test('letter grades follow the scale', () => {
  assert.equal(letter(95), 'A');
  assert.equal(letter(80), 'B');
  assert.equal(letter(59.9), 'F');
});
