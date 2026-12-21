// September 2026 regression checks. Run with Node.js, no packages needed.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const { sessions, stats } = vm.runInNewContext(source('campaign.js') + '\ncampaign');
assert.equal(sessions.length, 49);
assert.equal(new Set(sessions.map(s => s.id)).size, 49);
assert.equal(sessions.filter(s => s.latitude !== null && s.longitude !== null).length, 47);
assert.equal(sessions.filter(s => s.intersection === 'Yes').length, 12);
for (const [label, count] of Object.entries({ Sun: 29, Shade: 18, Unknown: 2 })) {
    assert.equal(sessions.filter(s => s.classification === label).length, count);
}

// Independently reproduce the five notebook rows from the exported session means.
for (const key of Object.keys(stats.MEAN)) {
    const values = sessions.map(s => s.values[key]).filter(Number.isFinite).sort((a,b) => a-b);
    const n = values.length;
    const mean = values.reduce((sum, x) => sum + x, 0) / n;
    const variance = values.reduce((sum, x) => sum + (x - mean) ** 2, 0) / (n - 1);
    const median = (values[Math.floor((n - 1) / 2)] + values[Math.floor(n / 2)]) / 2;
    const expected = { MEAN: mean, STD: Math.sqrt(variance), MEDIAN: median,
                       MIN: values[0], MAX: values[n - 1] };
    for (const [label, value] of Object.entries(expected)) {
        assert.ok(Math.abs(stats[label][key] - value) < 1e-8, key + ' ' + label);
    }
}
console.log('Verified campaign counts and all five statistics for every measurement.');
