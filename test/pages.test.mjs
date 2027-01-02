import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const build = host => execFileSync(process.execPath, [new URL('../build-pages.mjs', import.meta.url).pathname, host]);
const dist = name => readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8');
build('Cloudflare');
const cloudflare = dist('privacy.html');
build('GitHub');

test('Cloudflare version names Cloudflare as host, in both languages', () => {
  const [text] = cloudflare.match(/This site has no advertising[^<]*/);
  assert.match(text, /hosted on Cloudflare/);
  assert.doesNotMatch(cloudflare, /GitHub/);
  assert.ok(dist('lang.js').includes(`'${text}':`));
});

test('GitHub Pages version works in a subfolder and collects nothing', async () => {
  const root = '/UM-AUDIO.COM/', types = { html: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json', png: 'image/png', jpg: 'image/jpeg' };
  const missing = [], posts = [];
  const server = createServer((req, res) => {
    if (req.method !== 'GET') posts.push(req.url);
    try {
      if (!req.url.startsWith(root)) throw new Error('outside the subfolder');
      const name = req.url.slice(root.length) || 'index.html';
      const body = readFileSync(new URL('../dist/' + name, import.meta.url));
      res.writeHead(200, { 'content-type': types[name.split('.').pop()] }).end(body);
    } catch { missing.push(req.url); res.writeHead(404).end(); }
  });
  await new Promise(r => server.listen(0, r));
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  try {
    for (const [locale, width, closed, privacy] of [
      ['en-US', 1280, /Questions before you buy\?[^]*Chat on WhatsApp/, /doesn’t collect or store[^]*GitHub Pages/],
      ['id-ID', 360, /Ada pertanyaan sebelum membeli\?[^]*Chat di WhatsApp/, /tidak mengumpulkan[^]*GitHub Pages/],
    ]) {
      const page = await browser.newPage({ locale, viewport: { width, height: 860 } });
      const errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
      await page.goto(`http://localhost:${server.address().port}${root}`);
      await page.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      // No sign-up form (that one would POST). The buy form is client-side (opens WhatsApp), so it stays.
      assert.equal(await page.locator('#form').count(), 0);
      assert.match(await page.textContent('#join'), closed);
      assert.equal(await page.getAttribute('#join a', 'href'), 'https://wa.me/6281977390781');
      assert.equal(await page.getAttribute('header .pill', 'href'), '#buy');
      // Every Download button points at a real installer URL (no launch-list fallback once filled).
      const hrefs = await page.locator('.download').evaluateAll(as => as.map(a => a.getAttribute('href')));
      assert.equal(hrefs.length, 8); // four products x two OSes
      assert.ok(hrefs.every(h => /^https:\/\//.test(h)), 'every download has an absolute URL');
      if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${locale}.png` });
      await page.click('footer a');
      assert.match(await page.textContent('main'), privacy);
      assert.doesNotMatch(await page.textContent('main'), /CONTACT_EMAIL|address not set/);
      await page.click('footer a');
      assert.ok(page.url().includes(root));
      assert.deepEqual(errors, []);
      await page.close();
    }
    assert.deepEqual([missing.filter(u => u !== '/favicon.ico'), posts], [[], []]);
  } finally { await browser.close(); server.close(); server.closeAllConnections(); }
});
