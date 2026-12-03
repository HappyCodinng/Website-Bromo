const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const probe = fs.readFileSync(path.join(__dirname, 'header-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__header-test.html');
fs.writeFileSync(testFile, html.replace('</body>', '<script>\n' + probe + '\n</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
for (const width of [390, 1440]) {
  const run = spawnSync(chrome, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=' + width + ',' + (width < 500 ? 844 : 900),
    '--dump-dom', '--virtual-time-budget=20000',
    'file:///' + testFile.replace(/\\/g, '/'),
  ], { encoding: 'utf8', maxBuffer: 40 * 1024 * 1024, timeout: 120000 });
  const dom = run.stdout || '';
  const m = dom.match(/<pre id="headerResults">([\s\S]*?)<\/pre>/);
  console.log('\n=== ' + width + 'px ===');
  if (!m) { console.log('NO RESULT', (run.stderr || '').slice(0, 800)); continue; }
  const payload = JSON.parse(Buffer.from(m[1].trim(), 'base64').toString('utf8'));
  console.log(JSON.stringify(payload.out, null, 2));
}
fs.unlinkSync(testFile);
