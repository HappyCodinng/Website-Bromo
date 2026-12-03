const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const root = path.resolve(__dirname, '..');
const axe = fs.readFileSync('C:\\Users\\USER\\AppData\\Local\\Temp\\opencode\\axe.min.js', 'utf8');
const probe = fs.readFileSync(path.join(__dirname, 'axe-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__axe-puppeteer.html');
fs.writeFileSync(testFile, html.replace('</body>',
  '<script>' + axe + '</script>\n<script>' + probe + '</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files'],
  });

  for (const width of [390, 1440]) {
    const page = await browser.newPage();
    await page.setViewport({
      width,
      height: width < 500 ? 844 : 900,
      isMobile: width <= 560,
      hasTouch: width <= 560,
      deviceScaleFactor: 1,
    });

    await page.goto('file:///' + testFile.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 60000 });
    try {
      await page.waitForSelector('#axeResults', { timeout: 90000 });
    } catch (err) {
      console.log('\n=== AXE ' + width + 'px ===');
      console.log('NO RESULT: ' + err.message);
      await page.close();
      continue;
    }

    const encoded = await page.$eval('#axeResults', (el) => el.textContent);
    const payload = JSON.parse(Buffer.from(encoded.trim(), 'base64').toString('utf8'));
    console.log('\n=== AXE ' + width + 'px (innerWidth ' + (payload.width || width) + ') ===');
    if (payload.fatal) { console.log('FATAL:', payload.fatal); await page.close(); continue; }

    let total = 0;
    for (const view of payload.results) {
      const serious = view.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      total += serious.length;
      console.log(view.view + ': ' + view.violations.length + ' violations (' + serious.length + ' serious/critical)');
      for (const v of view.violations) {
        console.log('  [' + (v.impact || 'n/a') + '] ' + v.id + ' — ' + v.help);
        for (const n of v.nodes) console.log('      ' + n.target + ' :: ' + n.summary);
      }
    }
    console.log('TOTAL serious/critical:', total);
    await page.close();
  }

  await browser.close();
  fs.unlinkSync(testFile);
})();
