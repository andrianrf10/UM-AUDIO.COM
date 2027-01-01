{
const $ = id => document.getElementById(id);
const say = (el, text) => { el.textContent = text; translate(el); };

// The GitHub Pages and Cloudflare versions have no sign-up form (see build-pages.mjs)
const form = $('form');
if (form) $('interest').innerHTML = ['UMIX Rack', 'UMIX LIVE', 'UM RTA', 'MVOX'].map(n => `<option>${n}</option>`).join('');

// Put each product's download address between the quotes. While it is empty, the button leads to the launch list.
const downloads = { 'UMIX Rack': '', 'UMIX LIVE': '', 'UM RTA': '', 'MVOX': '' };
for (const a of document.querySelectorAll('.download')) {
  const url = downloads[a.dataset.product];
  if (url) a.href = url;
  else a.onclick = () => {
    if (form) $('interest').value = a.dataset.product;
    say($('msg'), !form ? 'This download isn’t open yet.' : 'This download isn’t open yet. Leave your email and we’ll tell you when it’s ready.');
  };
}

if (form) form.onsubmit = async e => {
  e.preventDefault();
  const button = e.target.querySelector('button'), msg = $('msg');
  if (window.claude) { say(msg, 'This is a design preview, so your email was not saved.'); return; }
  button.disabled = true; say(msg, 'Saving…');
  try {
    const r = await fetch('/api/signup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
    if (!r.ok) throw new Error((await r.json()).error);
    e.target.reset(); say(msg, 'You’re on the list. We’ll email you at launch.');
  } catch (err) {
    say(msg, err instanceof TypeError || err instanceof SyntaxError ? 'We couldn’t reach the server. Your email was not saved, so please try again.' : err.message);
  }
  button.disabled = false;
};
translate(document.body);
}
