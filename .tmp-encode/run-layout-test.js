const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const probe = fs.readFileSync(path.join(__dirname, 'layout-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__layout-test.html');
fs.writeFileSync(testFile, html.replace('</body>', '<script>\n' + probe + '\n</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const widths = [320, 360, 390, 430, 560, 768, 860, 861, 1024, 1440];
let failed = 0;

for (const width of widths) {
  const height = width <= 430 ? 844 : 900;
  const run = spawnSync(chrome, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=' + width + ',' + height,
    '--dump-dom', '--virtual-time-budget=30000',
    'file:///' + testFile.replace(/\\/g, '/'),
  ], { encoding: 'utf8', maxBuffer: 80 * 1024 * 1024, timeout: 180000 });

  const dom = run.stdout || '';
  const m = dom.match(/<pre id="layoutResults">([\s\S]*?)<\/pre>/);
  console.log('\n=== ' + width + 'px ===');
  if (!m) { console.log('NO RESULT', (run.stderr || '').slice(0, 800)); failed++; continue; }

  const payload = JSON.parse(Buffer.from(m[1].trim(), 'base64').toString('utf8'));
  const fails = payload.results.filter((r) => !r.pass);
  failed += fails.length;
  console.log('checks: ' + payload.results.length + ' | pass: ' + (payload.results.length - fails.length) + ' | fail: ' + fails.length);
  fails.forEach((f) => console.log('  FAIL  ' + f.name + ' -> ' + f.detail));
}

fs.unlinkSync(testFile);
process.exitCode = failed ? 1 : 0;
