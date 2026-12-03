const fs = require('fs');
const path = require('path');

const file = path.resolve(__dirname, '..', 'index.html');
let html = fs.readFileSync(file, 'utf8');

function replaceAll(from, to, expected, label) {
  const count = html.split(from).length - 1;
  if (count !== expected) {
    throw new Error(label + ': expected ' + expected + ' occurrence(s), found ' + count);
  }
  html = html.split(from).join(to);
  console.log('ok  ' + label + ' (' + count + ')');
}

/* Escape raw ampersands in text/attributes. */
replaceAll('Cafe & Penginapan', 'Cafe &amp; Penginapan', 2, 'title/og:title ampersand');
replaceAll('tiket & reservasi', 'tiket &amp; reservasi', 1, 'description ampersand');
replaceAll('Malang&output=embed', 'Malang&amp;output=embed', 1, 'iframe ampersand');

/* Keep the hero summary aligned with all six ticket types. */
replaceAll(
  'Tiket Diamond, Sunrise, Platinum, Happy Coffee &amp; Silver — mulai Rp 25rb/orang.',
  'Tiket Diamond, Sunrise, Platinum, Happy Coffee, Coffee Break &amp; Silver — mulai Rp 25rb/orang.',
  1,
  'hero ticket list'
);

/* Actual highest ticket price is Platinum Rp 130.000. */
replaceAll(
  'Tiket masuk — Rp 25rb – 110rb / orang',
  'Tiket masuk — Rp 25rb – 130rb / orang',
  1,
  'ticket price range'
);

/* Native section is preferred over a div with role="region". */
replaceAll(
  '<div class="hero-slider" id="heroSlider" role="region" aria-roledescription="carousel" aria-label="Sorotan produk Bromo Hillside">',
  '<section class="hero-slider" id="heroSlider" aria-roledescription="carousel" aria-label="Sorotan produk Bromo Hillside">',
  1,
  'hero slider opening tag'
);
replaceAll(
  '      </div>\n\n      <!-- Selamat Datang -->',
  '      </section>\n\n      <!-- Selamat Datang -->',
  1,
  'hero slider closing tag'
);

/* Each SPA view needs its own h1 for screen readers; keep the visual h2. */
replaceAll(
  '        <h2 class="section-title">Harga Tiket Masuk Bromo Hillside</h2>',
  '        <h1 class="sr-only">Paket Tiket Bromo Hillside</h1>\n        <h2 class="section-title">Harga Tiket Masuk Bromo Hillside</h2>',
  1,
  'paket h1'
);
replaceAll(
  '        <h2 class="section-title">Katalog Produk Bromo Hillside</h2>',
  '        <h1 class="sr-only">Katalog Produk Bromo Hillside</h1>\n        <h2 class="section-title">Katalog Produk Bromo Hillside</h2>',
  1,
  'produk h1'
);
replaceAll(
  '        <h2 class="section-title">Galeri Bromo</h2>',
  '        <h1 class="sr-only">Galeri Bromo Hillside</h1>\n        <h2 class="section-title">Galeri Bromo</h2>',
  1,
  'galeri h1'
);
replaceAll(
  '        <h2 class="section-title">Hubungi Kami</h2>',
  '        <h1 class="sr-only">Hubungi Bromo Hillside</h1>\n        <h2 class="section-title">Hubungi Kami</h2>',
  1,
  'kontak h1'
);

/* aria-label is only valid on elements with a suitable role. */
replaceAll(
  '<span class="review-stars" data-review-stars aria-label="5 Bintang">',
  '<span class="review-stars" data-review-stars role="img" aria-label="5 Bintang">',
  1,
  'review stars role'
);
replaceAll(
  '<div class="review-dots" id="reviewDots" aria-label="Pilih ulasan"></div>',
  '<div class="review-dots" id="reviewDots" role="group" aria-label="Pilih ulasan"></div>',
  1,
  'review dots role'
);

/* An aside landmark cannot live inside main; this is supporting content, not a complementary landmark. */
replaceAll('<aside class="info-card">', '<div class="info-card">', 1, 'contact aside opening');
replaceAll('            </aside>', '            </div>', 1, 'contact aside closing');

/* Move iframe presentational attributes to CSS. */
replaceAll(
  '              width="100%" height="260" style="border:0" loading="lazy"',
  '              loading="lazy"',
  1,
  'iframe attributes'
);

/* Closed dialog: inert keeps its controls out of the tab order and a11y tree. */
replaceAll(
  '<div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-label="Pratinjau gambar">',
  '<div class="lightbox" id="lightbox" aria-hidden="true" aria-modal="true" inert role="dialog" aria-label="Pratinjau gambar">',
  1,
  'lightbox dialog state'
);
replaceAll(
  '<img class="lightbox-img" id="lightboxImg" src="" alt="">',
  '<img class="lightbox-img" id="lightboxImg" alt="">',
  1,
  'lightbox empty src'
);

fs.writeFileSync(file, html);
console.log('\nAll HTML fixes applied.');
