const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src', 'content', 'content.json');
const backupDir = path.join(root, 'backups', 'content');

if (!fs.existsSync(source)) {
  console.error(`Content database not found: ${source}`);
  process.exit(1);
}

fs.mkdirSync(backupDir, { recursive: true });
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const destination = path.join(backupDir, `content-${timestamp}.json`);
fs.copyFileSync(source, destination);
console.log(`Content backup created: ${destination}`);
