{
const $ = id => document.getElementById(id);
const say = (el, text) => { el.textContent = text; translate(el); };

// The GitHub Pages and Cloudflare versions have no sign-up form (see build-pages.mjs)
const form = $('form');
if (form) $('interest').innerHTML = ['UMIX Rack', 'UMIX LIVE', 'UM RTA', 'MVOX'].map(n => `<option>${n}</option>`).join('');

// Put each product's download address for each OS between the quotes. While one is empty, its button leads to the email list, or to the buy section where there is no list.
const downloads = {
  'UMIX Rack': { mac: 'https://github.com/umaudio/umix-rack/actions/runs/53100185156/artifacts/18386357047', windows: 'https://github.com/umaudio/umix-rack/actions/runs/53100188233/artifacts/18387201041' },
  'UMIX LIVE': { mac: 'https://github.com/umaudio/UMIX-LIVE/actions/runs/53099080830/artifacts/18385339260', windows: 'https://github.com/umaudio/UMIX-LIVE/actions/runs/53099083874/artifacts/18386152996' },
  'UM RTA':    { mac: 'https://github.com/umaudio/umrta/actions/runs/53160410251/artifacts/18410351882',     windows: 'https://github.com/umaudio/umrta/actions/runs/53160413013/artifacts/18410748164' },
  'MVOX':      { mac: 'https://github.com/umaudio/vocalin/actions/runs/52973859119/artifacts/18333791275',   windows: 'https://github.com/umaudio/vocalin/actions/runs/52973859119/artifacts/18333958268' },
};
for (const a of document.querySelectorAll('.download')) {
  const url = downloads[a.dataset.product]?.[a.dataset.os];
  if (url) a.href = url;
  else {
    if (!form) a.href = '#buy';
    a.onclick = () => {
      if (form) $('interest').value = a.dataset.product;
      say($(form ? 'msg' : 'order-msg'), !form ? 'This download isn’t open yet.' : 'This download isn’t open yet. Leave your email and we’ll tell you when it’s ready.');
    };
  }
}

// Drawings
const svg = body => `<svg viewBox="0 0 220 150" aria-hidden="true">${body}</svg>`;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const art = {
  mic: svg('<path d="M110 82v52M80 136h60" stroke="#a9b3be" stroke-width="7" stroke-linecap="round"/><rect x="86" y="10" width="48" height="80" rx="24" fill="#46acff"/><path d="M110 10a24 24 0 0 1 24 24v32a24 24 0 0 1-24 24z" fill="#2478bd"/><path d="M92 34h36M92 46h36M92 58h36" stroke="#101213" stroke-width="3"/>'),
  drum: svg('<ellipse cx="110" cy="110" rx="70" ry="22" fill="#2478bd"/><path d="M40 52v58h140V52z" fill="#46acff"/><path d="M110 74v56M66 68v56M154 68v56" stroke="#e9edf2" stroke-width="4"/><ellipse cx="110" cy="52" rx="70" ry="22" fill="#e9edf2" stroke="#a9b3be" stroke-width="5"/><path d="M96 48 176 12M124 50l66-20" stroke="#a9b3be" stroke-width="6" stroke-linecap="round"/>'),
  laptop: svg(`<rect x="40" y="14" width="140" height="96" rx="9" fill="#a9b3be"/><rect x="48" y="22" width="124" height="80" fill="#101213"/>${many(4, i => `<rect x="${54 + i * 9}" y="${29 + i * 18}" width="${64 + i % 2 * 20}" height="12" rx="3" fill="${i % 2 ? '#4fd1c5' : '#46acff'}"/>`)}<path d="M20 112h180l-10 16H30z" fill="#5b6673"/>`),
  speaker: svg('<rect x="70" y="6" width="80" height="138" rx="9" fill="#a9b3be"/><circle cx="110" cy="40" r="17" fill="#5b6673"/><circle cx="110" cy="40" r="7" fill="#101213"/><circle cx="110" cy="98" r="33" fill="#5b6673"/><circle cx="110" cy="98" r="22" fill="#46acff"/><circle cx="110" cy="98" r="9" fill="#2478bd"/>'),
  file: svg('<path d="M66 8h62l28 28v106H66z" fill="#e9edf2" stroke="#a9b3be" stroke-width="4" stroke-linejoin="round"/><path d="M128 8v28h28" fill="#5b6673" stroke="#a9b3be" stroke-width="4" stroke-linejoin="round"/><path d="M80 84v14M91 72v38M102 60v62M113 76v30M124 66v50M135 80v22" stroke="#46acff" stroke-width="5" stroke-linecap="round"/>'),
};
const setups = [
  ['Mixing a live band', [['drum', 'The band', 'Microphones and instruments'], ['laptop', 'UMIX Rack', 'Your plugins on every channel'], ['speaker', 'The room', 'Main mix and stage monitors']], 'Save a snapshot for each song, and see how much delay every rack adds.'],
  ['Tuning a sound system', [['speaker', 'Your speakers', 'Playing pink noise'], ['mic', 'Measurement mic', 'Placed where people listen'], ['laptop', 'UM RTA', 'Response, delay and level']], 'For response and delay, use an audio interface with two inputs: one for the microphone and one for a copy of the speaker signal.'],
  ['Shaping a voice', [['mic', 'A voice', 'Live or already recorded'], ['laptop', 'MVOX', 'Level, colour, tone and de-essing'], ['file', 'WAV file', 'Ready for your mix']], 'Start from one of eight presets and point at any control to see what it does.'],
];
$('pick').insertAdjacentHTML('beforeend', setups.map((s, i) => `<label for="s${i}"><input type="radio" name="setup" id="s${i}" value="${i}"${i ? '' : ' checked'}>${s[0]}</label>`).join(''));
function showSetup(i) {
  $('chain').innerHTML = setups[i][1].map(([a, h, t]) => `<div>${art[a]}<h3>${h}</h3><p>${t}</p></div>`).join('');
  translate($('chain'));
  say($('why'), setups[i][2]);
}
$('pick').onchange = e => showSetup(+e.target.value);
showSetup(0);

// Shop. Prices live in prices.json, served as a static file so the same fetch works on GitHub Pages and on the Node server.
const order = $('order'), rupiah = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const WHATSAPP = '6281977390781'; // 0819‑7739‑0781 in wa.me's international format (62 for Indonesia, leading 0 dropped)
let prices = {};
const picks = order ? [...order.querySelectorAll('[name=item]')] : [];
const total = () => {
  if (!order) return { items: [], amount: 0 };
  const on = picks.filter(p => p.checked && prices[p.value]);
  $('lines').replaceChildren(...on.map(p => {
    const li = document.createElement('li'), name = document.createElement('span'), cost = document.createElement('b');
    name.textContent = p.value; cost.textContent = rupiah(prices[p.value]); li.append(name, cost); return li;
  }));
  if (!on.length) { const li = document.createElement('li'); li.textContent = 'Nothing chosen yet.'; $('lines').append(li); }
  const amount = on.reduce((sum, p) => sum + prices[p.value], 0);
  $('total').textContent = rupiah(amount);
  $('qramount').textContent = amount ? rupiah(amount) : '—';
  translate($('lines'));
  return { items: on.map(p => p.value), amount };
};
if (order) {
  order.onchange = () => { total(); $('order-msg').textContent = ''; };
  for (const b of document.querySelectorAll('.buy')) b.onclick = () => {
    const p = picks.find(p => p.value === b.dataset.product);
    if (p && !p.checked && !p.disabled) p.click();
  };
  fetch('./prices.json').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(d => {
    prices = d.products ?? {};
    for (const el of document.querySelectorAll('[data-price]')) say(el, prices[el.dataset.price] ? rupiah(prices[el.dataset.price]) : 'Price to follow');
    for (const p of picks) p.disabled = !prices[p.value];
    total();
  });
  order.onsubmit = e => {
    e.preventDefault();
    const { items, amount } = total(), msg = $('order-msg'), email = $('buyer').value.trim();
    if (!items.length) { say(msg, 'Choose at least one product.'); return; }
    if (!email || !$('buyer').checkValidity()) { say(msg, 'Please check the email address.'); $('buyer').focus(); return; }
    // WhatsApp's wa.me link can't attach files, so the buyer attaches the payment photo in the chat.
    const text = `Halo UM Audio, saya sudah membayar QRIS untuk:\n${items.map(n => `- ${n} (${rupiah(prices[n])})`).join('\n')}\n\nTotal: ${rupiah(amount)}\nEmail untuk lisensi: ${email}\n\nBukti pembayaran saya lampirkan di chat ini.`;
    // window.open is blocked in the Claude preview, so fall back to navigation there.
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    if (window.claude) { say(msg, 'This is a design preview. WhatsApp won’t open here.'); return; }
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
    say(msg, 'Opening WhatsApp. Attach the payment proof and send the message.');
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
    e.target.reset(); say(msg, 'You’re on the list. We’ll email you when a new version is out.');
  } catch (err) {
    say(msg, err instanceof TypeError || err instanceof SyntaxError ? 'We couldn’t reach the server. Your email was not saved, so please try again.' : err.message);
  }
  button.disabled = false;
};
translate(document.body);
}
