export const GITHUB_REPO = 'CRootAgent/crootagent';
export const API_LATEST_RELEASE = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const RELEASES_PAGE = `https://github.com/${GITHUB_REPO}/releases/latest`;
export const REPO_PAGE = `https://github.com/${GITHUB_REPO}`;

export const GITHUB_MOBILE_REPO = 'CRootAgent/crootagent-mobile';
export const API_MOBILE_RELEASE = `https://api.github.com/repos/${GITHUB_MOBILE_REPO}/releases/latest`;
export const MOBILE_RELEASES_PAGE = `https://github.com/${GITHUB_MOBILE_REPO}/releases/latest`;
export const MOBILE_REPO_PAGE = `https://github.com/${GITHUB_MOBILE_REPO}`;

// Authentic ASCII block mark from install.sh / install.ps1
export const LONTAR_ASCII_ROWS = [
  '  ██        ▄██▄',
  '  ██          ▀██▄',
  '  ██            ▀██▄',
  '  ██              ███',
  '  ██            ▄██▀',
  '▄▄██████      ▄██▀    ▄█▄',
  '▀▀▀▀▀▀▀▀    ▀▀▀▀      ▀▀▀',
];

export const TUI_MODES = [
  {
    id: 'build',
    label: 'Build',
    guard: 'HITL Diff Guard Aktif',
    description:
      'Menulis kode, menambal berkas secara bedah, dan menjalankan perintah shell dengan konfirmasi eksplisit pada mode izin Default atau Request Review.',
    lines: [
      { kind: 'accent', text: '> Perbaiki modal & simpan cadangan config.toml.bak' },
      { kind: 'plain', text: 'tool edit_file   src/config.rs     [+18 / -4]  dikonfirmasi' },
      { kind: 'plain', text: 'tool run_command cargo test        [92 passed] keluar 0' },
      { kind: 'amber', text: 'status: siap Commit / Turbo / Auto permission' },
    ],
  },
  {
    id: 'plan',
    label: 'Plan',
    guard: 'Hanya Baca Workspace',
    description:
      'Menelusuri direktori, mencari simbol dengan grep, dan memeriksa web tanpa mengubah berkas lokal sebelum rencana disetujui.',
    lines: [
      { kind: 'accent', text: '> @src/router/ Bedah alur failover antar provider' },
      { kind: 'plain', text: 'tool find_files  src/**/*.rs       [24 berkas dipindai]' },
      { kind: 'plain', text: 'tool grep_search EndpointHealth    [9 kecocokan]' },
      { kind: 'amber', text: 'output: rencana implementasi bertahap (tanpa modifikasi disk)' },
    ],
  },
  {
    id: 'study',
    label: 'Study',
    guard: 'SQLite + BM25 Grounding',
    description:
      'Mengindeks dokumen lokal dan menyusun Study Guide, PRD, atau Tasklist beserta kutipan sumber yang tersimpan permanen di SQLite.',
    lines: [
      { kind: 'accent', text: '> @[docs/spesifikasi.pdf] Buat PRD & daftar tugas v4.2' },
      { kind: 'plain', text: 'ingest SQLite chunks + indeks BM25 lokal' },
      { kind: 'plain', text: 'cmd    lontar prd / study-guide / tasklist' },
      { kind: 'amber', text: 'ekspor: ringkasan Markdown tersimpan ke sesi aktif' },
    ],
  },
];

export const INSTALL_METHODS = [
  {
    id: 'unix',
    label: 'macOS & Linux',
    note: 'Memasang binary ke ~/.local/bin/lontar dan memeriksa PATH shell Anda.',
    command: 'curl -fsSL https://crootagent.github.io/install.sh | bash',
  },
  {
    id: 'windows',
    label: 'Windows PowerShell',
    note: 'Mengunduh arsip zip x86_64 dan mengekstrak lontar.exe ke profil lokal.',
    command: 'irm https://crootagent.github.io/install.ps1 | iex',
  },
  {
    id: 'cargo',
    label: 'Cargo Toolchain',
    note: 'Kompilasi langsung dari kode sumber Rust di sistem Anda.',
    command: 'cargo install --git https://github.com/CRootAgent/crootagent.git',
  },
];

export const ARCHITECTURE_STAGES = [
  {
    step: '01',
    title: '12 Tool Lokal, Web, dan Media Bawaan',
    summary:
      'Semua tool dieksekusi langsung dari satu binary Rust tanpa runtime tambahan atau jembatan skrip terpisah.',
    tools: [
      'read_file',
      'write_file',
      'edit_file',
      'list_dir',
      'grep_search',
      'find_files',
      'run_command',
      'web_search',
      'web_fetch',
      'media_inspect',
      'media_probe',
      'media_process',
    ],
  },
  {
    step: '02',
    title: 'Routing Multi-Provider & Endpoint Kustom',
    summary:
      'Mendukung Groq, Gemini, OpenRouter, DeepSeek, GitHub Models, SambaNova, Mistral, Ollama lokal, OpenAI, Anthropic, serta endpoint OpenAI-compatible lewat /custom dan panduan URL lewat /guide.',
    tools: [],
  },
  {
    step: '03',
    title: 'Pencarian Web Multi-Engine Gratis + Grounding SQLite',
    summary:
      'Tool web_search dan web_fetch berjalan memakai fallback Brave, GitHub, Wikipedia, serta Jina Reader tanpa wajib API key berbayar, sementara dokumen lokal dipecah dan disimpan dalam SQLite.',
    tools: [],
  },
  {
    step: '04',
    title: 'Proteksi Konfigurasi & Kendali Izin HITL',
    summary:
      'Pemilihan izin Default, Request Review, Auto, hingga Turbo dilengkapi tampilan diff saat konfirmasi edit serta penyimpanan atomik config.toml dengan cadangan .bak otomatis.',
    tools: [],
  },
];

export const CLI_REFERENCES = [
  {
    cmd: 'lontar',
    desc: 'Buka TUI interaktif dengan tiga mode kerja (Build, Plan, Study).',
  },
  {
    cmd: 'lontar "Periksa bug di src/main.rs"',
    desc: 'Jalankan tugas satu perintah langsung dari shell.',
  },
  {
    cmd: '/provider & /custom <nama> <base_url>',
    desc: 'Hubungkan provider AI bawaan atau endpoint OpenAI-compatible baru.',
  },
  {
    cmd: '/export-keys & lontar config export --qr',
    desc: 'Ekspor paket terenkripsi lontar1. beserta QR code terminal untuk dipindai langsung dari Android.',
  },
  {
    cmd: 'lontar doctor & lontar update',
    desc: 'Diagnosa environment lokal (config, DB, ffmpeg) dan cek versi rilis GitHub terbaru.',
  },
  {
    cmd: '/models & /guide url',
    desc: 'Sinkronkan daftar model live, pin Recent, atau lihat format Base URL.',
  },
  {
    cmd: 'lontar study-guide / prd / tasklist',
    desc: 'Hasilkan dokumen belajar, PRD, atau daftar tugas dari berkas terindeks.',
  },
  {
    cmd: 'lontar session list',
    desc: 'Tampilkan dan lanjutkan riwayat percakapan yang tersimpan lokal.',
  },
];

export const ECOSYSTEM_PLATFORMS = [
  {
    id: 'cli',
    name: 'Lontar CLI',
    tag: 'Terminal Rust',
    audience: 'Pengguna terminal & developer di laptop/desktop.',
    repoUrl: 'https://github.com/CRootAgent/crootagent',
    actionLabel: 'Lihat repo CLI',
  },
  {
    id: 'web',
    name: 'Lontar Web',
    tag: 'Browser CrootJS',
    audience: 'Pengguna yang tidak nyaman memakai CLI dan ingin akses langsung dari browser.',
    repoUrl: 'https://crootagent.github.io/lontar/',
    actionLabel: 'Buka Web App',
  },
  {
    id: 'android',
    name: 'Lontar Android',
    tag: 'Aplikasi Mobile',
    audience: 'Pengguna yang ingin membuka Lontar kapan saja langsung dari ponsel.',
    repoUrl: 'https://github.com/CRootAgent/crootagent-mobile',
    actionLabel: 'Lihat repo Android',
  },
];

export const VERSION_COMPARISON_ROWS = [
  {
    aspect: 'Peran utama',
    cli: 'Asisten coding & riset penuh langsung di workspace terminal lokal.',
    web: 'Ruang chat streaming multi-provider, 12 bahasa & analisis berkas langsung di browser.',
    android: 'Klien native mobile berfitur lengkap (streaming, mode kerja, lampiran & riwayat sesi) kapan saja dari HP.',
  },
  {
    aspect: 'Pengaturan API key',
    cli: 'Penuh: /provider, /custom, config.toml, serta ekspor/impor teks & QR ringkas lontar1z.',
    web: 'Penuh di browser (localStorage), atur key/endpoint & buat QR ringkas atau berkas .lontar.',
    android: 'Impor-saja: pindai QR portrait (lontar1z.) atau impor berkas .lontar dari CLI atau Web.',
  },
  {
    aspect: 'Sinkronisasi akun',
    cli: 'Tanpa login akun. Ekspor/impor paket & QR lontar1. (PBKDF2 + AES-256-GCM + PIN).',
    web: 'Tanpa login akun. WebCrypto baca/tulis teks, QR code, berkas .lontar, dan backup sesi JSON.',
    android: 'Tanpa login akun. Android EncryptedSharedPreferences + kunci biometrik & backup sesi JSON.',
  },
  {
    aspect: 'Akses berkas & pemakaian token',
    cli: 'Hemat token: tool terarah (baris, repo outline, grep, .docx/.pdf) dan indeks SQLite.',
    web: 'Unggah manual teks/kode, .docx (murni browser), PDF, atau gambar (konfirmasi > 16.000 kar + /compact).',
    android: 'Lampirkan teks/kode, .docx, gambar, atau PDF (<=4 hal visual) + konfirmasi > 16.000 kar & /compact.',
  },
  {
    aspect: 'Dukungan provider & jaringan',
    cli: 'Semua 10 provider bawaan + custom endpoint + Ollama lokal bebas CORS.',
    web: 'Semua endpoint browser-CORS (DeepSeek & Ollama HTTP ditahan browser, tapi tetap ikut sinkronisasi).',
    android: 'Native OkHttp: mendukung seluruh built-in termasuk DeepSeek & endpoint kustom bebas CORS.',
  },
  {
    aspect: 'Streaming & keandalan jaringan',
    cli: 'SSE streaming real-time, filter <think>, auto-failover & 12 bahasa.',
    web: 'SSE streaming real-time, filter <think>, auto-failover provider CORS-ready, /models live & 12 bahasa.',
    android: 'OkHttp SSE streaming real-time, auto-failover seluruh provider impor (termasuk DeepSeek), /models & 12 bahasa.',
  },
  {
    aspect: 'Batasan utama',
    cli: 'Antarmuka TUI/CLI menuntut familiaritas dasar menggunakan terminal.',
    web: 'Perlu unggah berkas berulang jika konteks berbeda; tanpa eksekusi shell lokal.',
    android: 'Import-only tanpa input API key/endpoint manual, ekspor QR, atau mode Build/Plan/Study.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Apakah Lontar butuh Node.js atau Python agar berjalan?',
    a: 'Tidak. Lontar CLI dikompilasi menjadi satu executable Rust statis untuk Linux, macOS, dan Windows. Dukungan pemrosesan media hanya memanfaatkan ffmpeg apabila tersedia di sistem.',
  },
  {
    q: 'Bagaimana cara memindahkan API key antar CLI, Web, dan Android tanpa login?',
    a: 'Buat QR Code ringkas (lontar1z.) atau berkas .lontar memakai PIN di Lontar CLI (/qr atau lontar config export --qr) maupun Lontar Web (tab Sinkronisasi -> Buat QR & Salin), lalu pindai QR portrait dari Lontar Android.',
  },
  {
    q: 'Bagaimana cara menyambungkan provider kustom seperti Hugging Face?',
    a: 'Jalankan /custom huggingface https://router.huggingface.co/v1 di dalam TUI atau tambahkan di tab Endpoint Kustom pada Lontar Web. Pengaturan tersebut ikut terbawa di dalam paket lontar1. ke Android.',
  },
  {
    q: 'Mengapa tidak dibuat versi aplikasi desktop GUI terpisah?',
    a: 'Ekosistem Lontar dipusatkan pada tiga versi (CLI di terminal desktop, Web di browser, dan Android di ponsel) dengan satu protokol pertukaran kunci lontar1. agar ringkas dirawat dan dipakai lintas perangkat.',
  },
];

export const HORIZONTAL_WORKFLOW_CARDS = [
  {
    step: '01',
    tag: 'CLI & Terminal',
    title: 'Tool Lokal dengan HITL Diff Guard',
    body: 'Menyunting berkas secara bedah lewat edit_file multi-hunk, memindai repositori lewat repo_outline & grep_search yang menghormati .gitignore, serta meninjau diff sebelum menulis ke disk.',
    metric: '12+ tool · /undo snapshot',
  },
  {
    step: '02',
    tag: 'Keandalan',
    title: 'Auto-Failover & SSE Streaming',
    body: 'Jawaban mengalir token demi token dengan pemisahan otomatis blok <think>. Jika provider terkena limit 429 atau kuota habis, permintaan pindah mulus ke penyedia cadangan.',
    metric: '10 provider + endpoint kustom',
  },
  {
    step: '03',
    tag: 'Dokumen Lokal',
    title: 'Pembaca .docx, PDF & Grounding SQLite',
    body: 'CLI mengindeks PDF, kode, dan DOCX langsung ke SQLite BM25. Di Web, file .docx dibaca murni oleh browser memakai DecompressionStream tanpa mengirim file mentah ke server perantara.',
    metric: 'Zero proxy server',
  },
  {
    step: '04',
    tag: 'Sinkronisasi',
    title: 'Brankas Offline lontar1. Ber-PIN',
    body: 'Kunci API dan custom endpoint dienkripsi PBKDF2-HMAC-SHA256 (210.000 iterasi) + AES-256-GCM sehingga aman dipindahkan dari CLI ke Web maupun Android tanpa perlu login akun cloud.',
    metric: 'Enkripsi end-to-end lokal',
  },
  {
    step: '05',
    tag: 'Web Direct',
    title: 'Ruang Kerja Browser Tanpa Server',
    body: 'Berjalan sebagai aplikasi statis React + Vite + CrootJS. Mendukung /models live discovery, peringkasan /compact, 12 bahasa, serta konfirmasi pemakaian token untuk lampiran > 16.000 karakter.',
    metric: '12 bahasa · mode Build/Plan/Study',
  },
  {
    step: '06',
    tag: 'Mobile Native',
    title: 'Android Import-Only + Pindai QR Portrait & Biometrik',
    body: 'Impor kredensial dari CLI/Web lewat kamera QR portrait (lontar1z.) atau berkas .lontar menuju EncryptedSharedPreferences, lengkap dengan kunci biometrik, Voice/TTS, kartu kode, Share Target, dan cadangan sesi JSON.',
    metric: 'Android minSdk 26 · Jetpack Biometric & ZXing',
  },
];

export const FALLBACK_ASSETS = [
  {
    osLabel: 'Linux (x86_64)',
    name: 'lontar-linux-x86_64.tar.gz',
    size: 5539094,
    downloadUrl: `${RELEASES_PAGE}`,
    shaUrl: null,
  },
  {
    osLabel: 'macOS Apple Silicon (arm64)',
    name: 'lontar-macos-arm64.tar.gz',
    size: 4960637,
    downloadUrl: `${RELEASES_PAGE}`,
    shaUrl: null,
  },
  {
    osLabel: 'macOS Intel (x86_64)',
    name: 'lontar-macos-x86_64.tar.gz',
    size: 5205841,
    downloadUrl: `${RELEASES_PAGE}`,
    shaUrl: null,
  },
  {
    osLabel: 'Windows (x86_64)',
    name: 'lontar-windows-x86_64.zip',
    size: 4913736,
    downloadUrl: `${RELEASES_PAGE}`,
    shaUrl: null,
  },
];

export const FALLBACK_MOBILE_ASSETS = [
  {
    osLabel: 'Android APK (Siap Pasang)',
    name: 'lontar-v4.2.apk',
    size: 8178892,
    downloadUrl: `${MOBILE_RELEASES_PAGE}`,
    shaUrl: null,
  },
];
