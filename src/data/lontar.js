export const GITHUB_REPO = 'CRootAgent/crootagent';
export const API_LATEST_RELEASE = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const RELEASES_PAGE = `https://github.com/${GITHUB_REPO}/releases/latest`;
export const REPO_PAGE = `https://github.com/${GITHUB_REPO}`;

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
      { kind: 'plain', text: 'tool run_command cargo test        [65 passed] keluar 0' },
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
      { kind: 'accent', text: '> @[docs/spesifikasi.pdf] Buat PRD & daftar tugas v0.2' },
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

export const FAQ_ITEMS = [
  {
    q: 'Apakah Lontar butuh Node.js atau Python agar berjalan?',
    a: 'Tidak. Lontar dikompilasi menjadi satu executable Rust statis untuk Linux, macOS, dan Windows. Dukungan pemrosesan media (ekstrak frame atau audio) hanya memanfaatkan ffmpeg apabila tersedia di sistem.',
  },
  {
    q: 'Bagaimana cara menyambungkan provider kustom seperti Hugging Face?',
    a: 'Jalankan /custom huggingface https://router.huggingface.co/v1 di dalam TUI atau cek /guide url terlebih dahulu agar URL mengarah ke endpoint API OpenAI-compatible, bukan halaman web.',
  },
  {
    q: 'Mengapa halaman ini tetap memakai CrootJS bersama React?',
    a: 'Modul API (getJSON), deteksi perangkat (isMobile), dan toast (toastSuccess) di halaman ini tetap memuat CrootJS v0.0.28 secara langsung melalui ES module CDN untuk menjaga kompatibilitas standar proyek CRootAgent.',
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
