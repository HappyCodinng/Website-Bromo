const sharp = require('sharp');
const folders = ['deck', 'skybridge', 'sunrise', 'steamboat_bbq', 'bbq', 'thumbnail1', 'trip', 'trip-update', 'village', 'suite', 'honeymoon', 'thumbnail'];
const chars = ' .:-=+*#%@';
(async () => {
  for (const folder of folders) {
    const file = '../assets/img/' + folder + '/800.jpg';
    const meta = await sharp(file).metadata();
    const { data, info } = await sharp(file).flatten({ background: '#ffffff' }).grayscale()
      .normalise().resize({ width: 96, height: 27, fit: 'cover' }).raw().toBuffer({ resolveWithObject: true });
    console.log('\n=== ' + folder + '  ' + meta.width + 'x' + meta.height + ' ===');
    for (let y = 0; y < info.height; y++) {
      let line = '';
      for (let x = 0; x < info.width; x++) line += chars[Math.min(9, Math.floor(data[y * info.width + x] / 256 * 10))];
      console.log(line);
    }
  }
})();
