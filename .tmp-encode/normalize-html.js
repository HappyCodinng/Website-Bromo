const fs = require('fs');
const path = require('path');

const file = path.resolve(__dirname, '..', 'index.html');
let html = fs.readFileSync(file, 'utf8');

/* HTML5 void elements: slash is optional but html-validate's default style omits it. */
html = html.replace(
  /<(meta|link|img|source|br|hr|input|area|base|col|embed|param|track|wbr)\b([^>]*?)\s*\/>/gi,
  '<$1$2>'
);

/* Buttons outside a form should not default to submit. */
html = html.replace(/<button(?![^>]*\btype\s*=)/gi, '<button type="button"');

/* Cache-buster for this verification pass. */
html = html.replace(/\?v=20261130u/g, '?v=20261203a');

fs.writeFileSync(file, html);
console.log('normalized index.html');
