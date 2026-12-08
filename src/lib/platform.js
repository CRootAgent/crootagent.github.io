export function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export function detectUserOS(mobileDetected = false) {
  const userAgent = window.navigator.userAgent.toLowerCase();
  const platform = window.navigator.platform ? window.navigator.platform.toLowerCase() : '';

  if (userAgent.includes('android')) {
    return {
      os: 'Android',
      arch: 'APK',
      assetName: 'lontar-v3.1.apk',
      isMobileApk: true,
      label: 'Unduh APK Android',
    };
  }

  if (mobileDetected) {
    return {
      os: 'Perangkat Seluler',
      arch: 'unknown',
      assetName: null,
      isMobileApk: false,
      label: 'Lihat Rilis CLI & Android APK',
    };
  }

  if (userAgent.includes('win') || platform.includes('win')) {
    return {
      os: 'Windows',
      arch: 'x86_64',
      assetName: 'lontar-windows-x86_64.zip',
      isMobileApk: false,
      label: 'Unduh Lontar untuk Windows (x86_64)',
    };
  }

  if (userAgent.includes('mac') || platform.includes('mac')) {
    const isArm =
      userAgent.includes('arm') ||
      userAgent.includes('apple') ||
      (navigator.userAgentData && navigator.userAgentData.architecture === 'arm');

    if (isArm) {
      return {
        os: 'macOS (Apple Silicon)',
        arch: 'arm64',
        assetName: 'lontar-macos-arm64.tar.gz',
        isMobileApk: false,
        label: 'Unduh Lontar untuk macOS arm64',
      };
    }

    return {
      os: 'macOS (Intel)',
      arch: 'x86_64',
      assetName: 'lontar-macos-x86_64.tar.gz',
      isMobileApk: false,
      label: 'Unduh Lontar untuk macOS Intel',
    };
  }

  if (userAgent.includes('linux') || platform.includes('linux')) {
    return {
      os: 'Linux',
      arch: 'x86_64',
      assetName: 'lontar-linux-x86_64.tar.gz',
      isMobileApk: false,
      label: 'Unduh Lontar untuk Linux x86_64',
    };
  }

  return {
    os: 'Desktop Lainnya',
    arch: 'x86_64',
    assetName: 'lontar-linux-x86_64.tar.gz',
    isMobileApk: false,
    label: 'Unduh Binary Rilis Terbaru',
  };
}

export function describeBinaryTarget(fileName) {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('-unsigned.apk')) return 'Android APK (Release Unsigned)';
  if (lower.endsWith('.apk')) return 'Android APK (Siap Pasang)';
  if (lower.includes('linux')) return 'Linux (x86_64)';
  if (lower.includes('macos-arm64')) return 'macOS Apple Silicon (arm64)';
  if (lower.includes('macos-x86_64')) return 'macOS Intel (x86_64)';
  if (lower.includes('windows')) return 'Windows (x86_64)';
  return 'Arsip Rilis';
}
