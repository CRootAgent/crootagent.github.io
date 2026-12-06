import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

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
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [customInput, setCustomInput] = useState(SCENARIOS[0].prompt);
  const [running, setRunning] = useState(!prefersReducedMotion);
  const [phase, setPhase] = useState(prefersReducedMotion ? 'done' : 'thinking');
  const [streamText, setStreamText] = useState(
    prefersReducedMotion ? SCENARIOS[0].response : ''
  );
  const [showThinking, setShowThinking] = useState(true);
  const [diffChoice, setDiffChoice] = useState('');

  const streamIntervalRef = useRef(null);
  const phaseTimeoutRef = useRef(null);
  const cycleTimeoutRef = useRef(null);
  const mountedRef = useRef(true);

  const activeScenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  const clearAllTimers = useCallback(() => {
    clearInterval(streamIntervalRef.current);
    clearTimeout(phaseTimeoutRef.current);
    clearTimeout(cycleTimeoutRef.current);
  }, []);

  const startScenarioPlay = useCallback(
    (scenarioObj, promptOverride, restDelayMs = 4600) => {
      clearAllTimers();
      setSelectedId(scenarioObj.id);
      setCustomInput(
        typeof promptOverride === 'string' ? promptOverride : scenarioObj.prompt
      );
      setDiffChoice('');

      if (prefersReducedMotion) {
        setShowThinking(true);
        setStreamText(scenarioObj.response);
        setRunning(false);
        setPhase('done');
        return;
      }

      setShowThinking(true);
      setStreamText('');
      setRunning(true);
      setPhase('thinking');

      phaseTimeoutRef.current = setTimeout(() => {
        if (!mountedRef.current) return;
        setPhase('streaming');

        const words = scenarioObj.response.split(' ');
        let idx = 0;

        streamIntervalRef.current = setInterval(() => {
          if (!mountedRef.current) return;
          idx += 1;
          if (idx >= words.length) {
            clearInterval(streamIntervalRef.current);
            setStreamText(scenarioObj.response);
            setRunning(false);
            setPhase('done');

            if (scenarioObj.diff) {
              phaseTimeoutRef.current = setTimeout(() => {
                if (mountedRef.current) setDiffChoice('accepted');
              }, 1100);
            }

            cycleTimeoutRef.current = setTimeout(() => {
              if (!mountedRef.current) return;
              const currentIdx = SCENARIOS.findIndex((s) => s.id === scenarioObj.id);
              const nextScenario = SCENARIOS[(currentIdx + 1) % SCENARIOS.length];
              startScenarioPlay(nextScenario, null, 4600);
            }, restDelayMs);
          } else {
            setStreamText(words.slice(0, idx).join(' '));
          }
        }, 95);
      }, 1550);
    },
    [clearAllTimers, prefersReducedMotion]
  );

  useEffect(() => {
    mountedRef.current = true;
    startScenarioPlay(SCENARIOS[0], null, 4600);
    return () => {
      mountedRef.current = false;
      clearAllTimers();
    };
  }, [clearAllTimers, startScenarioPlay]);

  const handleSubmitDemo = (e) => {
    e.preventDefault();
    const cleaned = customInput.trim();
    if (!cleaned) return;
    startScenarioPlay(activeScenario, cleaned, 6500);
  };

  return (
    <section id="demo" className="demo-section">
      <div className="container">
        <motion.div
          className="section-head demo-head"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Simulasi Otomatis</p>
          <h2>Alur kerja Lontar berjalan langkah demi langkah.</h2>
        </motion.div>

        <motion.div
          className="demo-shell"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="demo-top-bar">
            <div className="demo-presets" role="group" aria-label="Contoh skenario interaktif">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  className="cmd-pill"
                  aria-pressed={selectedId === sc.id}
                  onClick={() => startScenarioPlay(sc, null, 6500)}
                >
                  {sc.label}
                </button>
              ))}
            </div>
            <span className="demo-auto-status mono">
              {phase === 'thinking'
                ? 'Menalar...'
                : phase === 'streaming'
                  ? 'Mengalir...'
                  : 'Auto-putar pelan'}
            </span>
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
              {running ? 'Berjalan...' : 'Ulangi'}
            </button>
          </form>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeScenario.id}
              className="demo-output-card"
              aria-live="polite"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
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

              <AnimatePresence initial={false}>
                {showThinking && (
                  <motion.p
                    className="demo-thinking-box"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeScenario.thinking}
                  </motion.p>
                )}
              </AnimatePresence>

              <pre className="demo-stream-body">
                {phase === 'thinking' && !streamText
                  ? 'Membaca konteks dan memilih penyedia terbaik...'
                  : streamText}
                {phase !== 'done' && <span className="demo-cursor" aria-hidden="true" />}
              </pre>

              <AnimatePresence>
                {phase === 'done' && activeScenario.diff && (
                  <motion.div
                    className="demo-hitl-diff"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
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
                          className={`btn btn-ghost ${diffChoice === 'skipped' ? 'demo-btn-active' : ''}`}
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
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
