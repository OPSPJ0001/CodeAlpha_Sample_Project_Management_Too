const fs = require('fs');
const path = require('path');
const db = require('../src/db');

function run(file) {
  const p = path.join(__dirname, '..', file);
  const sql = fs.readFileSync(p, 'utf8');
  db.exec(sql);
  console.log('Executed', file);
}

try {
  run('src/schema.sql');
  run('src/seed.sql');
  console.log('DB initialized.');
} catch(e) {
  console.error('DB init failed', e);
  process.exit(1);
}
