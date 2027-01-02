# UM Audio site

Run: `npm start` (Node 22.13+), then open http://localhost:3000
Test: `npm test` (the browser test needs Playwright available)

Text: the pages are in English, `public/lang.js` holds the Indonesian. Change both together; the test lists any text without a translation.

## GitHub Pages
Every push to `main` publishes the site through `.github/workflows/pages.yml` (Settings > Pages > Source must be "GitHub Actions"). `build-pages.mjs` makes that version in `dist/`: Pages can't store sign-ups, so it leaves out the sign-up section and adjusts the privacy page.

## Cloudflare
Workers Builds, connected to this repository, publishes every push to `main`. `wrangler.jsonc` holds the settings: it builds the same pages-only version and uploads `dist/`. Leave the build command in the dashboard empty and keep the deploy command `npx wrangler deploy`.

## Put it live with sign-ups
1. Choose a host that runs Docker and has a persistent disk. Mount the disk at `/data`.
2. Set `CONTACT_EMAIL` and `ADMIN_TOKEN` (24+ random characters). The server won't start in production without them.
3. Set `TRUST_PROXY=1` only if the host's proxy adds the visitor's address to `X-Forwarded-For`.
4. Point the domain at the host, turn on HTTPS, use `/health` for uptime checks and back up `/data`.
5. Have the privacy page checked for the countries you sell in.

## Payments (QRIS + WhatsApp)
Prices live in `prices.json`. The page fetches `prices.json` and builds a WhatsApp deep-link (`https://wa.me/6281977390781?text=...`) with the items, total and buyer email. The buyer scans the QRIS, pays, then taps the button to open WhatsApp and attaches the payment proof.

To operate the shop:
1. Replace `public/qris.png` with your real QRIS (keep the filename). A 400×400 placeholder is shipped so the layout works.
2. Edit prices in `prices.json` when needed.
3. To change the WhatsApp number, edit `WHATSAPP` at the top of `public/app.js` (use international format, no leading 0 — `62…` for Indonesia).
4. When a payment arrives on WhatsApp, reply with the licence by email — the order details are in the message the buyer sent.

No server keys, no webhooks. The buy section is fully client-side, so it works on GitHub Pages as well as on the Node server.

## Downloads
Put each product's download address in `downloads` at the top of `public/app.js`. While one is empty, its button leads to the email list (or to the buy section on the pages-only version).

## Sign-ups
Export: `curl -H "Authorization: Bearer $ADMIN_TOKEN" https://YOUR-DOMAIN/api/signups`
Delete one: add `-X DELETE` and `?email=name%40example.com`
