# Lontar Landing Page Design System ("Naskah Lontar Siang")

## Design Read
Reading this as: Open-source local-first AI agent ecosystem showcase (Rust CLI, CrootJS Web Console, Kotlin Android) for Indonesian students, developers, and engineers, in a **Naskah Lontar Siang** (Nusantara palm-leaf archival editorial + interactive empirical workbench) style, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

## Identity & Motif
- **Subject:** Traditional Nusantara *lontar* (*rontal*) palm-leaf manuscripts bound between smoked teakwood covers (*kropak*) through punched cord holes (*tali pengikat*), inscribed with a *pengutik* stylus and rubbed with charred candlenut ink (*tinta jelaga kemiri*).
- **Recurring Identity Motif:** Horizontal bound manuscript leaves (*bilah lontar*) pierced by left/right binding holes and connected along a continuous vertical cord spine that tracks scroll progress.
- **Zero Slop Constraints:** No eyebrow pill above H1, no fake terminal windows, no bento-grid mosaics, no identical copy-paste card rows, no decorative emoji, no em dashes, no fabricated metrics, no endless pulsing loops, and no clone styling from other products.

## Color System (Verified WCAG AA via contrast-check.py)
Maximum 3 core colors + 1 deliberate accent per theme.

### Light Theme: Naskah Lontar Siang (Default)
| Token | Hex | Role | Verified Ratio |
|---|---|---|---|
| `--canvas` | `#F3E9D6` | Sun-dried palm leaf page canvas | Base |
| `--surface` | `#FAF4E8` | Elevated palm leaf surface | Base |
| `--sunken` | `#E7D9BE` | Folded recess / table header tint | Base |
| `--ink` | `#19120B` | Primary charred candlenut soot ink | 15.39:1 on `#F3E9D6` |
| `--ink-2` | `#4A3A2B` | Secondary editorial body ink | 9.03:1 on `#F3E9D6` |
| `--muted` | `#614F3D` | Margin annotations & footnotes | 6.47:1 on `#F3E9D6` |
| `--teak` | `#20160E` | Inverted smoked teakwood workbench (`--teak-surface: #302217`) | 13.14:1 with `#F5ECE0`, 5.98:1 with `#E58B5B` |
| `--accent` | `#8E3B1F` | Deliberate oxidized jati-terracotta accent | 6.24:1 on `#F3E9D6`, 6.86:1 with `#FAF4E8` |
| `--border-ui` | `#7A654D` | Interactive control boundaries (WCAG 1.4.11) | 4.59:1 on `#F3E9D6` |
| `--positive` | `#1B5E42` | Verified pass / live status text | 6.40:1 on `#F3E9D6` |

### Dark Theme: Jelaga Kemiri (Full Working Toggle)
| Token | Hex | Role | Verified Ratio |
|---|---|---|---|
| `--canvas` | `#140F0A` | Charred soot & smoked teak canvas | Base |
| `--surface` | `#1E1710` | Dark kropak surface | Base |
| `--sunken` | `#281F16` | Recessed shelf | Base |
| `--ink` | `#F3E9D6` | Illuminated palm parchment ink | 15.82:1 on `#140F0A` |
| `--ink-2` | `#D4C4AA` | Secondary parchment ink | 11.13:1 on `#140F0A` |
| `--muted` | `#B19E83` | Margin annotations | 7.34:1 on `#140F0A`, 6.82:1 on `#1E1710` |
| `--teak` | `#EFE2CB` | Inverted sunlit parchment workbench | 14.49:1 with `#19120B` |
| `--accent` | `#E08354` | Deliberate warm copper accent | 6.84:1 on `#140F0A`, 6.36:1 on `#1E1710` |
| `--border-ui` | `#87735B` | Interactive control boundaries (WCAG 1.4.11) | 4.20:1 on `#140F0A` |
| `--positive` | `#7AD0A8` | Verified pass / live status text | 10.35:1 on `#140F0A` |

## Typography
- **Display Serif:** `Fraunces` (400, 600, 700 + 400/600 italic, bundled locally via `@fontsource/fraunces`). Reason: soft optical ink-traps evoke carved script without corporate coldness.
- **Body & Interface Sans:** `Plus Jakarta Sans` (400, 500, 600, 700, bundled locally via `@fontsource/plus-jakarta-sans`). Reason: crafted by Indonesian foundry Tokotype, giving authentic Nusantara craft and crisp Bahasa Indonesia readability.
- **Monospace (restricted strictly to commands, paths, and `lontar1z.` payloads):** `IBM Plex Mono` (400, 500, bundled locally via `@fontsource/ibm-plex-mono`). Never used for section headings or uppercase eyebrows.

## Geometry & Elevation
- **Radius hierarchy (R-11):** `3px` for manuscript leaf plates and containers, `2px` for code slabs and spec inputs, `999px` exclusively for primary pill CTAs and theme toggle control.
- **Elevation (R-12):** Mostly flat ink-on-leaf hairline framing (`1px solid`), reserving warm grounded shadows strictly for the stacked hero *Cakepan* leaves (to convey physical paper layering) and the legal dialog modal.
- **Glassmorphism & Glow (R-10, R-13):** Zero backdrop blur and zero decorative glows; solid tactile material surfaces throughout.

## Motion Choreography (`MOTION 3`)
- **Orchestrated hero entrance:** Single staggered *Cakepan* unfurl on mount (transform + opacity only).
- **Scroll-linked storytelling (GSAP ScrollTrigger):** Binding cord SVG draw along the architecture monograph and subtle leaf separation on scroll.
- **Interactive state motion (Motion):** Leaf selection transitions, live 10x slow-motion startup latency race, failover routing state updates, and QR payload scaling visualization.
- **Accessibility:** Wrapped in `<MotionConfig reducedMotion="user">` and guarded by `prefers-reduced-motion: reduce`; zero infinite loops longer than 5 seconds.

## Section Rhythm (`RHYTHM 3`)
1. Quiet Archival Masthead (solid 64px header, 4 real links, working light/dark toggle, mobile labelled `Menu` drawer).
2. Asymmetric Hero + Interactive 3-Leaf **Cakepan Lontar** centerpiece.
3. Full-Bleed Inverted Teakwood **Empirical Proof Workbench** (3 real interactive Q1 experiments: Startup/RSS race, 429 Failover + 32k Guard simulator, `lontar1z.` QR compression scaler).
4. Scroll-Etched **Architecture Monograph** (4 steps with vertical binding cord + sticky schematic SVG).
5. **Ecosystem Specification Ledger** (honest desktop ledger / mobile tabbed view comparing CLI, Web, Android).
6. **Monumental Zero-Server Statement** (single giant carved `0` + 3 verifiable privacy/audit facts + 173 test proof).
7. **Install & Live Releases Utility Hub** (tabbed copyable commands via CrootJS toast + live GitHub Releases API via CrootJS with explicit loading/error/retry states + 4 product-specific FAQs).
8. **2-Zone Archival Colophon Footer** (closing call-to-action strip + compact 2-zone attribution and links).
