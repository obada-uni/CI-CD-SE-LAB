// Build the static site into dist/ (used by the deploy workflow)
const fs = require('node:fs');

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });
fs.copyFileSync('src/grades.js', 'dist/grades.js');
console.log('Built site into dist/');
