const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const code = read('js/data.js') + '\n' + read('js/app.js') +
  '\nJSON.stringify(PAKET.map(function (p) { return { id: p.id, html: ticketCover(p) }; }));';

const sandbox = {
  console,
  document: { addEventListener: () => {} },
  window: { addEventListener: () => {}, matchMedia: () => ({ matches: false }) },
};
const rendered = JSON.parse(vm.runInNewContext(code, sandbox));

const urls = [];
for (const item of rendered) {
  for (const m of item.html.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
    for (const part of m[1].split(',')) urls.push(part.trim().split(' ')[0]);
  }
}
const uniq = [...new Set(urls)];
const missing = uniq.filter((u) => !fs.existsSync(path.join(root, u)));

console.log('cards rendered :', rendered.length);
console.log('pictures       :', rendered.filter((r) => r.html.includes('<picture')).length);
console.log('alt non-kosong :', rendered.filter((r) => /alt="[^"]+"/.test(r.html)).length);
console.log('lazy + async   :', rendered.filter((r) => r.html.includes('loading="lazy"') && r.html.includes('decoding="async"')).length);
console.log('unique paths   :', uniq.length, '| found:', uniq.length - missing.length, '| MISSING:', missing.length);
missing.forEach((m) => console.log('  MISSING ->', m));
rendered.forEach((r) => {
  const folder = (r.html.match(/assets\/img\/([^/]+)\/800\.jpg/) || [])[1];
  const dims = (r.html.match(/width="(\d+)" height="(\d+)"/) || []).slice(1).join('x');
  console.log('  ' + r.id.padEnd(14), folder.padEnd(14), dims);
});
