const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const crypto = require('crypto');
const { assertValidContent } = require('./content-validation');

const root = path.resolve(__dirname, '..');
const contentFile = path.join(root, 'src', 'content', 'content.json');
const backupFile = path.join(root, 'src', 'content', 'content.backup.json');
const backupDir = path.join(root, 'backups', 'content');
const uploads = path.join(root, 'public', 'assets', 'uploads');
fs.mkdirSync(uploads, { recursive: true });
fs.mkdirSync(backupDir, { recursive: true });
const password = process.env.LOCAL_ADMIN_PASSWORD;
const sessions = new Set();
const maxRequestBytes = 25 * 1024 * 1024;
const maxUploadBytes = 10 * 1024 * 1024;
const allowedOrigins = new Set(['http://localhost:3000', 'http://127.0.0.1:3000']);

if (!password || password.length < 12) {
  console.error('LOCAL_ADMIN_PASSWORD is required and must contain at least 12 characters.');
  console.error("PowerShell example: $env:LOCAL_ADMIN_PASSWORD='use-a-private-password'; npm run admin");
  process.exit(1);
}

function backupContent() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.copyFileSync(contentFile, backupFile);
  fs.copyFileSync(contentFile, path.join(backupDir, `content-${timestamp}.json`));

  const archives = fs.readdirSync(backupDir)
    .filter(name => /^content-.*\.json$/.test(name))
    .sort()
    .reverse();
  archives.slice(30).forEach(name => fs.unlinkSync(path.join(backupDir, name)));
}

const server = http.createServer((req, res) => {
  const origin = req.headers.origin;
  if (allowedOrigins.has(origin)) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method === 'OPTIONS') return res.end();
  const authorized = sessions.has((req.headers.authorization || '').replace('Bearer ', ''));
  if (req.url === '/content' && req.method === 'GET' && authorized) return res.end(fs.readFileSync(contentFile));
  let body = '';
  let bodyTooLarge = false;
  req.on('data', chunk => {
    if (bodyTooLarge) return;
    body += chunk;
    if (Buffer.byteLength(body, 'utf8') > maxRequestBytes) {
      bodyTooLarge = true;
      body = '';
    }
  });
  req.on('end', () => {
    try {
      if (bodyTooLarge) {
        res.statusCode = 413;
        return res.end(JSON.stringify({ error: 'Request is too large. Images must be 10 MB or smaller.' }));
      }
      if (req.url === '/login' && req.method === 'POST') {
        if (JSON.parse(body).password !== password) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'Incorrect password.' })); }
        const token = crypto.randomBytes(24).toString('hex'); sessions.add(token); return res.end(JSON.stringify({ token }));
      }
      if (!authorized) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'Please log in.' })); }
      if (req.url === '/content' && req.method === 'PUT') {
        const data = JSON.parse(body);
        assertValidContent(data, { checkFiles: true, publicDir: path.join(root, 'public') });
        backupContent();
        fs.writeFileSync(contentFile, JSON.stringify(data, null, 2) + '\n');
        return res.end(JSON.stringify({ ok: true }));
      }
      if (req.url === '/upload' && req.method === 'POST') {
        const { name, data } = JSON.parse(body);
        if (!/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(data || '')) throw new Error('Please upload a PNG, JPG, WEBP or GIF image.');
        const imageBuffer = Buffer.from(data.split(',').pop(), 'base64');
        if (!imageBuffer.length || imageBuffer.length > maxUploadBytes) throw new Error('Image must be 10 MB or smaller.');
        const safe = `${Date.now()}-${path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '-')}`;
        fs.writeFileSync(path.join(uploads, safe), imageBuffer);
        return res.end(JSON.stringify({ path: `/assets/uploads/${safe}` }));
      }
      res.statusCode = 404; res.end();
    } catch (error) { res.statusCode = 400; res.end(JSON.stringify({ error: error.message })); }
  });
});

server.listen(4174, '127.0.0.1', () => {
  console.log('Local content editor API: http://127.0.0.1:4174');
  const reactScripts = path.join(root, 'node_modules', 'react-scripts', 'bin', 'react-scripts.js');
  const child = spawn(process.execPath, [reactScripts, 'start'], { cwd: root, stdio: 'inherit', env: { ...process.env, REACT_APP_LOCAL_ADMIN: 'true', BROWSER: 'none' } });
  child.on('exit', code => { server.close(); process.exit(code || 0); });
  setTimeout(() => console.log('Open http://localhost:3000/admin'), 2500);
});
