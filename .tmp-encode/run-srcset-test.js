const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const root = path.resolve(__dirname, '..');
const probe = fs.readFileSync(path.join(__dirname, 'srcset-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__srcset-test.html');
fs.writeFileSync(testFile, html.replace('</body>', '<script>\n' + probe + '\n</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files'],
  });

  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage();
    await page.setViewport({
      width,
      height: width <= 430 ? 844 : 900,
      isMobile: width <= 560,
      hasTouch: width <= 560,
      deviceScaleFactor: 1,
    });
    await page.goto('file:///' + testFile.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 60000 });
    await page.waitForSelector('#srcsetResults', { timeout: 30000 });
    const encoded = await page.$eval('#srcsetResults', (el) => el.textContent);
    const payload = JSON.parse(Buffer.from(encoded.trim(), 'base64').toString('utf8'));
    console.log('\n=== ' + width + 'px (innerWidth ' + payload.width + ') ===');
    for (const key of ['hero', 'brandMark', 'about', 'ticketCover', 'galleryWide', 'galleryNormal', 'tinyPlanet']) {
      const v = payload[key];
      if (!v) { console.log('  ' + key + ': none'); continue; }
      console.log('  ' + key + ': ' + v.src.split('/').pop() + ' | natural ' + v.natural + ' | rendered ' + v.rendered);
    }
    await page.close();
  }

  await browser.close();
  fs.unlinkSync(testFile);
})();
