const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

function collectUrls() {
  const html = read('index.html');
  const code = read('js/data.js') + '\n' + read('js/app.js') +
    '\nJSON.stringify(PAKET.map(function (p) { return ticketCover(p); }));';
  const sandbox = {
    console,
    document: { addEventListener: () => {} },
    window: { addEventListener: () => {}, matchMedia: () => ({ matches: false }) },
  };
  const dynamic = JSON.parse(vm.runInNewContext(code, sandbox));
  const docs = [html, ...dynamic];
  const urls = [];
  for (const doc of docs) {
    for (const m of doc.matchAll(/(?:src|srcset|imagesrcset|href)="([^"]+)"/g)) {
      for (const part of m[1].split(',')) {
        const url = part.trim().split(/\s+/)[0];
        if (url && url.startsWith('assets/')) urls.push(url);
      }
    }
  }
  return [...new Set(urls)];
}

function checkCase(url) {
  const parts = url.split('/');
  let dir = root;
  for (const part of parts) {
    const entries = fs.readdirSync(dir);
    if (!entries.includes(part)) {
      const ci = entries.find((e) => e.toLowerCase() === part.toLowerCase());
      return ci ? 'CASE ' + parts.slice(0, parts.indexOf(part)).join('/') + '/' + part + ' -> actual "' + ci + '"' : null;
    }
    dir = path.join(dir, part);
  }
  return null;
}

const urls = collectUrls();
const issues = urls.map((u) => ({ u, issue: checkCase(u) })).filter((x) => x.issue);
console.log('URLs checked:', urls.length, '| case issues:', issues.length);
issues.forEach((x) => console.log('  ' + x.issue + '  (' + x.u + ')'));
