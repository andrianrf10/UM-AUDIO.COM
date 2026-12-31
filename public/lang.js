{
// The pages are written in English. This swaps each text for its Indonesian version, matched by the English wording.
const id = {
  'ID': 'EN', 'Bahasa Indonesia (ID)': 'English (EN)',
  'Skip to content': 'Langsung ke isi', 'Main': 'Utama', 'Products': 'Produk', 'Launch list': 'Daftar rilis',
  'We make software for live sound, system measurement and VST plugins.': 'Kami membuat perangkat lunak untuk live sound, pengukuran sound system, dan plugin VST.',

  'UMIX Rack showing eight channel strips with plugin slots, meters and faders, and a list of song snapshots': 'UMIX Rack dengan delapan channel strip berisi slot plugin, meter dan fader, serta daftar snapshot lagu',
  'Run VST3 plugins on console channels from a laptop.': 'Jalankan plugin VST3 di kanal mixer lewat laptop.',
  'Up to 64 racks with eight plugins each': 'Hingga 64 rack, masing-masing delapan plugin',
  'One snapshot per song, recalled by tap, key, MIDI or OSC': 'Satu snapshot per lagu, dipanggil lewat sentuhan, tombol, MIDI, atau OSC',
  'Built-in preamp, EQ, compressor, gate, limiter, echo and room': 'Preamp, EQ, kompresor, gate, limiter, echo, dan room bawaan',
  'UMIX LIVE mixing console with a fader and meter on every channel, coloured group, monitor, matrix and main buses, and a list of snapshots': 'Konsol mixing UMIX LIVE dengan fader dan meter di setiap kanal, bus grup, monitor, matriks, dan utama yang berwarna, serta daftar snapshot',
  'Digital mixing console.': 'Konsol mixing digital.',
  'A fader on every rack': 'Fader di setiap rack',
  '16 buses: main, group, aux, monitor and matrix': '16 bus: utama, grup, aux, monitor, dan matriks',
  'UM RTA in Indonesian, showing impulse response, phase and magnitude curves beside a sound level reading': 'UM RTA berbahasa Indonesia, menampilkan kurva respons impuls, fase, dan magnitudo di samping angka tingkat suara',
  'Measure a sound system with one measurement microphone, then line up the speakers and tune the EQ.': 'Ukur sound system dengan satu mikrofon ukur, lalu selaraskan speaker dan atur EQ.',
  'Spectrum, transfer function, sound level and reverb time': 'Spektrum, transfer function, tingkat suara, dan waktu dengung',
  'Delay alignment, crossover, Auto EQ and subwoofer planning': 'Penyelarasan delay, crossover, Auto EQ, dan perencanaan subwoofer',
  'Works offline without an account, in Indonesian or English': 'Bisa dipakai offline tanpa akun, dalam bahasa Indonesia atau Inggris',
  'MVOX voice channel strip with knobs, switches and a needle meter': 'Channel strip vokal MVOX dengan knob, sakelar, dan meter jarum',
  'Record and mix with an all-tube vocal processor.': 'Rekam dan campur dengan prosesor vokal all-tube.',
  'Compressor, preamp, tone and de-esser in any order': 'Kompresor, preamp, tone, dan de-esser dengan urutan bebas',
  'Loudness matching for a fair before and after': 'Penyamaan kenyaringan agar perbandingan sebelum dan sesudah adil',
  'Eight starting presets, with every control explained in plain words': 'Delapan preset awal, dengan penjelasan sederhana untuk setiap kontrol',
  'Screens show example data. VST is a trademark of Steinberg Media Technologies GmbH.': 'Layar menampilkan data contoh. VST adalah merek dagang Steinberg Media Technologies GmbH.',

  'What are you working on?': 'Anda sedang mengerjakan apa?', 'Choose what you are working on': 'Pilih yang sedang Anda kerjakan',
  'Mixing a live band': 'Mixing band live', 'The band': 'Band', 'Microphones and instruments': 'Mikrofon dan instrumen', 'Your plugins on every channel': 'Plugin Anda di setiap kanal', 'The room': 'Ruangan', 'Main mix and stage monitors': 'Mix utama dan monitor panggung',
  'Save a snapshot for each song, and see how much delay every rack adds.': 'Simpan satu snapshot untuk tiap lagu, dan lihat berapa delay yang ditambahkan setiap rack.',
  'Tuning a sound system': 'Menyetel sound system', 'Your speakers': 'Speaker Anda', 'Playing pink noise': 'Memutar pink noise', 'Measurement mic': 'Mikrofon ukur', 'Placed where people listen': 'Diletakkan di posisi pendengar', 'Response, delay and level': 'Respons, delay, dan level',
  'For response and delay, use an audio interface with two inputs: one for the microphone and one for a copy of the speaker signal.': 'Untuk respons dan delay, pakai audio interface dengan dua input: satu untuk mikrofon dan satu untuk salinan sinyal speaker.',
  'Shaping a voice': 'Mengolah vokal', 'A voice': 'Vokal', 'Live or already recorded': 'Langsung atau sudah direkam', 'Level, colour, tone and de-essing': 'Level, warna, tone, dan de-essing', 'WAV file': 'File WAV', 'Ready for your mix': 'Siap untuk mix Anda',
  'Start from one of eight presets and point at any control to see what it does.': 'Mulai dari salah satu dari delapan preset, lalu arahkan kursor ke kontrol mana pun untuk melihat fungsinya.',

  'How we build them': 'Cara kami membuatnya',
  'Plan for things going wrong': 'Siap kalau ada masalah',
  'UMIX Rack checks each plugin in a separate process before you use it, and copies unsaved changes every 20 seconds.': 'UMIX Rack memeriksa tiap plugin di proses terpisah sebelum Anda memakainya, dan menyalin perubahan yang belum disimpan setiap 20 detik.',
  'Show what’s uncertain': 'Tunjukkan yang belum pasti',
  'UM RTA leaves out parts of the curve below your coherence limit. If the delay is unclear, it asks you to try again.': 'UM RTA tidak menampilkan bagian kurva di bawah batas koherensi Anda. Kalau delay-nya tidak jelas, Anda diminta mencoba lagi.',
  'Compare fairly': 'Bandingkan dengan adil',
  'MVOX plays the before and after equally loud, so a louder setting can’t win just by being louder.': 'MVOX memutar sebelum dan sesudah sama kerasnya, jadi setelan yang lebih keras tidak terdengar lebih bagus hanya karena keras.',

  'Useful with any gear': 'Berguna untuk alat apa pun',
  'How loud should I record?': 'Seberapa keras saya harus merekam?',
  'Play the loudest part of the song and turn the gain up until the meter peaks around −12 dBFS. That leaves room for the take where you get excited. At 24 bits, a quiet recording can be turned up later. A clipped one can’t be repaired cleanly.': 'Mainkan bagian lagu yang paling keras, lalu naikkan gain sampai puncak meter sekitar −12 dBFS. Dengan begitu masih ada ruang saat Anda bermain lebih bersemangat. Pada 24 bit, rekaman yang pelan bisa dikeraskan nanti. Rekaman yang clipping tidak bisa diperbaiki dengan bersih.',
  'Why do I hear myself late?': 'Kenapa suara saya terdengar terlambat?',
  'Your computer collects sound in small blocks, called the buffer. At 48 kHz, a 128-sample buffer adds about 2.7 ms each way, and 1,024 samples adds about 21 ms. Use a small buffer while recording and a large one while mixing. If you hear crackles, go up one size.': 'Komputer mengumpulkan suara dalam blok kecil yang disebut buffer. Pada 48 kHz, buffer 128 sampel menambah sekitar 2,7 ms untuk tiap arah, dan 1.024 sampel menambah sekitar 21 ms. Pakai buffer kecil saat merekam dan buffer besar saat mixing. Kalau terdengar kresek-kresek, naikkan satu ukuran.',
  'Can I record electric guitar without an amp?': 'Bisakah merekam gitar listrik tanpa ampli?',
  'Yes. Plug into an input marked instrument or Hi-Z, not a line input, which can make the guitar sound dull. Record the clean signal and add an amp simulation afterwards, so you can change your mind about the tone.': 'Bisa. Colokkan ke input bertanda instrument atau Hi-Z, bukan input line, karena input line bisa membuat suara gitar kusam. Rekam sinyal bersihnya, lalu tambahkan simulasi ampli setelahnya, jadi Anda masih bisa mengubah karakter suaranya.',
  'When do I need phantom power?': 'Kapan saya perlu phantom power?',
  'Most condenser microphones need +48 V. Dynamic microphones don’t. Turn your speakers down before switching it, and check the manual before using it with an older ribbon microphone.': 'Kebanyakan mikrofon kondensor perlu +48 V. Mikrofon dinamis tidak. Kecilkan speaker sebelum menyalakan atau mematikannya, dan cek buku manual sebelum memakainya dengan mikrofon ribbon lama.',

  'Hear when it’s ready': 'Dapatkan kabar saat siap',
  'One email at launch. Tell us what you’d use first and it helps us decide what to finish first.': 'Satu email saat rilis. Beri tahu kami mana yang ingin Anda pakai lebih dulu, supaya kami tahu mana yang perlu diselesaikan duluan.',
  'The launch list isn’t open yet, so we aren’t collecting email addresses. Please check back here.': 'Daftar rilis belum dibuka, jadi kami belum mengumpulkan alamat email. Silakan cek lagi di sini nanti.',
  'I’d use first': 'Yang ingin saya pakai dulu', 'Leave empty': 'Biarkan kosong', 'Join the list': 'Ikut daftar',
  'Privacy': 'Privasi', 'Back to top': 'Kembali ke atas', 'Home': 'Beranda',

  'This is a design preview, so your email was not saved.': 'Ini pratinjau desain, jadi email Anda tidak disimpan.',
  'This download isn’t open yet. Leave your email and we’ll tell you when it’s ready.': 'Unduhan ini belum dibuka. Tinggalkan email Anda dan kami kabari saat sudah siap.',
  'This download isn’t open yet.': 'Unduhan ini belum dibuka.',
  'Saving…': 'Menyimpan…', 'You’re on the list. We’ll email you at launch.': 'Anda sudah terdaftar. Kami akan mengirim email saat rilis.',
  'We couldn’t reach the server. Your email was not saved, so please try again.': 'Server tidak bisa dihubungi. Email Anda belum disimpan, jadi silakan coba lagi.',
  'Too many tries. Please wait a minute.': 'Terlalu banyak percobaan. Tunggu satu menit.', 'That request is too large.': 'Data yang dikirim terlalu besar.',
  'Please check the email address.': 'Periksa lagi alamat emailnya.', 'Please pick a product.': 'Pilih satu produk.',
  'Something went wrong. Your email was not saved.': 'Ada yang salah. Email Anda belum disimpan.',

  'UM Audio privacy': 'Privasi UM Audio',
  'If you join the launch list, we store your email address, the product you picked and the time you signed up. We use them to email you at launch and to decide what to finish first.': 'Kalau Anda ikut daftar rilis, kami menyimpan alamat email, produk yang Anda pilih, dan waktu Anda mendaftar. Data itu kami pakai untuk mengirim email saat rilis dan menentukan mana yang diselesaikan lebih dulu.',
  'This site has no advertising or analytics trackers. Your IP address is held in memory for up to a minute to limit abuse of the sign-up form.': 'Situs ini tidak memakai pelacak iklan atau analitik. Alamat IP Anda disimpan di memori paling lama satu menit untuk mencegah penyalahgunaan formulir pendaftaran.',
  'The launch list isn’t open yet, so this site doesn’t collect or store your email address.': 'Daftar rilis belum dibuka, jadi situs ini tidak mengumpulkan atau menyimpan alamat email Anda.',
  'This site has no advertising or analytics trackers. It is hosted on GitHub Pages, so GitHub receives your IP address when a page opens.': 'Situs ini tidak memakai pelacak iklan atau analitik. Situs ini ditayangkan lewat GitHub Pages, jadi GitHub menerima alamat IP Anda saat halaman dibuka.',
  'This site has no advertising or analytics trackers. It is hosted on Cloudflare, so Cloudflare receives your IP address when a page opens.': 'Situs ini tidak memakai pelacak iklan atau analitik. Situs ini ditayangkan lewat Cloudflare, jadi Cloudflare menerima alamat IP Anda saat halaman dibuka.',
  'Your language choice is saved in your browser only.': 'Pilihan bahasa Anda hanya disimpan di browser Anda.',
  'Fonts load from Google Fonts, so Google receives your IP address when a page opens.': 'Huruf dimuat dari Google Fonts, jadi Google menerima alamat IP Anda saat halaman dibuka.',
  'To see or delete what we hold, contact us:': 'Untuk melihat atau menghapus data Anda, hubungi kami:',
};

let lang = navigator.language.startsWith('id') ? 'id' : 'en';
try { lang = localStorage.getItem('lang') ?? lang; } catch { /* storage blocked: follow the browser */ }

const english = new WeakMap();
window.translate = root => {
  const nodes = [], walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const el of root.querySelectorAll('[alt],[aria-label]')) nodes.push(el.getAttributeNode('alt') ?? el.getAttributeNode('aria-label'));
  for (const n of nodes) {
    if (!english.has(n)) english.set(n, n.nodeValue);
    const en = english.get(n), key = en.trim();
    const text = lang === 'id' && Object.hasOwn(id, key) ? en.replace(key, () => id[key]) : en;
    if (n.nodeValue !== text) n.nodeValue = text;
  }
};
const button = document.getElementById('lang');
const show = () => {
  document.documentElement.lang = lang;
  button.lang = lang === 'id' ? 'en' : 'id';
  translate(document.documentElement);
};
button.onclick = () => {
  lang = button.lang;
  try { localStorage.setItem('lang', lang); } catch { /* the choice lasts until the page closes */ }
  show();
};
show();
}
