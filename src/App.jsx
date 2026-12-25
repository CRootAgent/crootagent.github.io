import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import IntroCurtain from './components/IntroCurtain';
import Navbar from './components/Navbar';
import SectionRail from './components/SectionRail';
import HeroCakepan from './components/HeroCakepan';
import BenchmarkStage from './components/BenchmarkStage';
import ManuscriptWalkthrough from './components/ManuscriptWalkthrough';
import PlatformLedger from './components/PlatformLedger';
import PrivacyMonolith from './components/PrivacyMonolith';
import InstallHub from './components/InstallHub';
import Footer from './components/Footer';
import { EASE_OUT } from './components/Reveal';
import { API_LATEST_RELEASE, API_MOBILE_RELEASE } from './data/lontar';
import { crootGetJSON, crootIsMobile, crootToast } from './lib/croot';
import { detectUserOS } from './lib/platform';
import { initSmoothScroll, setScrollLocked, smoothScrollTo } from './lib/smoothScroll';

const LegalModal = lazy(() => import('./components/LegalModal'));

const OBSERVED_SECTIONS = ['top', 'uji', 'arsitektur', 'ekosistem', 'privasi', 'pasang'];

const INITIAL_RELEASE = {
  status: 'loading',
  tagName: 'v4.2',
  dateLabel: 'Desember 2026',
  assets: [],
  message: '',
};

function formatReleaseDate(rawDate) {
  return rawDate
    ? new Date(rawDate).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Desember 2026';
}

export default function App() {
  const [userOS, setUserOS] = useState(() => detectUserOS(false));
  const [releaseState, setReleaseState] = useState(INITIAL_RELEASE);
  const [mobileReleaseState, setMobileReleaseState] = useState(INITIAL_RELEASE);
  const [liveNotice, setLiveNotice] = useState('');
  const [legalModal, setLegalModal] = useState({ open: false, tab: 'privacy' });
  const [introOpen, setIntroOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('top');
  const reduced = useReducedMotion();

  // Initialize Lenis inertial smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  // Lock page smooth scroll while IntroCurtain or LegalModal is open
  useEffect(() => {
    setScrollLocked(introOpen || legalModal.open);
  }, [introOpen, legalModal.open]);

  // Track active section in viewport for Navbar underline & right archival SectionRail
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleReplayIntro = useCallback(() => {
    smoothScrollTo(0, 0);
    setIntroOpen(true);
  }, []);

  // Detect client platform via CrootJS useragent module
  useEffect(() => {
    let active = true;
    crootIsMobile().then((mobileFlag) => {
      if (active) {
        setUserOS(detectUserOS(mobileFlag));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const fetchRelease = useCallback(async () => {
    setReleaseState((prev) => ({ ...prev, status: 'loading', message: '' }));
    setMobileReleaseState((prev) => ({ ...prev, status: 'loading', message: '' }));

    const [cliRes, mobRes] = await Promise.allSettled([
      crootGetJSON(API_LATEST_RELEASE),
      crootGetJSON(API_MOBILE_RELEASE),
    ]);

    if (cliRes.status === 'fulfilled') {
      const { status, data } = cliRes.value;
      if (status === 200 && data && Array.isArray(data.assets) && data.assets.length > 0) {
        setReleaseState({
          status: 'ready',
          tagName: data.tag_name || 'v4.2',
          dateLabel: formatReleaseDate(data.published_at || data.created_at),
          assets: data.assets,
          message: '',
        });
      } else {
        setReleaseState({
          status: 'error',
          tagName: 'v4.2',
          dateLabel: 'Desember 2026',
          assets: [],
          message:
            (data && data.message) || 'GitHub Releases API sedang terbatas atau tidak merespons.',
        });
      }
    } else {
      setReleaseState({
        status: 'error',
        tagName: 'v4.2',
        dateLabel: 'Desember 2026',
        assets: [],
        message: 'Gagal menghubungi GitHub Releases API.',
      });
    }

    if (mobRes.status === 'fulfilled') {
      const { status, data } = mobRes.value;
      if (status === 200 && data && Array.isArray(data.assets) && data.assets.length > 0) {
        setMobileReleaseState({
          status: 'ready',
          tagName: data.tag_name || 'v4.2',
          dateLabel: formatReleaseDate(data.published_at || data.created_at),
          assets: data.assets,
          message: '',
        });
      } else {
        setMobileReleaseState({
          status: 'error',
          tagName: 'v4.2',
          dateLabel: 'Desember 2026',
          assets: [],
          message: (data && data.message) || 'Rilis APK GitHub belum merespons.',
        });
      }
    } else {
      setMobileReleaseState({
        status: 'error',
        tagName: 'v4.2',
        dateLabel: 'Desember 2026',
        assets: [],
        message: 'Gagal mengambil rilis APK dari GitHub API.',
      });
    }
  }, []);

  useEffect(() => {
    fetchRelease();
  }, [fetchRelease]);

  const matchedAsset = useMemo(() => {
    if (userOS.isMobileApk) {
      const apkAssets = mobileReleaseState.assets || [];
      return (
        apkAssets.find((a) => a.name.endsWith('.apk') && !a.name.includes('unsigned')) ||
        apkAssets.find((a) => a.name.endsWith('.apk')) ||
        null
      );
    }
    if (!userOS.assetName || !releaseState.assets.length) return null;
    return releaseState.assets.find((a) => a.name === userOS.assetName) || null;
  }, [userOS.isMobileApk, userOS.assetName, mobileReleaseState.assets, releaseState.assets]);

  const handleCopyCommand = useCallback(async (text, successLabel) => {
    try {
      await navigator.clipboard.writeText(text);
      setLiveNotice(successLabel);
      await crootToast(successLabel, 'success');
      return true;
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        setLiveNotice(successLabel);
        await crootToast(successLabel, 'success');
        return true;
      } catch {
        setLiveNotice('Gagal menyalin otomatis. Salin perintah secara manual.');
        await crootToast('Salin perintah secara manual dari kotak kode.', 'error');
        return false;
      }
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IntroCurtain open={introOpen} onComplete={() => setIntroOpen(false)} />

      <a href="#main-content" className="skip-link">
        Lewati navigasi menuju konten utama
      </a>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveNotice}
      </div>

      <Navbar version={releaseState.tagName} activeSection={activeSection} />
      <SectionRail activeSection={activeSection} />

      <motion.main
        id="main-content"
        tabIndex={-1}
        initial={reduced ? false : { transform: 'scale(0.985)' }}
        animate={
          reduced || !introOpen
            ? { transform: 'scale(1)' }
            : { transform: 'scale(0.985)' }
        }
        transition={{ duration: 0.65, ease: EASE_OUT }}
        style={{ transformOrigin: 'center top' }}
      >
        <HeroCakepan
          userOS={userOS}
          matchedAsset={matchedAsset}
          introDone={!introOpen}
          onCopyCommand={handleCopyCommand}
        />

        <BenchmarkStage />

        <ManuscriptWalkthrough />

        <PlatformLedger />

        <PrivacyMonolith onOpenLegal={(tab) => setLegalModal({ open: true, tab: tab || 'privacy' })} />

        <InstallHub
          releaseState={releaseState}
          mobileReleaseState={mobileReleaseState}
          onRetryFetch={fetchRelease}
          onCopyCommand={handleCopyCommand}
        />
      </motion.main>

      <Footer
        version={releaseState.tagName}
        onOpenLegal={(tab) => setLegalModal({ open: true, tab: tab || 'privacy' })}
        onReplayIntro={handleReplayIntro}
      />

      <Suspense fallback={null}>
        <LegalModal
          open={legalModal.open}
          initialTab={legalModal.tab}
          onClose={() => setLegalModal((prev) => ({ ...prev, open: false }))}
        />
      </Suspense>
    </MotionConfig>
  );
}
