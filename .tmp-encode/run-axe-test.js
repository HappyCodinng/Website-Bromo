const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const axe = fs.readFileSync('C:\\Users\\USER\\AppData\\Local\\Temp\\opencode\\axe.min.js', 'utf8');
const probe = fs.readFileSync(path.join(__dirname, 'axe-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__axe-test.html');
fs.writeFileSync(testFile, html.replace('</body>',
  '<script>' + axe + '</script>\n<script>' + probe + '</script>\n</body>'));

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

for (const width of [390, 1440]) {
  const height = width < 500 ? 844 : 900;
  const run = spawnSync(chrome, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=' + width + ',' + height,
    '--dump-dom', '--virtual-time-budget=30000',
    'file:///' + testFile.replace(/\\/g, '/'),
  ], { encoding: 'utf8', maxBuffer: 80 * 1024 * 1024, timeout: 180000 });

  const dom = run.stdout || '';
  const match = dom.match(/<pre id="axeResults">([\s\S]*?)<\/pre>/);
  console.log('\n=== AXE ' + width + 'px ===');
  if (!match) {
    console.log('NO RESULT. stderr:', (run.stderr || '').slice(0, 1200));
    continue;
  }
  const payload = JSON.parse(Buffer.from(match[1].trim(), 'base64').toString('utf8'));
  if (payload.fatal) { console.log('FATAL:', payload.fatal); continue; }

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
}

fs.unlinkSync(testFile);
