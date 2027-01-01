const assert = require("node:assert/strict");
const pkg = require("./");

const specification = pkg.getSpecification();
const record = pkg.getRecord();
const email = pkg.getSourceEmail();

assert.match(specification, /REC-0010/);
assert.equal(record.entry_id, "REC-0003");
assert.match(email, /Message-ID:/);
assert.equal(record.coupled_model.frequency_hz, 50000);

console.log("Package data and public API verified");
