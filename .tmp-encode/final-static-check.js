const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

let failed = 0;
function check(name, ok, detail) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' -> ' + detail : ''));
  if (!ok) failed++;
}

/* CSS brace balance after stripping comments and quoted strings. */
for (const file of ['css/base.css', 'css/components.css']) {
  let css = read(file)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
  let open = 0;
  let close = 0;
  for (const ch of css) {
    if (ch === '{') open++;
    if (ch === '}') close++;
  }
  check('CSS braces ' + file, open === close, open + ' open / ' + close + ' close');
}

const html = read('index.html');

/* Unique IDs. */
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
check('unique HTML IDs', dupes.length === 0, ids.length + ' ids' + (dupes.length ? ', duplicates: ' + dupes.join(', ') : ''));

/* Runtime-filled placeholder links are expected, but count them explicitly. */
const emptyHref = [...html.matchAll(/<a\b[^>]*href="#"[^>]*>/g)].map((m) => m[0]);
check('placeholder href="#" hanya link yang diisi JS', emptyHref.length === 3, emptyHref.length + ' link');

/* Removed booking form should not come back. */
check('tidak ada bookingForm', html.indexOf('bookingForm') === -1 && html.indexOf('booking.js') === -1, '');

/* All external new-tab links need rel=noopener. */
const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((m) => m[0]);
const unsafeBlank = blankLinks.filter((tag) => !/rel="[^"]*noopener/.test(tag));
check('target=_blank punya rel=noopener', unsafeBlank.length === 0, blankLinks.length + ' link');

/* Cache-buster must be identical on all CSS/JS references. */
const versions = [...html.matchAll(/\?v=([^"']+)/g)].map((m) => m[1]);
check('cache-buster konsisten', versions.length > 0 && versions.every((v) => v === versions[0]), versions.length + ' ref, ' + versions[0]);

/* README should describe the current 5-view app without the removed form. */
const readme = read('README.md');
check('README tidak menyebut booking.js', readme.indexOf('booking.js') === -1, '');
check('README tidak menyebut form booking', !/form booking/i.test(readme), '');
check('README menyebut 5 view', /5 halaman SPA/.test(readme), '');

/* Placeholder data still needs real values from the owner. */
const placeholders = [];
if (html.indexOf('bromohillside.example') !== -1) placeholders.push('email');
if (html.indexOf('forms.example.com') !== -1) placeholders.push('URL survei');
console.log('INFO placeholder tersisa: ' + (placeholders.length ? placeholders.join(', ') : 'tidak ada'));

process.exitCode = failed ? 1 : 0;
