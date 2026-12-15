
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('Application should contain the welcome message', () => {
    const html = fs.readFileSync('index.html', 'utf8');

    assert.ok(
        html.includes('Welcome to GitHub Actions and CI/CD Demo!')
    );
});
