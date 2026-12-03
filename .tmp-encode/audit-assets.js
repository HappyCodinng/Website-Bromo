const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const imgRoot = path.join(root, 'assets', 'img');
const read = (p) => fs.readFileSync(p, 'utf8');

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const alias = { thumnail: 'thumbnail' };
const kb = (b) => (b / 1024).toFixed(1) + ' KB';
const mb = (b) => (b / 1048576).toFixed(2) + ' MB';

(async () => {
  /* ---------- 1. Inventaris ---------- */
  const files = [];
  const walk = async (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) { await walk(full); continue; }
      const stat = fs.statSync(full);
      const rel = path.relative(root, full).replace(/\\/g, '/');
      let dims = '-';
      if (/\.(webp|jpe?g|png|avif|gif)$/i.test(ent.name)) {
        try {
          const m = await sharp(full).metadata();
          dims = m.width + 'x' + m.height;
        } catch (e) { dims = '?'; }
      }
      files.push({
        rel, name: ent.name, ext: path.extname(ent.name).toLowerCase(),
        bytes: stat.size, mtime: stat.mtime.toISOString().slice(0, 10), dims,
        hash: crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex'),
      });
    }
  };
  await walk(imgRoot);

  /* ---------- 2. Referensi ---------- */
  const sources = ['index.html',
    ...fs.readdirSync(path.join(root, 'css')).filter((f) => f.endsWith('.css')).map((f) => 'css/' + f),
    ...fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js')).map((f) => 'js/' + f)];
  const sourceText = sources.map((f) => read(path.join(root, f))).join('\n');
  const docs = ['README.md', 'assets/img/README.txt'];
  const docText = docs.map((f) => read(path.join(root, f))).join('\n');

  const extractRefs = (text) => [...new Set([...text.matchAll(/assets\/[^\s"'()<>]+/g)]
    .map((m) => m[0].replace(/[),;]+$/, '')))];
  const literalRefs = new Set(extractRefs(sourceText));
  const docRefs = new Set(extractRefs(docText));

  const code = read(path.join(root, 'js/data.js')) + '\n' + read(path.join(root, 'js/app.js')) +
    '\nJSON.stringify(PAKET.map(function (p) { return ticketCover(p); }));';
  const sandbox = {
    console,
    document: { addEventListener: () => {} },
    window: { addEventListener: () => {}, matchMedia: () => ({ matches: false }) },
  };
  const rendered = JSON.parse(vm.runInNewContext(code, sandbox));
  const dynamicRefs = new Set();
  for (const html of rendered) for (const u of extractRefs(html)) dynamicRefs.add(u);

  const runtimeRefs = new Set([...literalRefs, ...dynamicRefs]);
  const broken = [...runtimeRefs].filter((u) => !fs.existsSync(path.join(root, u)));

  /* Folder yang benar-benar dipakai runtime */
  const usedFolders = new Set();
  for (const u of runtimeRefs) {
    const m = u.match(/^assets\/img\/([^/]+)\//);
    if (m) usedFolders.add(norm(m[1]));
  }
  const usedFolderNames = [...usedFolders].sort();

  /* ---------- 3. Klasifikasi ---------- */
  const classify = (f) => {
    if (runtimeRefs.has(f.rel)) return 'RUNTIME';
    if (f.rel.split('/').length === 3) {
      if (f.ext === '.txt') return 'DOC-ONLY';
      const stem = norm(path.basename(f.name, f.ext));
      if (/^logo\.(png|webp)$/i.test(f.name)) return 'SOURCE-MASTER';
      if (usedFolders.has(stem) || usedFolders.has(alias[stem])) return 'SOURCE-MASTER';
      return 'SOURCE-UNUSED';
    }
    if (docRefs.has(f.rel)) return 'DOC-ONLY';
    return 'ORPHAN';
  };
  files.forEach((f) => { f.status = classify(f); });

  /* ---------- 4. Duplikat ---------- */
  const byHash = {};
  files.forEach((f) => (byHash[f.hash] ||= []).push(f.rel));
  const duplicateGroups = Object.entries(byHash).filter(([, v]) => v.length > 1);

  /* ---------- 5. Output ---------- */
  const totalBytes = files.reduce((a, f) => a + f.bytes, 0);
  console.log('=== RINGKASAN ===');
  console.log('file:', files.length, '| total:', mb(totalBytes));
  for (const st of ['RUNTIME', 'SOURCE-MASTER', 'SOURCE-UNUSED', 'DOC-ONLY', 'ORPHAN']) {
    const g = files.filter((f) => f.status === st);
    console.log(st.padEnd(15), String(g.length).padStart(3), 'file', mb(g.reduce((a, f) => a + f.bytes, 0)).padStart(9));
  }
  console.log('referensi runtime unik:', runtimeRefs.size, '| broken:', broken.length);
  broken.forEach((u) => console.log('  BROKEN ->', u));
  console.log('folder dipakai:', usedFolderNames.join(', '));

  console.log('\n=== FILE ROOT (master / sumber asli) ===');
  files.filter((f) => f.rel.split('/').length === 3).sort((a, b) => b.bytes - a.bytes).forEach((f) =>
    console.log(f.name.padEnd(22), kb(f.bytes).padStart(9), f.dims.padEnd(10), f.status));

  console.log('\n=== FOLDER TURUNAN ===');
  const perFolder = {};
  files.filter((f) => f.rel.split('/').length > 3).forEach((f) => {
    const d = f.rel.split('/').slice(0, 3).join('/');
    (perFolder[d] ||= []).push(f);
  });
  for (const [d, g] of Object.entries(perFolder).sort()) {
    const used = g.filter((f) => f.status === 'RUNTIME').length;
    console.log(d.padEnd(34), String(used).padStart(2) + '/' + g.length, 'dipakai',
      mb(g.reduce((a, f) => a + f.bytes, 0)).padStart(9), used ? '' : '<-- TIDAK DIPAKAI');
  }

  console.log('\n=== FILE TIDAK DIPAKAI (ORPHAN / DOC-ONLY / SOURCE-UNUSED) ===');
  files.filter((f) => ['ORPHAN', 'DOC-ONLY', 'SOURCE-UNUSED'].includes(f.status)).forEach((f) =>
    console.log(f.status.padEnd(14), f.rel.padEnd(46), kb(f.bytes).padStart(9)));

  const reclaim = files.filter((f) => ['ORPHAN', 'SOURCE-UNUSED'].includes(f.status)).reduce((a, f) => a + f.bytes, 0);
  console.log('\nPotensi reclaim (ORPHAN + SOURCE-UNUSED):', mb(reclaim));

  console.log('\n=== DUPLIKAT EKSAK (SHA-256) ===');
  if (!duplicateGroups.length) console.log('tidak ada');
  duplicateGroups.forEach(([h, v]) => {
    console.log(h.slice(0, 12), kb(files.find((f) => f.rel === v[0]).bytes));
    v.forEach((p) => console.log('  ', p));
  });

  console.log('\n=== 15 FILE TERBESAR ===');
  files.slice().sort((a, b) => b.bytes - a.bytes).slice(0, 15).forEach((f) =>
    console.log(kb(f.bytes).padStart(10), f.dims.padEnd(10), f.status.padEnd(14), f.rel));

  console.log('\n=== ALT ===');
  const imgs = [...read(path.join(root, 'index.html')).matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => !/\balt=/.test(t));
  console.log('img statis:', imgs.length, '| tanpa alt:', noAlt.length);
  noAlt.forEach((t) => console.log('  ', t.replace(/\s+/g, ' ').slice(0, 160)));
  console.log('img dinamis:', rendered.length, '| tanpa alt:', rendered.filter((h) => !/alt="[^"]+"/.test(h)).length);

  console.log('\n=== NAMA FILE SUMBER DENGAN HURUF BESAR ===');
  files.filter((f) => !f.rel.includes('/') && /[A-Z]/.test(f.name)).forEach((f) => console.log(' ', f.name));
})();
