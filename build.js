const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const skip = new Set(['dist', 'build.js', 'package.json', 'node_modules']);
for (const entry of fs.readdirSync(__dirname)) {
  if (skip.has(entry)) continue;
  fs.cpSync(path.join(__dirname, entry), path.join(out, entry), { recursive: true });
}
console.log('Build concluído em dist/');
