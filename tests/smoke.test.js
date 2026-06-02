const fs = require('node:fs');
const assert = require('node:assert/strict');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('src/styles.css', 'utf8');
const js = fs.readFileSync('src/app.js', 'utf8');

for (const route of ['login', 'register', 'forgot-password', 'store', 'app-details', 'messenger', 'feed', 'reels', 'profile', 'settings', 'admin']) {
  assert.match(html, new RegExp(`id="${route}"`), `missing #${route} page`);
}

for (const color of ['#7C3AED', '#5B21B6', '#A78BFA', '#F59E0B', '#0D0D1A', '#1A1A2E', '#2D2D4A']) {
  assert.ok(css.includes(color), `missing design token ${color}`);
}

for (const lang of ['bn', 'en', 'hi', 'ar']) {
  assert.match(js, new RegExp(`${lang}:`), `missing ${lang} translation entry`);
}

assert.ok(js.includes('AudioContext'), 'sound effects should use WebAudio');
assert.ok(html.includes('Diamond Arena Max'), 'premium gaming content should be present');
assert.ok(css.includes('scroll-snap-type:y mandatory'), 'reels should support snap scrolling');
console.log('ApexHub Pro static prototype smoke checks passed.');
