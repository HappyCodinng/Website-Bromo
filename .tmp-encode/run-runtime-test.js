const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const probe = fs.readFileSync(path.join(__dirname, 'runtime-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__runtime-test.html');
fs.writeFileSync(testFile, html.replace('</body>', '<script>\n' + probe + '\n</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const widths = [320, 390, 560, 768, 861, 1024, 1440];
let failed = 0;

for (const width of widths) {
  const height = width <= 430 ? 844 : 900;
  const run = spawnSync(chrome, [
    '--headless',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--window-size=' + width + ',' + height,
    '--dump-dom',
    '--virtual-time-budget=30000',
    'file:///' + testFile.replace(/\\/g, '/'),
  ], { encoding: 'utf8', maxBuffer: 80 * 1024 * 1024, timeout: 180000 });

  const dom = run.stdout || '';
  const match = dom.match(/<pre id="testResults">([\s\S]*?)<\/pre>/);
  if (!match) {
    console.log('\n=== ' + width + 'px ===');
    console.log('NO RESULT. stderr:', (run.stderr || '').slice(0, 1200));
    failed++;
    continue;
  }

  const payload = JSON.parse(Buffer.from(match[1].trim(), 'base64').toString('utf8'));
  const fails = payload.results.filter((r) => !r.pass);
  const localErrors = (payload.errors || []).filter((e) => !/https?:\/\//.test(e));
  failed += fails.length + localErrors.length;

  console.log('\n=== ' + width + 'px ===');
  console.log('checks: ' + payload.results.length + ' | pass: ' + (payload.results.length - fails.length) + ' | fail: ' + fails.length);
  for (const f of fails) console.log('  FAIL  ' + f.name + (f.detail ? ' -> ' + f.detail : ''));
  if (payload.errors.length) {
    console.log('  runtime errors (' + payload.errors.length + '):');
    payload.errors.forEach((e) => console.log('    - ' + e));
  }
  if (localErrors.length === 0) console.log('  local runtime errors: 0');
}

fs.unlinkSync(testFile);
process.exitCode = failed ? 1 : 0;
