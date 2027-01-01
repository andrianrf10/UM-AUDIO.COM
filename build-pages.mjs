// Builds the pages-only version into dist/, for GitHub Pages or Cloudflare. Neither runs server.mjs, so the
// sign-up form is left out and the privacy page says what is true there.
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
  [/<p>One email at launch\.[^<]*<\/p>/, '<p>The launch list isn’t open yet, so we aren’t collecting email addresses. Please check back here.</p>'],
  [/<form id="form">[^]*?<\/form>/, '<p id="msg" role="status"></p>'],
  // Pages has no server, so the shop is hidden. The feature lists and the "Download" buttons stay.
  [/<p class="price" data-price="[^"]*"><\/p>\s*<p class="acts"><a class="btn go buy"[^>]*>[^<]*<\/a><a class="btn download"/g, '<p class="acts"><a class="btn download"', 4],
  [/<section class="band buy"[^]*?<\/section>/, ''],
  ['<a href="#buy">Buy</a>', ''],
]);
edit('privacy.html', [
  [/<p>If you join the launch list,[^<]*<\/p>/, '<p>The launch list isn’t open yet, so this site doesn’t collect or store your email address.</p>'],
  [/<p>This site has no advertising[^<]*<\/p>/, `<p>This site has no advertising or analytics trackers. ${host}</p>`],
  [/<p>To see or delete what we hold,.*?<\/p>/, ''],
]);
