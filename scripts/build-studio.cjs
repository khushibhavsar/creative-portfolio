const fs = require('node:fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('studio-v3', 'dist', { recursive: true });
console.log('Creative studio built successfully!');
