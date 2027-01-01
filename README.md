# UM Audio site

Run: `npm start` (Node 22.13+), then open http://localhost:3000
Test: `npm test` (the browser test needs Playwright available)

Text: the pages are in English, `public/lang.js` holds the Indonesian. Change both together; the test lists any text without a translation.

## GitHub Pages
Every push to `main` publishes the site through `.github/workflows/pages.yml` (Settings > Pages > Source must be "GitHub Actions"). `build-pages.mjs` makes that version in `dist/`: Pages can't store sign-ups, so it leaves out the form and adjusts the privacy page.

## Cloudflare
Workers Builds, connected to this repository, publishes every push to `main`. `wrangler.jsonc` holds the settings: it builds the same pages-only version and uploads `dist/`. Leave the build command in the dashboard empty and keep the deploy command `npx wrangler deploy`.

## Put it live with sign-ups
1. Choose a host that runs Docker and has a persistent disk. Mount the disk at `/data`.
2. Set `CONTACT_EMAIL` and `ADMIN_TOKEN` (24+ random characters). The server won't start in production without them.
3. Set `TRUST_PROXY=1` only if the host's proxy adds the visitor's address to `X-Forwarded-For`.
4. Point the domain at the host, turn on HTTPS, use `/health` for uptime checks and back up `/data`.
5. Have the privacy page checked for the countries you sell in.

## Payments (Midtrans)
Prices live in `prices.json`. The server reads this file, so the amount charged always matches what the page showed.

To take payments:
1. Create a Midtrans account and get the Server Key.
2. Set `MIDTRANS_SERVER_KEY` and `SITE_URL` (e.g. `https://um-audio.com`). Add `MIDTRANS_LIVE=1` only for real charges; otherwise the sandbox is used.
3. In the Midtrans dashboard, set the Payment Notification URL to `<SITE_URL>/api/midtrans`.
4. Fill in `onPaid.run` in `server.mjs` to deliver the licence. It is called once per order, retried by Midtrans if it throws.
5. Test end-to-end in the sandbox before switching to live.

Without these env vars the buy page shows prices but the checkout is off. GitHub Pages and Cloudflare have no server, so the buy section isn't shown there (`build-pages.mjs` strips it).

## Downloads
Put each product's download address in `downloads` at the top of `public/app.js`. While one is empty, its button leads to the launch list.

## Sign-ups
Export: `curl -H "Authorization: Bearer $ADMIN_TOKEN" https://YOUR-DOMAIN/api/signups`
Delete one: add `-X DELETE` and `?email=name%40example.com`
