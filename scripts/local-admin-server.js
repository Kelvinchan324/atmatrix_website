const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');
const contentFile = path.join(root, 'src', 'content', 'content.json');
const uploads = path.join(root, 'public', 'assets', 'uploads');
fs.mkdirSync(uploads, { recursive: true });
const password = process.env.LOCAL_ADMIN_PASSWORD || 'admin123';
const sessions = new Set();

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.end();
  const authorized = sessions.has((req.headers.authorization || '').replace('Bearer ', ''));
  if (req.url === '/content' && req.method === 'GET' && authorized) return res.end(fs.readFileSync(contentFile));
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    try {
      if (req.url === '/login' && req.method === 'POST') {
        if (JSON.parse(body).password !== password) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'Incorrect password.' })); }
        const token = crypto.randomBytes(24).toString('hex'); sessions.add(token); return res.end(JSON.stringify({ token }));
      }
      if (!authorized) { res.statusCode = 401; return res.end(JSON.stringify({ error: 'Please log in.' })); }
      if (req.url === '/content' && req.method === 'PUT') {
        const data = JSON.parse(body);
        fs.writeFileSync(contentFile, JSON.stringify(data, null, 2) + '\n');
        return res.end(JSON.stringify({ ok: true }));
      }
      if (req.url === '/upload' && req.method === 'POST') {
        const { name, data } = JSON.parse(body);
        const safe = `${Date.now()}-${path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '-')}`;
        fs.writeFileSync(path.join(uploads, safe), Buffer.from(data.split(',').pop(), 'base64'));
        return res.end(JSON.stringify({ path: `/assets/uploads/${safe}` }));
      }
      res.statusCode = 404; res.end();
    } catch (error) { res.statusCode = 400; res.end(JSON.stringify({ error: error.message })); }
  });
});

server.listen(4174, '127.0.0.1', () => {
  console.log('Local content editor API: http://127.0.0.1:4174');
  const child = spawn('npm.cmd', ['start'], { cwd: root, stdio: 'inherit', shell: true, env: { ...process.env, REACT_APP_LOCAL_ADMIN: 'true', BROWSER: 'none' } });
  child.on('exit', code => { server.close(); process.exit(code || 0); });
  setTimeout(() => console.log('Open http://localhost:3000/#/admin'), 2500);
});
