// Builds the pages-only version into dist/, for GitHub Pages or Cloudflare. Neither runs server.mjs, so the
// sign-up form is replaced by a WhatsApp contact and the privacy page says what is true there.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const hosts = {
  GitHub: 'It is hosted on GitHub Pages, so GitHub receives your IP address when a page opens.',
  Cloudflare: 'It is hosted on Cloudflare, so Cloudflare receives your IP address when a page opens.',
};
const host = hosts[process.argv[2] ?? 'GitHub'];
if (!host) throw new Error('Use one of: ' + Object.keys(hosts).join(', '));

const dir = new URL('dist/', import.meta.url);
rmSync(dir, { recursive: true, force: true });
cpSync(new URL('public/', import.meta.url), dir, { recursive: true });
// prices.json lives at the repo root (server.mjs reads it from there); copy it alongside the static files too.
cpSync(new URL('prices.json', import.meta.url), new URL('prices.json', dir));

function edit(name, changes) {
  const path = new URL(name, dir);
  let html = readFileSync(path, 'utf8');
  for (const [from, to, times = 1] of changes) {
    const matches = from instanceof RegExp && from.global ? (html.match(from) ?? []).length : html.split(from).length - 1;
    if (matches !== times) throw new Error(`${name}: expected ${times} match(es) for ${from}, found ${matches}`);
    html = from instanceof RegExp && from.global ? html.replace(from, () => to) : html.replace(from, () => to);
  }
  writeFileSync(path, html);
}

edit('index.html', [
  ['<h2>Hear when it’s ready</h2>', '<h2>Questions before you buy?</h2>'],
  [/<p>One email at launch\.[^<]*<\/p>/, '<p>Ask us on WhatsApp about the products, licences or installation.</p>'],
  [/<form id="form">[^]*?<\/form>/, '<p class="acts"><a class="btn go" href="https://wa.me/6281977390781" target="_blank" rel="noopener">Chat on WhatsApp</a></p>\n<p id="msg" role="status"></p>'],
  // The buy section is client-side only (QRIS image + WhatsApp link), so it works on Pages.
]);
edit('privacy.html', [
  [/<p>If you join the launch list,[^<]*<\/p>/, '<p>The launch list isn’t open yet, so this site doesn’t collect or store your email address.</p>'],
  [/<p>This site has no advertising[^<]*<\/p>/, `<p>This site has no advertising or analytics trackers. ${host}</p>`],
  [/<p>To see or delete what we hold,.*?<\/p>/, ''],
]);
