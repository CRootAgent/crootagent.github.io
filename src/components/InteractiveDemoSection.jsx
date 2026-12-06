import { useEffect, useRef, useState } from 'react';

const WEB_APP_URL = 'https://crootagent.github.io/lontar/';

const SCENARIOS = [
  {
    id: 'docx',
    label: 'Bedah spec.docx',
    mode: 'Study',
    provider: 'gemini-3.5-flash-lite [gemini]',
    failover: null,
    prompt: '@spec.docx jelaskan arsitektur sinkronisasi dan bagian keamanannya.',
    thinking:
      'Membaca word/document.xml dari spec.docx (42 KB). Menemukan skema PBKDF2-HMAC-SHA256 120.000 iterasi, AES-256-GCM, serta isolasi EncryptedSharedPreferences Android.',
    response:
      'Ringkasan kontrak teknis dari spec.docx:\n\n1. Ekspor `lontar1.` mengenkripsi konfigurasi lokal memakai AES-256-GCM + PBKDF2 (120.000 iterasi).\n2. Di Android, penyimpanan plaintext dibersihkan otomatis sebelum kunci masuk ke MasterKey Keystore.\n3. Lampiran dokumen diekstrak lokal sebelum dikirim lewat HTTPS ke provider aktif.',
    diff: null,
  },
  {
    id: 'failover',
    label: 'Failover Limit 429',
    mode: 'Build',
    provider: 'gemini-2.5-flash [gemini]',
    failover: 'Failover otomatis: groq (429 rate limit) -> gemini',
    prompt: 'Perbaiki timeout streaming SSE dan tambah test failover provider.',
    thinking:
      'Groq mengembalikan HTTP 429. Meneruskan riwayat yang sudah disanitasi ke kandidat aktif berikutnya (gemini) tanpa memutus stream.',
    response:
      'Handler failover diperbarui di `src/router.rs`: HTTP 429 dan 503 memicu fallback otomatis ke penyedia aktif berikutnya dengan mempertahankan prompt asli.',
    diff: {
      file: 'src/router.rs',
      removed: '- if status == 500 { retry_next_provider()?; }',
      added: '+ if matches!(status, 408 | 429 | 500..=599) { retry_next_provider()?; }',
    },
  },
  {
    id: 'plan',
    label: 'Plan Skema DB',
    mode: 'Plan',
    provider: 'llama-3.3-70b-versatile [groq]',
    failover: null,
    prompt: 'Susun rencana migrasi indeks SQLite agar pencarian dokumen tetap cepat.',
    thinking:
      'Mode Plan aktif (hanya baca workspace). Mengukur struktur tabel chunks dan kebutuhan indeks FTS5.',
    response:
      'Rencana migrasi aman:\n- Tambah kolom `content_hash` + indeks komposit `(doc_id, chunk_index)`.\n- Gunakan FTS5 virtual table dengan trigger insert/delete lokal.\n- Jalankan `VACUUM` dan cek ukuran sebelum commit.',
    diff: null,
  },
];

export default function InteractiveDemoSection() {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [customInput, setCustomInput] = useState(SCENARIOS[0].prompt);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('done'); // 'idle' | 'streaming' | 'done'
  const [streamText, setStreamText] = useState(SCENARIOS[0].response);
  const [showThinking, setShowThinking] = useState(false);
  const [diffChoice, setDiffChoice] = useState(''); // '' | 'accepted' | 'skipped'
  const timerRef = useRef(null);

  const activeScenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  useEffect(() => () => clearInterval(timerRef.current), []);

  const runSimulation = (scenarioObj, promptOverride) => {
    clearInterval(timerRef.current);
    setSelectedId(scenarioObj.id);
    if (typeof promptOverride === 'string') {
      setCustomInput(promptOverride);
    } else {
      setCustomInput(scenarioObj.prompt);
    }
    setDiffChoice('');
    setShowThinking(false);
    setStreamText('');
    setRunning(true);
    setPhase('streaming');

    const words = scenarioObj.response.split(' ');
    let idx = 0;
    timerRef.current = setInterval(() => {
      idx += 3;
      if (idx >= words.length) {
        setStreamText(scenarioObj.response);
        setRunning(false);
        setPhase('done');
        clearInterval(timerRef.current);
      } else {
        setStreamText(words.slice(0, idx).join(' '));
      }
    }, 35);
  };

  const handleSubmitDemo = (e) => {
    e.preventDefault();
    const cleaned = customInput.trim();
    if (!cleaned) return;
    runSimulation(activeScenario, cleaned);
  };

  return (
    <section id="demo" className="demo-section">
      <div className="container">
        <div className="section-head demo-head">
          <div className="section-head-row">
            <div>
              <p className="eyebrow">Demo Interaktif</p>
              <h2>Coba alur kerja Lontar sebelum memasang atau membuka Web.</h2>
            </div>
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Buka Lontar Web
            </a>
          </div>
        </div>

        <div className="demo-shell">
          <div className="demo-presets" role="group" aria-label="Contoh skenario interaktif">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className="cmd-pill"
                aria-pressed={selectedId === sc.id}
                onClick={() => runSimulation(sc)}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <form className="demo-prompt-bar" onSubmit={handleSubmitDemo}>
            <label htmlFor="demo-prompt-input" className="sr-only">
              Uji prompt simulasi Lontar
            </label>
            <input
              id="demo-prompt-input"
              type="text"
              className="demo-input"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Ketik perintah atau pilih skenario di atas..."
            />
            <button type="submit" className="btn btn-primary demo-run-btn" disabled={running}>
              {running ? 'Memproses...' : 'Jalankan'}
            </button>
          </form>

          <div className="demo-output-card" aria-live="polite">
            <div className="demo-output-meta">
              <span className="demo-badge">{activeScenario.mode}</span>
              <span className="demo-provider mono-text">{activeScenario.provider}</span>
              {activeScenario.failover && (
                <span className="demo-failover">{activeScenario.failover}</span>
              )}
            </div>

            <button
              type="button"
              className="demo-thinking-toggle"
              aria-expanded={showThinking}
              onClick={() => setShowThinking((v) => !v)}
            >
              {showThinking ? 'Sembunyikan Proses Berpikir ▾' : 'Lihat Proses Berpikir ▸'}
            </button>

            {showThinking && (
              <p className="demo-thinking-box">{activeScenario.thinking}</p>
            )}

            <pre className="demo-stream-body">
              {streamText}
              {phase === 'streaming' && <span className="demo-cursor" aria-hidden="true" />}
            </pre>

            {phase === 'done' && activeScenario.diff && (
              <div className="demo-hitl-diff">
                <div className="demo-hitl-head">
                  <span className="mono-text">HITL Konfirmasi: {activeScenario.diff.file}</span>
                  <div className="demo-hitl-actions">
                    <button
                      type="button"
                      className={`btn btn-ghost ${diffChoice === 'accepted' ? 'demo-btn-active' : ''}`}
                      onClick={() => setDiffChoice('accepted')}
                    >
                      {diffChoice === 'accepted' ? 'Disetujui' : 'Setujui Diff'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => setDiffChoice('skipped')}
                    >
                      {diffChoice === 'skipped' ? 'Dilewati' : 'Lewati'}
                    </button>
                  </div>
                </div>
                <pre className="demo-diff-code">
                  <span className="diff-del">{activeScenario.diff.removed}</span>
                  {'\n'}
                  <span className="diff-add">{activeScenario.diff.added}</span>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
