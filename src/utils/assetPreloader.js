import { IMAGES, GRAPHIC_DESIGNS_GALLERY, DAILY_UI_WORKS } from '../data/portfolioData';

let started = false;
let completed = false;
let currentPct = 0;
const listeners = new Set();

function notify() {
  listeners.forEach((cb) => cb({ progress: currentPct, loaded: completed }));
}

export function subscribePortfolioAssets(cb) {
  listeners.add(cb);
  cb({ progress: currentPct, loaded: completed });
  return () => listeners.delete(cb);
}

/**
 * Downloads and decodes all Hero, Case Study, Graphic Design, and Daily UI images into memory once.
 * Retries once transiently on flaky connections while reporting accurate loading progress %.
 */
export function startPortfolioAssetPreload() {
  if (started || typeof window === 'undefined') {
    if (typeof window === 'undefined') {
      completed = true;
      currentPct = 100;
    }
    return;
  }
  started = true;

  const urls = Array.from(
    new Set([
      IMAGES.heroPortrait,
      IMAGES.aboutPortrait,
      IMAGES.deshProjectCover,
      IMAGES.samsgecProjectCover,
      ...GRAPHIC_DESIGNS_GALLERY.map((g) => g.src),
      ...DAILY_UI_WORKS.map((d) => d.src),
    ])
  ).filter(Boolean);

  const retained = [];
  let loadedCount = 0;
  const total = Math.max(1, urls.length);

  const markOne = () => {
    loadedCount += 1;
    currentPct = Math.min(99, Math.round((loadedCount / total) * 100));
    notify();
  };

  const imgPromises = urls.map(
    (src) =>
      new Promise((resolve) => {
        let settled = false;
        let retried = false;

        const finish = () => {
          if (settled) return;
          settled = true;
          markOne();
          resolve();
        };

        // Bound per-image preload wait so slow networks or search crawlers never stall section mounting
        const perImageGuard = setTimeout(finish, 3200);

        const loadAttempt = (attemptSrc) => {
          const img = new Image();
          retained.push(img);

          const handleReady = () => {
            clearTimeout(perImageGuard);
            if (typeof img.decode === 'function') {
              img.decode().catch(() => {}).finally(finish);
            } else {
              finish();
            }
          };

          img.onload = handleReady;
          img.onerror = () => {
            if (!retried) {
              retried = true;
              setTimeout(() => loadAttempt(attemptSrc), 500);
              return;
            }
            clearTimeout(perImageGuard);
            finish();
          };
          img.src = attemptSrc;

          if (img.complete && img.naturalWidth > 0) {
            handleReady();
          }
        };

        loadAttempt(src);
      })
  );

  window.__preloadedPortfolioImages = retained;

  const fontsReady =
    typeof document !== 'undefined' && document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

  const maxPreloadGate = new Promise((resolve) => setTimeout(resolve, 3500));

  Promise.race([Promise.all([...imgPromises, fontsReady]), maxPreloadGate]).then(() => {
    completed = true;
    currentPct = 100;
    notify();
  });
}
