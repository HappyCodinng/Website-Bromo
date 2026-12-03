const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// Pemakaian: node encode.js [fileSumber.webp] [folderKeluar] [lebar1 lebar2 ...]
// Contoh:    node encode.js Deck.webp deck 480 800 1200
// Default:   BBQ.webp -> assets/img/bbq, lebar 480 800 1200
const IMG = path.resolve(__dirname, '..', 'assets', 'img');
const SRC = path.resolve(IMG, process.argv[2] || 'BBQ.webp');
const OUT = path.resolve(IMG, process.argv[3] || 'bbq');
const WIDTHS = process.argv[4]
  ? process.argv.slice(4).map(Number)
  : [480, 800, 1200];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const w of WIDTHS) {
    const base = sharp(SRC).rotate().resize({ width: w, withoutEnlargement: true });

    await base.clone().avif({ quality: 55, effort: 4 }).toFile(path.join(OUT, `${w}.avif`));
    await base.clone().webp({ quality: 78 }).toFile(path.join(OUT, `${w}.webp`));
    await base.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, `${w}.jpg`));

    const meta = await sharp(SRC).metadata();
    console.log(`done ${w}w  (src ${meta.width}x${meta.height})`);
  }
  console.log('ALL DONE');
})().catch(e => { console.error(e); process.exit(1); });
