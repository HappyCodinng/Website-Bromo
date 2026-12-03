const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const imgRoot = path.join(root, 'assets', 'img');
const archive = path.join(root, '.asset-archive', '2026-11-28');
const read = (p) => fs.readFileSync(p, 'utf8');

/* ---------- Safety: kumpulkan semua referensi runtime ---------- */
const sources = ['index.html',
  ...fs.readdirSync(path.join(root, 'css')).filter((f) => f.endsWith('.css')).map((f) => 'css/' + f),
  ...fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js')).map((f) => 'js/' + f)];
const sourceText = sources.map((f) => read(path.join(root, f))).join('\n');
const extractRefs = (text) => [...new Set([...text.matchAll(/assets\/[^\s"'()<>]+/g)]
  .map((m) => m[0].replace(/[),;]+$/, '')))];

const code = read(path.join(root, 'js/data.js')) + '\n' + read(path.join(root, 'js/app.js')) +
  '\nJSON.stringify(PAKET.map(function (p) { return ticketCover(p); }));';
const sandbox = {
  console,
  document: { addEventListener: () => {} },
  window: { addEventListener: () => {}, matchMedia: () => ({ matches: false }) },
};
const rendered = JSON.parse(vm.runInNewContext(code, sandbox));
const runtimeRefs = new Set([
  ...extractRefs(sourceText),
  ...rendered.flatMap((html) => extractRefs(html)),
]);

/* ---------- Kandidat sesuai audit ---------- */
const candidates = new Set();
const addDir = (relDir) => {
  const abs = path.join(root, relDir);
  (function walk(d) {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) walk(full);
      else candidates.add(path.relative(root, full).replace(/\\/g, '/'));
    }
  })(abs);
};
addDir('assets/img/trip');
for (const stem of ['1600', '2000']) {
  for (const folder of ['suite', 'sunrise']) {
    for (const ext of ['avif', 'webp', 'jpg']) {
      candidates.add(`assets/img/${folder}/${stem}.${ext}`);
    }
  }
}
candidates.add('assets/img/trip.webp');
candidates.add('assets/img/BROMO HILLSIDE.webp');

/* ---------- Guard ---------- */
const stillUsed = [...candidates].filter((rel) => runtimeRefs.has(rel));
if (stillUsed.length) {
  console.error('DIBATALKAN: kandidat masih direferensikan runtime:');
  stillUsed.forEach((rel) => console.error('  ', rel));
  process.exit(1);
}
const missing = [...candidates].filter((rel) => !fs.existsSync(path.join(root, rel)));
if (missing.length) {
  console.error('DIBATALKAN: file tidak ditemukan:');
  missing.forEach((rel) => console.error('  ', rel));
  process.exit(1);
}

/* ---------- Pindahkan ---------- */
const moved = [];
for (const rel of [...candidates].sort()) {
  const src = path.join(root, rel);
  const dest = path.join(archive, path.relative(root, src));
  if (fs.existsSync(dest)) {
    console.error('DIBATALKAN: tujuan sudah ada:', dest);
    process.exit(1);
  }
  const bytes = fs.statSync(src).size;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(src, dest);
  moved.push({ rel, bytes });
}

const manifest = [
  'Arsip aset tidak terpakai — ' + new Date().toISOString().slice(0, 10),
  'Dipindahkan, bukan dihapus. Untuk memulihkan, salin tiap path di bawah kembali ke root proyek.',
  '',
  ...moved.map((m) => m.rel),
].join('\n');
fs.writeFileSync(path.join(archive, 'RESTORE-MANIFEST.txt'), manifest, 'utf8');

const total = moved.reduce((a, m) => a + m.bytes, 0);
console.log('dipindahkan:', moved.length, 'file |', (total / 1048576).toFixed(2), 'MB');
console.log('tujuan:', path.relative(root, archive));
console.log('manifes: .asset-archive/2026-11-28/RESTORE-MANIFEST.txt');
