import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
Object.assign(process.env, { PORT: '0', DB_PATH: ':memory:', ADMIN_TOKEN: 'test-token', TRUST_PROXY: '1',
  MIDTRANS_SERVER_KEY: 'test-key', SITE_URL: 'https://um-audio.test' });
const { server, onPaid } = await import('../server.mjs');
if (!server.listening) await new Promise(r => server.once('listening', r));
const base = `http://localhost:${server.address().port}`;
after(() => { server.close(); server.closeAllConnections(); });
const post = (body, ip) => fetch(base + '/api/signup', { method: 'POST', headers: { 'x-forwarded-for': ip }, body: typeof body === 'string' ? body : JSON.stringify(body) });
const admin = (method = 'GET', q = '', token = 'test-token') => fetch(base + '/api/signups' + q, { method, headers: { authorization: 'Bearer ' + token, 'x-forwarded-for': 'admin' } });

test('signup validates, dedupes, exports and deletes', async () => {
  for (const bad of ['nope', 'null', { email: 'x', interest: 'UM RTA' }, { email: 'a@example.com', interest: 'other' }]) assert.equal((await post(bad, 'a')).status, 400);
  assert.equal((await post('x'.repeat(3000), 'a')).status, 413);
  assert.equal((await post({ email: 'bot@example.com', interest: 'UM RTA', website: 'spam' }, 'a')).status, 200);
  for (const email of ['=A@Example.com', '=a@example.com']) assert.equal((await post({ email, interest: 'UM RTA' }, 'a')).status, 200);
  assert.equal((await admin('GET', '', 'wrong')).status, 401);
  const rows = (await (await admin()).text()).split('\n');
  assert.equal(rows.length, 2);
  assert.match(rows[1], /^"'=a@example.com","UM RTA"/);
  assert.equal((await (await admin('DELETE', '?email=%3Da@example.com')).json()).deleted, 1);
});
test('checkout validates, hits Midtrans with the server-side total, and returns the URL', async () => {
  const { createHash } = createRequire(import.meta.url)('node:crypto');
  let sent; const realFetch = globalThis.fetch;
  globalThis.fetch = async (u, o) => u.startsWith('https://app.sandbox.midtrans.com') ? (sent = { url: u, ...JSON.parse(o.body) }, { ok: true, json: async () => ({ redirect_url: 'https://pay/x' }) }) : realFetch(u, o);
  try {
    const post = (body, ip = 'p') => fetch(`http://localhost:${server.address().port}/api/checkout`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': ip }, body: JSON.stringify(body) });
    const ok = { items: ['MVOX', 'UM RTA', 'MVOX'], email: 'buyer@example.com', method: 'qris' };
    const r = await (await post(ok)).json();
    assert.equal(r.url, 'https://pay/x');
    assert.equal(sent.transaction_details.gross_amount, 300000); // 150000 x 2 (MVOX de-duped)
    assert.deepEqual(sent.enabled_payments, ['other_qris']);
    assert.match(sent.callbacks.finish, /^https:\/\/um-audio\.test\/\?order_id=UM-\d+-[0-9a-f]{8}#buy$/);
    for (const [bad, code] of [[{ ...ok, items: ['toString'] }, 400], [{ ...ok, items: [] }, 400], [{ ...ok, email: 'x' }, 400], [{ ...ok, method: 'constructor' }, 400]])
      assert.equal((await post(bad, 'p' + code)).status, code);
    // Webhook: wrong signature is refused. Correct one delivers the licence, and a replay does nothing.
    const id = sent.transaction_details.order_id, delivered = [];
    onPaid.run = async o => { delivered.push(o.id); };
    const notify = (body, sign) => fetch(`http://localhost:${server.address().port}/api/midtrans`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...body, signature_key: sign ?? createHash('sha512').update(body.order_id + body.status_code + body.gross_amount + 'test-key').digest('hex') }) });
    const n = { order_id: id, status_code: '200', gross_amount: '300000.00', transaction_status: 'settlement' };
    assert.equal((await notify(n, '00')).status, 403);
    assert.equal((await notify({ ...n, gross_amount: '1.00' })).status, 200); // amount mismatch, silent drop
    assert.equal(delivered.length, 0);
    assert.equal((await notify(n)).status, 200);
    assert.equal((await notify(n)).status, 200); // replay
    assert.deepEqual(delivered, [id]);
  } finally { globalThis.fetch = realFetch; }
});
test('rate limit and unknown paths', async () => {
  let last; for (let i = 0; i < 11; i++) last = await post('{}', 'b');
  assert.equal(last.status, 429);
  assert.equal((await fetch(base + '/../server.mjs')).status, 404);
});
test('site works in a browser, desktop and phone', async () => {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  try {
    for (const width of [1280, 720, 360]) {
      const page = await browser.newPage({ viewport: { width, height: 860 } });
      const errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
      await page.goto(base);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await page.evaluate(() => document.querySelectorAll('.product img').forEach(i => { i.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.querySelectorAll('.product img')].every(i => i.complete && i.naturalWidth > 1000));
      await page.getByText('Tuning a sound system', { exact: true }).click();
      assert.match(await page.textContent('#chain'), /UM RTA/);
      // Downloads point at the installers. No onclick fallback fires once the href is set.
      for (const os of ['mac', 'windows']) {
        const href = await page.locator(`[data-product="UMIX LIVE"][data-os="${os}"]`).getAttribute('href');
        assert.match(href, /^https:\/\//, `${os} button should have an absolute URL`);
      }
      const names = await page.locator('#interest option').allTextContents();
      assert.deepEqual(names, ['UMIX Rack', 'UMIX LIVE', 'UM RTA', 'MVOX']);
      for (const [i, interest] of names.entries()) if (width === 1280) assert.equal((await post({ email: 'p@example.com', interest }, 'opt' + i)).status, 200);
      await page.fill('#email', `v${width}@example.com`); await page.click('#form button');
      await page.waitForFunction(() => document.getElementById('msg').textContent.includes('on the list'));
      await page.click('footer a'); assert.equal(await page.textContent('h1'), 'Privacy');
      assert.deepEqual(errors, []);
      await page.close();
    }
    // Texts that rightly read the same in both languages
    const same = ['Download now', 'Mac', 'Windows', 'um audio', 'UM Audio', 'UMIX Rack', 'UMIX LIVE', 'UM RTA', 'MVOX', 'Email', '© 2026 UM Audio', 'address not set',
      // Audio terms commonly kept in English in Indonesian recording circles
      'Preamp', 'Tone', 'De-esser', 'Transfer function',
      // Words that land on the same spelling in both languages
      'Software', 'QRIS', 'E-wallet', 'Total'];
    const texts = page => page.evaluate(() => {
      const out = [document.title], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) out.push(walk.currentNode.nodeValue.trim());
      document.querySelectorAll('[alt],[aria-label]').forEach(e => out.push(e.getAttribute('alt') ?? e.getAttribute('aria-label')));
      return out;
    });
    const context = await browser.newContext({ locale: 'id-ID', viewport: { width: 360, height: 860 } });
    const page = await context.newPage();
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    for (const path of ['/', '/privacy.html']) {
      await page.goto(base + path);
      for (const i of path === '/' ? [0, 1, 2] : [0]) {
        if (path === '/') await page.locator('#pick label').nth(i).click();
        assert.equal(await page.getAttribute('html', 'lang'), 'id');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360);
        const indonesian = await texts(page);
        await page.click('#lang'); const english = await texts(page); await page.click('#lang');
        assert.deepEqual(await texts(page), indonesian);
        // Rupiah amounts are numbers with a currency prefix; they read the same in both languages.
        assert.deepEqual(english.filter((t, n) => /[a-z]/i.test(t) && t === indonesian[n] && !same.includes(t) && !/^Rp /.test(t)), []);
      }
    }
    await page.goto(base);
    await page.route('**/api/signup', r => r.fulfill({ status: 429, json: { error: 'Too many tries. Please wait a minute.' } }));
    await page.fill('#email', 'x@example.com'); await page.click('#form button');
    await page.waitForFunction(() => document.getElementById('msg').textContent.startsWith('Terlalu banyak'));
    await page.click('#lang'); await page.reload(); assert.match(await page.textContent('h1'), /^We make software/);
  } finally { await browser.close(); }
  assert.equal((await (await admin()).text()).split('\n').length, 5);
});
