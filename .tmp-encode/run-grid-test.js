const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const root = path.resolve(__dirname, '..');
const probe = fs.readFileSync(path.join(__dirname, 'grid-probe.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const testFile = path.join(root, '__grid-test.html');
fs.writeFileSync(testFile, html.replace('</body>', '<script>\n' + probe + '\n</script>\n</body>'));
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
for (const width of [320, 390, 560, 561, 767, 768]) {
  const run = spawnSync(chrome, ['--headless','--disable-gpu','--no-sandbox','--hide-scrollbars','--window-size='+width+',844','--dump-dom','--virtual-time-budget=15000','file:///'+testFile.replace(/\\/g,'/')], { encoding:'utf8', maxBuffer:40*1024*1024, timeout:120000 });
  const m = (run.stdout||'').match(/<pre id="gridResults">([\s\S]*?)<\/pre>/);
  console.log('=== ' + width + 'px ===');
  if (!m) { console.log('NO RESULT'); continue; }
  console.log(JSON.stringify(JSON.parse(Buffer.from(m[1].trim(),'base64').toString('utf8')), null, 2));
}
fs.unlinkSync(testFile);
