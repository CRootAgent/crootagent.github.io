import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Globals as SpringGlobals } from '@react-spring/web';
import Navbar from './components/Navbar';
import HeroStage from './components/HeroStage';
import InteractiveDemoSection from './components/InteractiveDemoSection';
import ArchitectureSection from './components/ArchitectureSection';
import HorizontalShowcaseSection from './components/HorizontalShowcaseSection';
import ComparisonSection from './components/ComparisonSection';
import ReleaseSection from './components/ReleaseSection';
import CommandReference from './components/CommandReference';
import Footer from './components/Footer';
import { API_LATEST_RELEASE, API_MOBILE_RELEASE } from './data/lontar';
import { crootGetJSON, crootIsMobile, crootToast } from './lib/croot';
import { detectUserOS } from './lib/platform';

const LegalModal = lazy(() => import('./components/LegalModal'));

const INITIAL_RELEASE = {
  status: 'loading',
  tagName: 'v3.1',
  dateLabel: '8 Desember 2026',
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
    : '8 Desember 2026';
}

export default function App() {
  const [userOS, setUserOS] = useState(() => detectUserOS(false));
  const [releaseState, setReleaseState] = useState(INITIAL_RELEASE);
  const [mobileReleaseState, setMobileReleaseState] = useState(INITIAL_RELEASE);
  const [liveNotice, setLiveNotice] = useState('');
  const [legalModal, setLegalModal] = useState({ open: false, tab: 'privacy' });

  // Sync @react-spring/web global reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncSpring = () => {
      SpringGlobals.assign({ skipAnimation: mq.matches });
    };
    syncSpring();
    mq.addEventListener('change', syncSpring);
    return () => mq.removeEventListener('change', syncSpring);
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
          tagName: data.tag_name || 'v3.1',
          dateLabel: formatReleaseDate(data.published_at || data.created_at),
          assets: data.assets,
          message: '',
        });
      } else {
        setReleaseState({
          status: 'error',
          tagName: 'v3.1',
          dateLabel: '8 Desember 2026',
          assets: [],
          message:
            (data && data.message) || 'API GitHub Releases tidak tersedia atau terkena batas laju.',
        });
      }
    } else {
      setReleaseState({
        status: 'error',
        tagName: 'v3.1',
        dateLabel: '8 Desember 2026',
        assets: [],
        message: 'Gagal menghubungi GitHub Releases API.',
      });
    }

    if (mobRes.status === 'fulfilled') {
      const { status, data } = mobRes.value;
      if (status === 200 && data && Array.isArray(data.assets) && data.assets.length > 0) {
        setMobileReleaseState({
          status: 'ready',
          tagName: data.tag_name || 'v3.1',
          dateLabel: formatReleaseDate(data.published_at || data.created_at),
          assets: data.assets,
          message: '',
        });
      } else {
        setMobileReleaseState({
          status: 'error',
          tagName: 'v3.1',
          dateLabel: '8 Desember 2026',
          assets: [],
          message:
            (data && data.message) || 'Rilis APK GitHub belum merespons.',
        });
      }
    } else {
      setMobileReleaseState({
        status: 'error',
        tagName: 'v3.1',
        dateLabel: '8 Desember 2026',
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
      <a href="#main-content" className="skip-link">
        Lewati navigasi menuju konten utama
      </a>

      <div className="sr-only" aria-live="polite">
        {liveNotice}
      </div>

      <Navbar version={releaseState.tagName} />

      <main id="main-content">
        <HeroStage
          userOS={userOS}
          release={releaseState}
          matchedAsset={matchedAsset}
          onCopyCommand={handleCopyCommand}
        />

        <InteractiveDemoSection />

        <ArchitectureSection />

        <HorizontalShowcaseSection />

        <ComparisonSection />

        <ReleaseSection
          releaseState={releaseState}
          mobileReleaseState={mobileReleaseState}
          onRetryFetch={fetchRelease}
          onCopyCommand={handleCopyCommand}
        />

        <CommandReference onCopyCommand={handleCopyCommand} />
      </main>

      <Footer onOpenLegal={(tab) => setLegalModal({ open: true, tab: tab || 'privacy' })} />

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
