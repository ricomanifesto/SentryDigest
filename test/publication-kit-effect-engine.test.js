// Runs this publication kit test file in its own process with the repository's unit suite.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { after } = require('node:test');

// These tests check that no publication scratch directory is left in the
// temporary directory. Other test processes create the same kind of directory,
// so give this process a temporary directory of its own.
const privateTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'publication-kit-effect-engine-'));
process.env.TMPDIR = privateTmp;
after(() => fs.rmSync(privateTmp, { recursive: true, force: true }));

require('../publication/test/effect-engine.test');
