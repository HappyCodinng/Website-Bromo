/* Generic puppeteer probe runner.
   Usage: node puppeteer-probe.js <probe.js> <resultId> [widths] */
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const probeFile = process.argv[2];
const resultId = process.argv[3];
const widths = (process.argv[4] || '320,390,560,768,1024,1440').split(',').map(Number);

const root = path.resolve(__dirname, '..');
const probe = fs.readFileSync(path.join(__dirname, probeFile), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__' + path.basename(probeFile, '.js') + '-puppeteer.html');
fs.writeFileSync(testFile, html.replace('</body>', '<script>\n' + probe + '\n</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files'],
  });

  let failed = 0;
  for (const width of widths) {
    const page = await browser.newPage();
    await page.setViewport({
      width,
      height: width <= 430 ? 844 : 900,
      isMobile: width <= 560,
      hasTouch: width <= 560,
      deviceScaleFactor: 1,
    });

    const consoleErrors = [];
    page.on('pageerror', (err) => consoleErrors.push('pageerror: ' + err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push('console: ' + msg.text());
    });
    page.on('requestfailed', (req) => {
      const url = req.url();
      if (!url.startsWith('https://')) consoleErrors.push('requestfailed: ' + url + ' ' + (req.failure() && req.failure().errorText));
    });

    await page.goto('file:///' + testFile.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 60000 });
    try {
      await page.waitForSelector('#' + resultId, { timeout: 30000 });
    } catch (err) {
      console.log('\n=== ' + width + 'px ===');
      console.log('NO RESULT: ' + err.message);
      if (consoleErrors.length) consoleErrors.forEach((e) => console.log('  ' + e));
      failed++;
      await page.close();
      continue;
    }

    const encoded = await page.$eval('#' + resultId, (el) => el.textContent);
    const payload = JSON.parse(Buffer.from(encoded.trim(), 'base64').toString('utf8'));
    const results = payload.results || [];
    const fails = results.filter((r) => !r.pass);
    failed += fails.length;

    console.log('\n=== ' + width + 'px (innerWidth ' + (payload.width || width) + ') ===');
    console.log('checks: ' + results.length + ' | pass: ' + (results.length - fails.length) + ' | fail: ' + fails.length);
    fails.forEach((f) => console.log('  FAIL  ' + f.name + (f.detail ? ' -> ' + f.detail : '')));
    if (payload.errors && payload.errors.length) {
      console.log('  runtime errors: ' + payload.errors.length);
      payload.errors.forEach((e) => console.log('    - ' + e));
    }
    if (consoleErrors.length) {
      console.log('  console/page errors: ' + consoleErrors.length);
      consoleErrors.forEach((e) => console.log('    - ' + e));
    }

    await page.close();
  }

  await browser.close();
  fs.unlinkSync(testFile);
  process.exitCode = failed ? 1 : 0;
})();
