const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const REPO_ROOT = path.join(__dirname, '..');
const VERIFIER = path.join(
  REPO_ROOT,
  'contracts',
  'reporting-identity-verifier-v1.py',
);

test('versioned verifier bytes are immutable', () => {
  const bytes = fs.readFileSync(VERIFIER);
  const digest = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(digest, '1d2d2288de826cd45fc72ad3e95e86474fbb72ec4b104a305db17f3b3b32081b');
});
