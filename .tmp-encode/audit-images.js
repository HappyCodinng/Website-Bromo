const fs = require('fs');
const path = require('path');
const vm = require('vm');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const metaCache = new Map();
async function meta(url) {
  if (metaCache.has(url)) return metaCache.get(url);
  const file = path.join(root, url);
  let result = null;
  if (fs.existsSync(file)) {
    try {
      const m = await sharp(file).metadata();
      result = { width: m.width, height: m.height, format: m.format };
    } catch (err) {
      result = { error: String(err) };
    }
  }
  metaCache.set(url, result);
  return result;
}

function parseAttrs(tag) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(tag))) attrs[m[1].toLowerCase()] = m[2];
  return attrs;
}

(async () => {
  const html = read('index.html');
  const code = read('js/data.js') + '\n' + read('js/app.js') +
    '\nJSON.stringify(PAKET.map(function (p) { return ticketCover(p); }));';
  const sandbox = {
    console,
    document: { addEventListener: () => {} },
    window: { addEventListener: () => {}, matchMedia: () => ({ matches: false }) },
  };
  const dynamic = JSON.parse(vm.runInNewContext(code, sandbox));

  const imgTags = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0])
    .concat(dynamic.flatMap((h) => [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0])));

  const sourceTags = [...html.matchAll(/<source\b[^>]*>/g)].map((m) => m[0])
    .concat(dynamic.flatMap((h) => [...h.matchAll(/<source\b[^>]*>/g)].map((m) => m[0])));

  const issues = [];
  let intrinsicChecks = 0;
  let srcsetChecks = 0;

  for (const tag of imgTags) {
    const a = parseAttrs(tag);
    if (!a.src) continue;
    if (!a.src.startsWith('assets/')) continue;
    const m = await meta(a.src);
    if (!m || m.error) { issues.push('MISSING/UNREADABLE img src: ' + a.src); continue; }

    const w = Number(a.width);
    const h = Number(a.height);
    if (!w || !h) {
      issues.push('NO intrinsic width/height: ' + a.src);
    } else {
      intrinsicChecks++;
      const declared = w / h;
      const actual = m.width / m.height;
      const diff = Math.abs(declared - actual) / actual;
      if (diff > 0.01) {
        issues.push('ASPECT mismatch ' + a.src + ' declared ' + w + 'x' + h + ' (' + declared.toFixed(3) +
          ') vs actual ' + m.width + 'x' + m.height + ' (' + actual.toFixed(3) + ')');
      }
    }

    const decorative = (a.class || '').split(/\s+/).indexOf('brand-mark') !== -1;
    if (a.alt === undefined) issues.push('MISSING alt: ' + a.src);
    if (!decorative && (!a.alt || !a.alt.trim())) issues.push('EMPTY alt: ' + a.src);
    if (!decorative && a.loading !== 'lazy' && a.fetchpriority !== 'high' && !a.loading) {
      issues.push('NO loading attr: ' + a.src);
    }
    if (a.decoding !== 'async') issues.push('NO decoding=async: ' + a.src);

    if (a.srcset) {
      for (const part of a.srcset.split(',')) {
        const [url, desc] = part.trim().split(/\s+/);
        if (!url || !desc) continue;
        const dm = /^(\d+)w$/.exec(desc);
        if (!dm || !url.startsWith('assets/')) continue;
        srcsetChecks++;
        const sm = await meta(url);
        if (!sm || sm.error) { issues.push('MISSING/UNREADABLE srcset: ' + url); continue; }
        if (Number(dm[1]) !== sm.width) {
          issues.push('WIDTH mismatch ' + url + ' descriptor ' + dm[1] + 'w vs actual ' + sm.width + 'w');
        }
      }
    }
  }

  for (const tag of sourceTags) {
    const a = parseAttrs(tag);
    if (!a.srcset) continue;
    for (const part of a.srcset.split(',')) {
      const [url, desc] = part.trim().split(/\s+/);
      if (!url || !desc) continue;
      const dm = /^(\d+)w$/.exec(desc);
      if (!dm || !url.startsWith('assets/')) continue;
      srcsetChecks++;
      const sm = await meta(url);
      if (!sm || sm.error) { issues.push('MISSING/UNREADABLE source srcset: ' + url); continue; }
      if (Number(dm[1]) !== sm.width) {
        issues.push('WIDTH mismatch ' + url + ' descriptor ' + dm[1] + 'w vs actual ' + sm.width + 'w');
      }
      const expectFormat = a.type === 'image/avif' ? 'heif' : a.type === 'image/webp' ? 'webp' : null;
      if (expectFormat && sm.format !== expectFormat) {
        issues.push('FORMAT mismatch ' + url + ' type=' + a.type + ' actual=' + sm.format);
      }
    }
  }

  console.log('IMG tags checked        :', imgTags.length);
  console.log('Intrinsic size checks   :', intrinsicChecks);
  console.log('Srcset width checks     :', srcsetChecks);
  console.log('Issues                  :', issues.length);
  issues.forEach((i) => console.log('  - ' + i));
})();
