export const GITHUB_REPO = 'CRootAgent/crootagent';
export const API_LATEST_RELEASE = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const RELEASES_PAGE = `https://github.com/${GITHUB_REPO}/releases/latest`;
export const REPO_PAGE = `https://github.com/${GITHUB_REPO}`;

export const GITHUB_MOBILE_REPO = 'CRootAgent/crootagent-mobile';
export const API_MOBILE_RELEASE = `https://api.github.com/repos/${GITHUB_MOBILE_REPO}/releases/latest`;
export const MOBILE_RELEASES_PAGE = `https://github.com/${GITHUB_MOBILE_REPO}/releases/latest`;
export const MOBILE_REPO_PAGE = `https://github.com/${GITHUB_MOBILE_REPO}`;

export const WEB_APP_URL = 'https://crootagent.github.io/lontar/';
export const PRESENTATION_URL = 'https://crootagent.github.io/presentasi/';

export const CAKEPAN_LEAVES = [
  {
    id: 'cli',
    numeral: 'I',
    platform: 'Lontar CLI',
    subtitle: 'Biner Rust tunggal di terminal Anda',
    summary:
      'Menyunting berkas secara bedah (edit_file 3-tingkat) dengan pratinjau diff, HTTP/2 pooling, KV-cache prefix, SQLite WAL FTS5, notifikasi 3-nada, dan perkakas MCP lokal.',
    facts: [
      { label: 'Startup dingin (n=30)', value: '4,77 ms' },
      { label: 'Memori siaga RSS', value: '9,17 MB' },
      { label: 'Perkakas bawaan', value: '14 tool + MCP' },
      { label: 'Uji otomatis Rust', value: '121 lulus' },
    ],
    command: 'curl -fsSL https://crootagent.github.io/install.sh | bash',
    actionLabel: 'Lihat perintah pasang CLI',
    actionHref: '#pasang',
    external: false,
  },
  {
    id: 'web',
    numeral: 'II',
    platform: 'Lontar Web Console',
    subtitle: 'Ruang kerja browser berbasis CrootJS tanpa instalasi',
    summary:
      'Streaming langsung tanpa server relai dengan penyimpanan IndexedDB, antrean prompt editable, notifikasi 3-nada Web Audio, ekstraksi PDF/Office/EPUB/ZIP aman, dan QR lontar1z.',
    facts: [
      { label: 'Pustaka inti', value: 'React 19 + CrootJS 0.0.28' },
      { label: 'Enkripsi lokal', value: 'WebCrypto AES-256-GCM' },
      { label: 'Mode kerja', value: 'Build, Plan, Study' },
      { label: 'Uji otomatis Web', value: '34 lulus' },
    ],
    command: 'lontar serve --port 4310',
    actionLabel: 'Buka Lontar Web Console',
    actionHref: WEB_APP_URL,
    external: true,
  },
  {
    id: 'android',
    numeral: 'III',
    platform: 'Lontar Android',
    subtitle: 'Klien Kotlin ringan dengan impor sekali pindai QR',
    summary:
      'Dirancang untuk dibawa bergerak tanpa mengetik API key di layar ponsel. Pindai QR portrait ke EncryptedSharedPreferences, lengkap dengan Room v2, biometrik, dan notifikasi 3-nada.',
    facts: [
      { label: 'Alur kredensial', value: 'Impor QR lontar1z. / berkas' },
      { label: 'Proteksi perangkat', value: 'Jetpack Biometric + Keystore' },
      { label: 'Dukungan jaringan', value: 'OkHttp SSE bebas CORS' },
      { label: 'Uji unit JUnit', value: '42 lulus' },
    ],
    command: 'lontar config export --qr',
    actionLabel: 'Unduh APK rilis Android',
    actionHref: '#pasang',
    external: false,
  },
];

// Real verified datasets from laporan/artikel_ieee_access/scripts/q1_exp12_results.json (Lontar v5.0)
export const EXP1_STARTUP = [
  { id: 'lontar', name: 'Lontar CLI (Rust)', meanMs: 4.77, stdMs: 0.37, ratioLabel: 'Acuan (1x)', highlight: true },
  { id: 'python', name: 'Python 3.14 (kosong)', meanMs: 20.68, stdMs: 1.82, ratioLabel: '4,34x lebih lambat', highlight: false },
  { id: 'node', name: 'Node.js 24 (kosong)', meanMs: 23.88, stdMs: 0.45, ratioLabel: '5,01x lebih lambat', highlight: false },
  { id: 'npx', name: 'npx wrapper', meanMs: 72.07, stdMs: 8.21, ratioLabel: '15,11x lebih lambat', highlight: false },
];

export const EXP1_RSS = [
  { id: 'lontar', name: 'Lontar CLI (Rust)', meanMb: 9.17, note: 'Biner LTO+strip 12,27 MB', highlight: true },
  { id: 'python', name: 'Python 3 REPL', meanMb: 18.51, note: '2,02x lebih besar', highlight: false },
  { id: 'node', name: 'Node.js REPL', meanMb: 43.51, note: '4,74x lebih besar (hemat 78,9%)', highlight: false },
];

// Real verified datasets from laporan/artikel_ieee_access/scripts/q1_exp34_results.json
export const EXP3_FAILOVER = [
  {
    faultRate: 0,
    trials: 40,
    singleTcr: 100,
    routerTcr: 100,
    failovers: 0,
    meanMs: 0.48,
    summary: 'Kondisi jaringan normal. Permintaan selesai di provider utama tanpa perpindahan.',
  },
  {
    faultRate: 25,
    trials: 40,
    singleTcr: 95,
    routerTcr: 100,
    failovers: 24,
    meanMs: 0.55,
    summary: 'Gangguan ringan 25%. 24 lonjakan HTTP 429/404 dialihkan ke jalur cadangan tanpa gagal satu pun.',
  },
  {
    faultRate: 50,
    trials: 40,
    singleTcr: 35,
    routerTcr: 100,
    failovers: 23,
    meanMs: 0.47,
    summary: 'Separuh permintaan ditolak API. Klien satu provider jatuh ke 35%, sedangkan Smart Router bertahan di 100% (+65 poin persentase).',
  },
  {
    faultRate: 75,
    trials: 40,
    singleTcr: 25,
    routerTcr: 60,
    failovers: 24,
    meanMs: 0.59,
    summary: 'Beban ekstrem 75% galat serentak. Router tetap menuntaskan 60% tugas, lebih dari dua kali lipat klien tunggal (25%).',
  },
];

export const EXP3_OVERFLOW_32K = {
  trials: 20,
  recovered: 20,
  ratePct: 100,
  meanMs: 1.97,
};

export const EXP4_CRYPTO_SCALING = [
  { providers: 1, rawBytes: 985, plainChars: 1383, compactChars: 288, reductionPct: 79.2, encryptMs: 27.3 },
  { providers: 2, rawBytes: 1151, plainChars: 1604, compactChars: 320, reductionPct: 80.0, encryptMs: 25.2 },
  { providers: 4, rawBytes: 1483, plainChars: 2047, compactChars: 355, reductionPct: 82.7, encryptMs: 25.1 },
  { providers: 6, rawBytes: 1815, plainChars: 2490, compactChars: 388, reductionPct: 84.4, encryptMs: 25.1 },
  { providers: 8, rawBytes: 2147, plainChars: 2932, compactChars: 423, reductionPct: 85.6, encryptMs: 25.3 },
  { providers: 12, rawBytes: 2823, plainChars: 3834, compactChars: 501, reductionPct: 86.9, encryptMs: 25.4 },
  { providers: 16, rawBytes: 3503, plainChars: 4740, compactChars: 575, reductionPct: 87.9, encryptMs: 25.1 },
];

export const QR_V40_MAX_BYTES = 2953;

export const MONOGRAPH_CHAPTERS = [
  {
    id: 'workspace',
    index: 'Bab 01',
    title: '14 perkakas lokal dengan kendali izin HITL',
    body:
      'Di Lontar CLI, setiap pembacaan berkas memakai paginasi aman (400 baris / 48 KiB), pencarian menghormati .gitignore dan .lontarignore, serta setiap suntingan disk menampilkan diff terpadu untuk Anda setujui sebelum ditulis secara atomik. Checkpoint /undo menyimpan keadaan sebelumnya secara lokal.',
    detail: '9 perkakas baca + 5 perkakas tulis + klien MCP stdio (readOnlyHint).',
  },
  {
    id: 'rag',
    index: 'Bab 02',
    title: 'Grounding dokumen SQLite FTS5 BM25',
    body:
      'Berkas PDF, DOCX, PPTX, XLSX, EPUB, kode sumber, hingga arsip ZIP terjaga dipecah ke basis data SQLite lokal dengan deduplikasi hash SHA-256. Pada korpus uji 20 berkas nyata (36.011 kata, 30 kueri), jendela baku 800 kata meraih 98,33% Recall@4 dengan latensi kueri FTS5 BM25 sebesar 0,061 ms.',
    detail: '32,1x lebih cepat dibanding pemindaian leksikal, tanpa mengirim seluruh folder ke cloud.',
  },
  {
    id: 'guard32k',
    index: 'Bab 03',
    title: 'Pemulihan batas konteks 32k dan auto-continue',
    body:
      'Banyak endpoint gratis membatasi jendela konteks di angka 32.768 token atau memutus keluaran panjang di tengah jawaban. Lontar memangkas keluaran perkakas lama sambil mempertahankan kepala dan ekornya, mem-parse batas token dari galat API, meringkas konteks secara otomatis, lalu menyambung keluaran hingga tuntas.',
    detail: '20 dari 20 simulasi overflow 32k pulih otomatis dalam rata-rata 1,97 ms.',
  },
  {
    id: 'sync',
    index: 'Bab 04',
    title: 'Pertukaran kunci luring lewat QR lontar1z.',
    body:
      'Tidak perlu membuat akun cloud untuk menyinkronkan 8 hingga 16 provider lintas perangkat. Lontar memampatkan konfigurasi dengan Deflate dan mengenkripsinya memakai PBKDF2-HMAC-SHA256 (210.000 iterasi) serta AES-256-GCM ber-PIN. Hasil untuk 16 provider hanya 575 karakter, siap dipindai langsung dari Android.',
    detail: 'Hemat ukuran 79,2% sampai 87,9% dibanding format teks biasa lontar1.',
  },
];

export const ECOSYSTEM_LEDGER = [
  {
    aspect: 'Peran utama',
    cli: 'Ruang kerja penuh di terminal untuk ngoding, riset repositori panjang, grounding SQLite, dan perkakas MCP.',
    web: 'Akses instan di browser tanpa instalasi untuk obrolan streaming, analisis berkas, antrean prompt, dan pembuat QR.',
    android: 'Pendamping mobile native untuk membawa obrolan, lampiran, dan seluruh provider yang sudah Anda atur ke mana saja.',
  },
  {
    aspect: 'Kunci API dan sinkronisasi',
    cli: 'Atur lewat /provider, /custom, atau config.toml. Ekspor ke QR terminal lontar1z. maupun berkas .lontar terenkripsi.',
    web: 'Atur semua provider dan endpoint kustom di browser, lalu ekspor ke QR lontar1z. atau berkas .lontar lewat WebCrypto.',
    android: 'Khusus impor: pindai kamera QR portrait dari CLI/Web atau buka berkas .lontar ke EncryptedSharedPreferences.',
  },
  {
    aspect: 'Dukungan berkas dan arsip',
    cli: 'PDF, DOCX, PPTX, XLSX, EPUB, teks, kode, media (ffmpeg opsional), dan ZIP aman hingga 50 berkas / 2 MB.',
    web: 'Teks, kode, gambar, PDF, DOCX, PPTX, XLSX, EPUB, dan ZIP aman langsung di browser tanpa unggah ke server Lontar.',
    android: 'Teks, kode, gambar, audio, DOCX, PPTX, XLSX, EPUB, ZIP aman, serta visual PDF hingga 8 halaman.',
  },
  {
    aspect: 'Jaringan, provider, dan luring',
    cli: 'Semua 10 provider bawaan, endpoint OpenAI-compatible kustom, plus Ollama lokal 100% luring tanpa hambatan CORS.',
    web: 'Semua provider yang mendukung CORS browser, plus jembatan lokal lontar serve bila ingin tersambung ke mesin Anda.',
    android: 'OkHttp SSE native mendukung seluruh provider hasil impor termasuk DeepSeek dan endpoint kustom bebas CORS.',
  },
  {
    aspect: 'Batasan jujur',
    cli: 'Membutuhkan kenyamanan dasar memakai antarmuka terminal (TUI).',
    web: 'Tidak mengeksekusi perintah shell lokal dan mengikuti kebijakan CORS browser pada sebagian endpoint.',
    android: 'Sengaja tidak menyediakan input API key manual atau mode Build/Plan/Study agar penggunaan di ponsel tetap ringkas dan aman.',
  },
];

export const INSTALL_TABS = [
  {
    id: 'unix',
    label: 'macOS & Linux',
    note: 'Memasang biner statis ke ~/.local/bin/lontar dan memeriksa PATH shell Anda.',
    copyText: 'curl -fsSL https://crootagent.github.io/install.sh | bash',
    snippet: `# Pasang biner Rust Lontar CLI
curl -fsSL https://crootagent.github.io/install.sh | bash

# Periksa kesehatan konfigurasi, SQLite, dan PATH
lontar doctor

# Mulai ruang kerja interaktif
lontar`,
  },
  {
    id: 'windows',
    label: 'Windows PowerShell',
    note: 'Mengunduh arsip x86_64 dan mengekstrak lontar.exe ke profil pengguna lokal.',
    copyText: 'irm https://crootagent.github.io/install.ps1 | iex',
    snippet: `# Jalankan di PowerShell Windows
irm https://crootagent.github.io/install.ps1 | iex

# Verifikasi instalasi
lontar --version
lontar doctor`,
  },
  {
    id: 'cargo',
    label: 'Cargo (Sumber)',
    note: 'Kompilasi langsung dari kode sumber Rust di repositori GitHub resmi.',
    copyText: 'cargo install --git https://github.com/CRootAgent/crootagent.git',
    snippet: `# Kompilasi dari sumber dengan Rust toolchain
cargo install --git https://github.com/CRootAgent/crootagent.git

# Jalankan langsung
lontar`,
  },
  {
    id: 'daily',
    label: 'Perintah Harian',
    note: 'Perintah utama di dalam TUI dan shell setelah Lontar terpasang.',
    copyText: 'lontar doctor && lontar usage --days 7',
    snippet: `lontar                           # Buka TUI interaktif (Build, Plan, Study)
lontar "Audit alur auth di src/" # Eksekusi satu perintah langsung
/provider                        # Atur API key gratis atau Ollama lokal
/custom nama https://.../v1      # Tambah endpoint OpenAI-compatible
/qr                              # Tampilkan QR lontar1z. untuk Android
/queue edit 1 <teks baru>        # Sunting prompt di antrean saat bekerja
/notify test [failover|error]   # Uji 3 nada notifikasi kustom
lontar usage --days 7            # Pantau pemakaian token lokal
lontar study-guide / prd         # Bangun dokumen dari berkas SQLite`,
  },
];

export const LONTAR_FAQS = [
  {
    q: 'Apakah Lontar memungut biaya langganan?',
    a: 'Tidak. Seluruh ekosistem Lontar berlisensi GNU GPL-3.0. Anda membawa kunci API gratis milik sendiri (Groq, Gemini, OpenRouter, SambaNova, Mistral, GitHub Models, atau endpoint kustom) maupun menjalankan model lokal secara penuh di Ollama.',
  },
  {
    q: 'Bagaimana Lontar menangani API dengan batas konteks 32.000 token?',
    a: 'Lontar memangkas keluaran perkakas lama sembari menjaga bagian awal dan akhir yang penting, menurunkan ambang ringkasan otomatis mengikuti kapasitas model, dan saat galat batas konteks terjadi, Lontar meringkas riwayat lalu mengulang permintaan secara otomatis.',
  },
  {
    q: 'Apakah obrolan, dokumen, dan API key saya melewati server Lontar?',
    a: 'Tidak. Lontar tidak punya server akun ataupun proxy obrolan. Semua permintaan pergi langsung dari perangkat Anda ke penyedia API yang Anda pilih, dan seluruh berkas tersimpan lokal di SQLite (CLI), browser (Web), atau Room serta EncryptedSharedPreferences (Android).',
  },
  {
    q: 'Di mana CrootJS dipakai di ekosistem Lontar?',
    a: 'Halaman ini dan Lontar Web Console memakai modul ES CrootJS (crootjs/lib@0.0.28) untuk mengambil metadata JSON rilis GitHub, mendeteksi perangkat pengguna, menampilkan notifikasi toast, serta mengelola pembungkus penyimpanan lokal browser.',
  },
];

export const FALLBACK_CLI_ASSETS = [
  { osLabel: 'macOS Apple Silicon (arm64)', name: 'lontar-macos-arm64.tar.gz', size: 4960637, url: RELEASES_PAGE },
  { osLabel: 'macOS Intel (x86_64)', name: 'lontar-macos-x86_64.tar.gz', size: 5205841, url: RELEASES_PAGE },
  { osLabel: 'Linux (x86_64)', name: 'lontar-linux-x86_64.tar.gz', size: 5539094, url: RELEASES_PAGE },
  { osLabel: 'Windows (x86_64)', name: 'lontar-windows-x86_64.zip', size: 4913736, url: RELEASES_PAGE },
];

export const FALLBACK_ANDROID_ASSETS = [
  { osLabel: 'Android APK (Siap Pasang)', name: 'lontar-v5.0.apk', size: 17925035, url: MOBILE_RELEASES_PAGE },
];
