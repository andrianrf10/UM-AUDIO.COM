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

  'Buy': 'Beli', 'Buy licence': 'Beli lisensi', 'Download': 'Unduh',
  'Download for Mac': 'Unduh untuk Mac', 'Download for Windows': 'Unduh untuk Windows',
  'Price to follow': 'Harga menyusul',
  'Plugin racks': 'Rak plugin',
  'Run up to 64 racks with eight VST3 plugins each. Bypass, remove or copy a plugin with one click.': 'Jalankan hingga 64 rack, masing-masing delapan plugin VST3. Bypass, hapus, atau salin plugin dengan satu klik.',
  'Song snapshots': 'Snapshot lagu',
  'Store one snapshot per song, then recall it by tap, key, MIDI or OSC. Prev and Next step through the set.': 'Simpan satu snapshot per lagu, lalu panggil lewat sentuhan, tombol, MIDI, atau OSC. Prev dan Next berpindah sesuai urutan lagu.',
  'Built-in processors': 'Prosesor bawaan',
  'Preamp, EQ, compressor, gate, limiter, echo and room are included, so a channel works before you add other plugins.': 'Preamp, EQ, kompresor, gate, limiter, echo, dan room sudah tersedia, jadi kanal bisa langsung dipakai sebelum Anda menambah plugin lain.',
  'Groups and main': 'Grup dan main',
  'Send the drum channels to one group and on to the main, then process them together.': 'Kirim kanal drum ke satu grup lalu ke main, dan olah semuanya sekaligus.',
  'Meters in view': 'Meter selalu terlihat',
  'Each strip has a needle VU and left and right level meters. Sample rate, buffer size and CPU load stay at the top.': 'Setiap strip punya VU jarum serta meter level kiri dan kanan. Sample rate, ukuran buffer, dan beban CPU selalu tampil di atas.',
  'Quick bypass': 'Bypass cepat',
  'Bypass one rack, or every rack at once from the top bar, to hear the channels without processing.': 'Bypass satu rack, atau semua rack sekaligus dari bilah atas, untuk mendengar kanal tanpa pemrosesan.',
  'A fader on every rack': 'Fader di setiap rack',
  'Each strip carries its fader, pan, mute, solo, bypass and level meters, so you can mix from one screen.': 'Setiap strip memuat fader, pan, mute, solo, bypass, dan meter level, jadi Anda bisa mixing dari satu layar.',
  '16 buses': '16 bus',
  'Main, group, aux, monitor and matrix buses each have their own colour, so you can find them quickly.': 'Bus main, grup, aux, monitor, dan matriks punya warna masing-masing, jadi cepat ditemukan.',
  'Monitor sends': 'Send monitor',
  'Send each channel to the stage monitors at its own level, and feed the front fills from a matrix.': 'Kirim setiap kanal ke monitor panggung dengan level sendiri, dan isi front fill dari matriks.',
  'Input and preamp': 'Input dan preamp',
  'Pick a mono or stereo input, set the gain, flip the polarity and add a preamp with a low cut.': 'Pilih input mono atau stereo, atur gain, balik polaritas, dan tambahkan preamp dengan low cut.',
  'Plugins on every channel': 'Plugin di setiap kanal',
  'Up to 64 racks take eight plugins each, on inputs and buses alike.': 'Hingga 64 rack, masing-masing delapan plugin, baik di input maupun bus.',
  'Show snapshots': 'Snapshot pertunjukan',
  'Save the mix for each song and recall it from the list beside the faders.': 'Simpan mix untuk setiap lagu dan panggil dari daftar di samping fader.',
  'Spectrum and sound level': 'Spektrum dan tingkat suara',
  'Watch the live spectrum beside LA Fast, LC peak and LAeq readings, and measure the reverb time.': 'Pantau spektrum langsung di samping angka LA Fast, LC peak, dan LAeq, serta ukur waktu dengung.',
  'Transfer function': 'Transfer function',
  'See impulse response, phase, magnitude and coherence together on one screen.': 'Lihat respons impuls, fase, magnitudo, dan coherence bersamaan di satu layar.',
  'Delay alignment': 'Penyelarasan delay',
  'Find the delay with one button. The result shows milliseconds, distance and polarity, with fine steps of 0.01 ms.': 'Cari delay dengan satu tombol. Hasilnya menampilkan milidetik, jarak, dan polaritas, dengan langkah halus 0,01 ms.',
  'Crossover, EQ and subs': 'Crossover, EQ, dan sub',
  'Set the crossover, tune with Auto EQ and plan the subwoofers, each on its own tab.': 'Atur crossover, tuning dengan Auto EQ, dan rencanakan subwoofer, masing-masing di tab sendiri.',
  'Signal generator': 'Generator sinyal',
  'Play pink noise, white noise or a sine from the app and choose the level and output channels.': 'Bunyikan pink noise, white noise, atau sine dari aplikasi, lalu pilih level dan kanal keluarannya.',
  'Works offline': 'Bisa offline',
  'Use it at the venue without internet or an account, in Indonesian or English.': 'Pakai di lokasi acara tanpa internet atau akun, dalam bahasa Indonesia atau Inggris.',
  'Record and mix with an all-tube vocal processor. Eight presets get you started, and every control is explained in plain words.': 'Rekam dan campur dengan prosesor vokal all-tube. Delapan preset siap dipakai sebagai awal, dan setiap kontrol dijelaskan dengan bahasa sederhana.',
  'Four stages, any order': 'Empat tahap, urutan bebas',
  'Move the compressor, preamp, tone and de-esser until the chain suits the voice.': 'Pindahkan kompresor, preamp, tone, dan de-esser sampai urutannya cocok dengan suara vokalnya.',
  'Preamp': 'Preamp',
  'Choose mic, line or instrument, then set gain, polarity and an 80 or 120 Hz low cut.': 'Pilih mic, line, atau instrumen, lalu atur gain, polaritas, dan low cut 80 atau 120 Hz.',
  'Compressor': 'Kompresor',
  'One amount knob sets the squeeze. Attack and release each have five speeds, from fast to slow.': 'Satu knob amount mengatur kuatnya kompresi. Attack dan release punya lima kecepatan, dari cepat sampai lambat.',
  'Tone': 'Tone',
  'Cut or add lows and highs, dip the mids, and choose the frequency for each band.': 'Kurangi atau tambah low dan high, turunkan mid, dan pilih frekuensi untuk setiap band.',
  'De-esser': 'De-esser',
  'Aim at 3, 6, 9 or 12 kHz and listen to only the esses while you set the amount.': 'Arahkan ke 3, 6, 9, atau 12 kHz dan dengarkan hanya bunyi desisnya saat mengatur amount.',
  'Fair comparison': 'Perbandingan yang adil',
  'Switch between settings A and B with the loudness matched, then export the result as WAV.': 'Bandingkan setelan A dan B dengan kenyaringan yang disamakan, lalu ekspor hasilnya sebagai WAV.',

  'Buy a licence': 'Beli lisensi',
  'Choose your software and how you want to pay. You finish the payment on Midtrans’ secure page.': 'Pilih software dan cara bayarnya. Pembayaran diselesaikan di halaman aman Midtrans.',
  'Software': 'Software', 'Payment method': 'Metode pembayaran', 'Your order': 'Pesanan Anda', 'Total': 'Total',
  'Email for your licence': 'Email untuk lisensi', 'Continue to payment': 'Lanjut ke pembayaran',
  'QRIS': 'QRIS', 'Scan with any bank or e-wallet app': 'Pindai dengan aplikasi bank atau e-wallet apa pun',
  'Bank transfer': 'Transfer bank', 'Virtual account number': 'Nomor virtual account',
  'E-wallet': 'E-wallet', 'GoPay or ShopeePay': 'GoPay atau ShopeePay',
  'Credit or debit card': 'Kartu kredit atau debit', 'Visa, Mastercard or JCB': 'Visa, Mastercard, atau JCB',
  'Nothing chosen yet.': 'Belum ada yang dipilih.',
  'Choose at least one product.': 'Pilih minimal satu produk.',
  'This is a design preview. No order was made and nothing was charged.': 'Ini pratinjau desain. Tidak ada pesanan yang dibuat dan tidak ada biaya yang ditagih.',
  'Opening the payment page…': 'Membuka halaman pembayaran…',
  'We couldn’t open the payment page. Nothing was charged, so please try again.': 'Halaman pembayaran tidak bisa dibuka. Belum ada biaya yang ditagih, jadi silakan coba lagi.',
  'Thank you. We’ll email your licence once Midtrans confirms the payment.': 'Terima kasih. Lisensi kami kirim lewat email setelah Midtrans mengonfirmasi pembayaran.',
  'Payments aren’t open yet.': 'Pembayaran belum dibuka.',
  'The shop isn’t open yet, so this page doesn’t take payments.': 'Toko belum dibuka, jadi halaman ini belum menerima pembayaran.',
  'If you buy a licence, we store your email address, the products you chose, the amount and the payment status. Midtrans processes the payment. Your card or bank details go to Midtrans and never reach us.': 'Kalau Anda membeli lisensi, kami menyimpan alamat email, produk yang dipilih, jumlah bayar, dan status pembayaran. Pembayaran diproses Midtrans. Data kartu atau bank Anda masuk ke Midtrans dan tidak pernah kami terima.',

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
