const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const urls = [...html.matchAll(/(?:src|srcset|imagesrcset)="([^"]+)"/g)]
  .flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]))
  .filter((u) => u.startsWith('assets/'));

const uniq = [...new Set(urls)];
let ok = 0;
const missing = [];
for (const u of uniq) {
  if (fs.existsSync(path.join(root, u))) ok++;
  else missing.push(u);
}

console.log(`unique paths: ${uniq.length} | found: ${ok} | MISSING: ${missing.length}`);
missing.forEach((m) => console.log('  MISSING ->', m));
