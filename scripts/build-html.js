// Renders src/index.html.pug to build/index.html for static hosting.
const fs = require('fs');
const path = require('path');
const { renderFile } = require('pug');

const outDir = path.join(__dirname, '..', 'build');
fs.mkdirSync(outDir, { recursive: true });
const html = renderFile(path.join(__dirname, '..', 'src', 'index.html.pug'), { __BUILD_URL__: '/' });
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('wrote build/index.html');
