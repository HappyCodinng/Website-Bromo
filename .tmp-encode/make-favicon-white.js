/* Buat favicon putih dari assets/img/logo.webp */
const sharp = require('sharp');
const path = require('path');

(async () => {
  const src = path.join('..', 'assets', 'img', 'logo.webp');
  const out = path.join('..', 'assets', 'img', 'favicon-white.webp');

  // Ubah semua piksel terlihat menjadi putih, pertahankan transparansi.
  const whiteLogo = await sharp(src)
    .ensureAlpha()
    .linear([0, 0, 0, 1], [255, 255, 255, 0])
    .png()
    .toBuffer();

  const inner = await sharp(whiteLogo)
    .resize({ width: 96, height: 96, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const tile = Buffer.from(
    '<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="128" height="128" rx="28" fill="#357a2e"/>' +
    '</svg>'
  );

  await sharp(tile)
    .composite([{ input: inner, gravity: 'center' }])
    .webp({ quality: 90 })
    .toFile(out);

  const meta = await sharp(out).metadata();
  console.log(`created ${out} — ${meta.width}x${meta.height}, ${meta.format}`);
})();
