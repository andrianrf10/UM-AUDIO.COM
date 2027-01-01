import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const { PORT = 3000, DB_PATH = 'signups.db', ADMIN_TOKEN = '', CONTACT_EMAIL, TRUST_PROXY, NODE_ENV,
  MIDTRANS_SERVER_KEY = '', MIDTRANS_LIVE, SITE_URL = '', PRICES_PATH = 'prices.json' } = process.env;
if (NODE_ENV === 'production' && (!CONTACT_EMAIL || ADMIN_TOKEN.length < 24)) throw new Error('Set CONTACT_EMAIL and an ADMIN_TOKEN of 24+ characters');
if (NODE_ENV === 'production' && MIDTRANS_SERVER_KEY && !SITE_URL) throw new Error('Set SITE_URL when MIDTRANS_SERVER_KEY is set');

const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', png: 'image/png', jpg: 'image/jpeg' };
const files = Object.fromEntries(['index.html', 'privacy.html', 'style.css', 'app.js', 'lang.js', 'favicon.png', 'logo.png', 'umix-rack.png', 'umix-live.png', 'um-rta.png', 'mvox.png', 'hero.jpg'].map(f =>
  ['/' + f, [types[f.split('.')[1]], readFileSync(new URL('public/' + f, import.meta.url))]]));
files['/privacy.html'][1] = files['/privacy.html'][1].toString().replace('{{CONTACT_EMAIL}}', CONTACT_EMAIL ?? 'address not set');
files['/'] = files['/index.html'];

const db = new DatabaseSync(DB_PATH);
db.exec(`CREATE TABLE IF NOT EXISTS signups (email TEXT PRIMARY KEY, interest TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) STRICT;
CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, email TEXT NOT NULL, items TEXT NOT NULL, total INTEGER NOT NULL, method TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', delivered_at TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) STRICT;`);
const add = db.prepare('INSERT INTO signups (email, interest) VALUES (?, ?) ON CONFLICT DO NOTHING');
const interests = ['UMIX Rack', 'UMIX LIVE', 'UM RTA', 'MVOX'];
const methods = {
  qris: ['other_qris'], bank: ['bca_va', 'bni_va', 'bri_va', 'permata_va', 'echannel'],
  ewallet: ['gopay', 'shopeepay'], card: ['credit_card'],
};
const prices = () => JSON.parse(readFileSync(new URL(PRICES_PATH, import.meta.url), 'utf8'));
const insertOrder = db.prepare('INSERT INTO orders (id, email, items, total, method) VALUES (?, ?, ?, ?, ?)');
const getOrder = db.prepare('SELECT * FROM orders WHERE id = ?');
const setPaid = db.prepare(`UPDATE orders SET status = 'paid', delivered_at = ? WHERE id = ? AND status != 'paid'`);
const setStatus = db.prepare(`UPDATE orders SET status = ? WHERE id = ? AND (status != 'paid' OR ? LIKE 'refund%' OR ? LIKE 'chargeback%' OR ? = 'cancel')`);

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

async function readBody(req, limit, send) {
  let body = '';
  req.setEncoding('utf8');
  for await (const chunk of req) { body += chunk; if (body.length > limit) { send(413, { error: 'That request is too large.' }); return null; } }
  try { return JSON.parse(body); } catch { send(400, { error: 'Something went wrong.' }); return null; }
}

async function checkout(req, send) {
  if (limited(req)) return send(429, { error: 'Too many tries. Please wait a minute.' });
  if (!MIDTRANS_SERVER_KEY || !SITE_URL) return send(503, { error: 'Payments aren’t open yet.' });
  const body = await readBody(req, 4000, send);
  if (!body) return;
  const list = prices().products;
  const items = [...new Set(Array.isArray(body.items) ? body.items : [])];
  if (!items.length || !items.every(n => typeof n === 'string' && Object.hasOwn(list, n) && list[n] > 0)) return send(400, { error: 'Choose at least one product.' });
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { error: 'Please check the email address.' });
  if (!Object.hasOwn(methods, body.method)) return send(400, { error: 'Please pick a payment method.' });
  // Amount always comes from prices.json on the server, never from the browser.
  const id = 'UM-' + Date.now() + '-' + randomBytes(4).toString('hex');
  const total = items.reduce((sum, n) => sum + list[n], 0);
  insertOrder.run(id, email, items.join(','), total, body.method);
  const live = MIDTRANS_LIVE === '1';
  try {
    const r = await fetch(`https://app.${live ? '' : 'sandbox.'}midtrans.com/snap/v1/transactions`, {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json', authorization: 'Basic ' + Buffer.from(MIDTRANS_SERVER_KEY + ':').toString('base64') },
      body: JSON.stringify({
        transaction_details: { order_id: id, gross_amount: total },
        item_details: items.map(n => ({ id: n, name: n + ' licence', price: list[n], quantity: 1 })),
        customer_details: { email },
        enabled_payments: methods[body.method],
        credit_card: { secure: true },
        callbacks: { finish: SITE_URL.replace(/\/$/, '') + '/?order_id=' + id + '#buy' },
      }),
    });
    const d = await r.json();
    if (!r.ok || !d.redirect_url) throw new Error(JSON.stringify(d.error_messages ?? r.status));
    send(200, { url: d.redirect_url });
  } catch (err) {
    console.error('Midtrans checkout failed:', err.message);
    send(502, { error: 'We couldn’t open the payment page. Nothing was charged, so please try again.' });
  }
}

const hex = s => { try { return Buffer.from(s, 'hex'); } catch { return Buffer.alloc(0); } };
async function midtransNotify(req, send, onPaid) {
  const n = await readBody(req, 8000, send);
  if (!n) return;
  const want = createHash('sha512').update(`${n.order_id}${n.status_code}${n.gross_amount}${MIDTRANS_SERVER_KEY}`).digest();
  const got = hex(String(n.signature_key ?? ''));
  if (got.length !== want.length || !timingSafeEqual(got, want)) return send(403, {});
  if (!/^UM-\d+-[0-9a-f]{8}$/.test(n.order_id)) return send(200, {});
  const order = getOrder.get(n.order_id);
  if (!order) return send(200, {});
  const paid = n.status_code === '200' && (n.transaction_status === 'settlement' || (n.transaction_status === 'capture' && n.fraud_status === 'accept'));
  if (paid && Number(n.gross_amount) !== order.total) { console.error('Amount mismatch on', order.id); return send(200, {}); }
  if (!paid) { setStatus.run(n.transaction_status, order.id, n.transaction_status, n.transaction_status, n.transaction_status); return send(200, {}); }
  if (order.status === 'paid' && order.delivered_at) return send(200, {});
  try {
    await onPaid({ ...order, items: order.items.split(',') });
    setPaid.run(new Date().toISOString(), order.id);
    send(200, {});
  } catch (err) {
    // An error answer makes Midtrans send the notification again, so the licence is retried.
    console.error('Delivery failed for', order.id, err.message); send(500, {});
  }
}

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

export const onPaid = { run: async order => { console.log('Paid:', order.id, order.email, order.items); } };
export const server = createServer(async (req, res) => {
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, { ...headers, 'content-type': type, ...(type === 'application/json' && { 'cache-control': 'no-store' }) });
    res.end(type === 'application/json' ? JSON.stringify(body) : body);
  };
  try {
    const url = new URL(req.url, 'http://x');
    const route = req.method + ' ' + url.pathname;
    if (route === 'POST /api/signup') return await signup(req, send);
    if (route === 'POST /api/checkout') return await checkout(req, send);
    if (route === 'POST /api/midtrans') return await midtransNotify(req, send, onPaid.run);
    if (route === 'GET /prices') return send(200, prices());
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
