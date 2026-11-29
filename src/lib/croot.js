// CrootJS Runtime Bridge (crootjs/lib@0.0.28 via CDN ES modules)
// Uses native browser dynamic ESM import with @vite-ignore so Vite preserves live CrootJS modules.

const CROOT_BASE = 'https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.28';

let apiPromise = null;
let uaPromise = null;
let toastPromise = null;

async function loadApiModule() {
  if (!apiPromise) {
    apiPromise = import(/* @vite-ignore */ `${CROOT_BASE}/api.min.js`).catch(() => null);
  }
  return apiPromise;
}

async function loadUserAgentModule() {
  if (!uaPromise) {
    uaPromise = import(/* @vite-ignore */ `${CROOT_BASE}/useragent.min.js`).catch(() => null);
  }
  return uaPromise;
}

async function loadToastModule() {
  if (!toastPromise) {
    toastPromise = import(/* @vite-ignore */ `${CROOT_BASE}/toast.min.js`).catch(() => null);
  }
  return toastPromise;
}

/**
 * Fetch JSON using CrootJS `api.min.js` `getJSON`, falling back cleanly if CDN is unreachable offline.
 */
export async function crootGetJSON(url) {
  const mod = await loadApiModule();
  if (mod && typeof mod.getJSON === 'function') {
    return mod.getJSON(url);
  }
  const res = await fetch(url);
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  return { status: res.status, data };
}

/**
 * Detect mobile browser using CrootJS `useragent.min.js` `isMobile`.
 */
export async function crootIsMobile() {
  const mod = await loadUserAgentModule();
  if (mod && typeof mod.isMobile === 'function') {
    return Boolean(mod.isMobile());
  }
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

/**
 * Display toast notification through CrootJS `toast.min.js`.
 */
export async function crootToast(message, kind = 'success') {
  const mod = await loadToastModule();
  if (mod) {
    if (kind === 'error' && typeof mod.toastError === 'function') {
      mod.toastError(message);
      return true;
    }
    if (typeof mod.toastSuccess === 'function') {
      mod.toastSuccess(message);
      return true;
    }
  }
  return false;
}
