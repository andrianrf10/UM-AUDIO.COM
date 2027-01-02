import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
Object.assign(process.env, { PORT: '0', DB_PATH: ':memory:', ADMIN_TOKEN: 'test-token', TRUST_PROXY: '1' });
const { server } = await import('../server.mjs');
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
test('prices.json is served, /api routes from the old shop are gone', async () => {
  const base = `http://localhost:${server.address().port}`;
  const p = await (await fetch(base + '/prices.json')).json();
  assert.ok(p.products['UMIX Rack'] > 0);
  for (const gone of ['/api/checkout', '/api/midtrans', '/prices'])
    assert.equal((await fetch(base + gone, { method: 'POST' })).status, 404);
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
      // Buy section: pick UMIX Rack + MVOX and check that the WhatsApp button builds a correct wa.me link.
      await page.waitForFunction(() => document.querySelector('#item-0:not(:disabled)'));
      // Pick two products and check the total against the prices the server served.
      const priceList = await (await fetch(base + '/prices.json')).json();
      const want = priceList.products['UMIX Rack'] + priceList.products['MVOX'];
      await page.check('#item-0'); await page.check('#item-3');
      await page.fill('#buyer', `buyer${width}@example.com`);
      assert.match(await page.textContent('#total'), new RegExp('Rp\\s*' + want.toLocaleString('id-ID').replace('.', '\\.')));
      // Capture the WhatsApp link without actually navigating away (would destroy the page context).
      await page.evaluate(() => { window._waUrl = null; window.open = u => { window._waUrl = u; return {}; }; });
      await page.click('#pay');
      const waUrl = await page.evaluate(() => window._waUrl);
      assert.ok(waUrl?.startsWith('https://wa.me/6281977390781?'), 'Send proof should open wa.me');
      const text = decodeURIComponent(new URL(waUrl).searchParams.get('text'));
      assert.match(text, /UMIX Rack/); assert.match(text, /MVOX/);
      assert.ok(text.includes(want.toLocaleString('id-ID')), `message should include the total ${want}`);
      assert.ok(text.includes(`buyer${width}@example.com`));
      await page.uncheck('#item-0'); await page.uncheck('#item-3'); // reset for the rest of the test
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
