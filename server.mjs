import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { createHash, timingSafeEqual } from 'node:crypto';

const { PORT = 3000, DB_PATH = 'signups.db', ADMIN_TOKEN = '', CONTACT_EMAIL, TRUST_PROXY, NODE_ENV } = process.env;
if (NODE_ENV === 'production' && (!CONTACT_EMAIL || ADMIN_TOKEN.length < 24)) throw new Error('Set CONTACT_EMAIL and an ADMIN_TOKEN of 24+ characters');

// The 'application/json; charset=utf-8' spelling below avoids the send() function's JSON-stringify branch,
// which matches the bare 'application/json' string. Static files ship as-is.
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json; charset=utf-8', png: 'image/png', jpg: 'image/jpeg' };
const files = Object.fromEntries(['index.html', 'privacy.html', 'style.css', 'app.js', 'lang.js', 'favicon.png', 'logo.png', 'umix-rack.png', 'umix-live.png', 'um-rta.png', 'mvox.png', 'hero.jpg', 'qris.png'].map(f =>
  ['/' + f, [types[f.split('.')[1]], readFileSync(new URL('public/' + f, import.meta.url))]]));
files['/prices.json'] = [types.json, readFileSync(new URL('prices.json', import.meta.url))];
files['/privacy.html'][1] = files['/privacy.html'][1].toString().replace('{{CONTACT_EMAIL}}', CONTACT_EMAIL ?? 'address not set');
files['/'] = files['/index.html'];

const db = new DatabaseSync(DB_PATH);
db.exec('CREATE TABLE IF NOT EXISTS signups (email TEXT PRIMARY KEY, interest TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) STRICT');
const add = db.prepare('INSERT INTO signups (email, interest) VALUES (?, ?) ON CONFLICT DO NOTHING');
const interests = ['UMIX Rack', 'UMIX LIVE', 'UM RTA', 'MVOX'];

// shortcut: limits live in memory, move them to a shared store when running more than one instance
const hits = new Map();
setInterval(() => hits.clear(), 60_000).unref();
const clientIp = req => (TRUST_PROXY && req.headers['x-forwarded-for']?.split(',').at(-1).trim()) || req.socket.remoteAddress;
const limited = req => { const ip = clientIp(req), n = (hits.get(ip) ?? 0) + 1; hits.set(ip, n); return n > 10; };

const hash = s => createHash('sha256').update(s).digest();
const isAdmin = req => ADMIN_TOKEN && timingSafeEqual(hash(req.headers.authorization ?? ''), hash('Bearer ' + ADMIN_TOKEN));
// A leading quote stops spreadsheets from running a cell as a formula
const cell = v => `"${(/^[=+\-@]/.test(v) ? "'" : '') + v.replaceAll('"', '""')}"`;

const headers = {
  'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin',
  'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
};

async function signup(req, send) {
  if (limited(req)) return send(429, { error: 'Too many tries. Please wait a minute.' });
  let body = '';
  req.setEncoding('utf8');
  for await (const chunk of req) { body += chunk; if (body.length > 2000) return send(413, { error: 'That request is too large.' }); }
  let data;
  try { data = JSON.parse(body); } catch { data = null; }
  if (data?.website) return send(200, { ok: true });
  const email = typeof data?.email === 'string' ? data.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { error: 'Please check the email address.' });
  if (!interests.includes(data.interest)) return send(400, { error: 'Please pick a product.' });
  add.run(email, data.interest);
  send(200, { ok: true });
}

export const server = createServer(async (req, res) => {
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, { ...headers, 'content-type': type, ...(type === 'application/json' && { 'cache-control': 'no-store' }) });
    res.end(type === 'application/json' ? JSON.stringify(body) : body);
  };
  try {
    const url = new URL(req.url, 'http://x');
    const route = req.method + ' ' + url.pathname;
    if (route === 'POST /api/signup') return await signup(req, send);
    if (route === 'GET /health') return send(200, { ok: true });
    if (url.pathname === '/api/signups') {
      if (limited(req)) return send(429, { error: 'Too many tries.' });
      if (!isAdmin(req)) return send(401, { error: 'Not allowed.' });
      if (req.method === 'GET') return send(200, ['email,interest,created_at', ...db.prepare('SELECT * FROM signups ORDER BY created_at').all().map(r => Object.values(r).map(cell).join(','))].join('\n'), 'text/csv');
      if (req.method === 'DELETE') return send(200, { deleted: db.prepare('DELETE FROM signups WHERE email = ?').run((url.searchParams.get('email') ?? '').toLowerCase()).changes });
    }
    const file = (req.method === 'GET' || req.method === 'HEAD') && files[url.pathname];
    if (file) return send(200, file[1], file[0]);
    send(404, 'Page not found', 'text/plain');
  } catch (err) {
    console.error(err);
    if (!res.headersSent) send(500, { error: 'Something went wrong. Your email was not saved.' });
  }
}).listen(PORT);
