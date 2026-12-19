import { createContext, useContext, useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { startPortfolioAssetPreload, subscribePortfolioAssets } from '../utils/assetPreloader';
import { markIntroSkipped } from './IntroSplash';
import BookSessionModal from './BookSessionModal';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [cursorInverted, setCursorInverted] = useState(false);
  const [introReplayKey, setIntroReplayKey] = useState(0);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [assetProgress, setAssetProgress] = useState(0);
  const [sessionModalOpen, setSessionModalOpen] = useState(false);
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const cursorRef = useRef(null);

  useEffect(() => {
    const unsub = subscribePortfolioAssets(({ progress, loaded }) => {
      setAssetProgress(progress);
      setAssetsLoaded(loaded);
    });
    startPortfolioAssetPreload();
    return unsub;
  }, []);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el || !cursorEnabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.16, ease: 'power3.out' });

    const onMove = (e) => {
      el.style.opacity = '1';
      xTo(e.clientX + 10);
      yTo(e.clientY + 10);
      const target = e.target instanceof Element ? e.target : null;
      const onDark = Boolean(target?.closest('[data-cursor-invert="true"]'));
      setCursorInverted(onDark);
    };

    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorEnabled]);

  const skipIntro = () => {
    markIntroSkipped();
    setIntroDone(true);
  };

  const replayIntro = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setIntroDone(false);
    setIntroReplayKey((k) => k + 1);
  };

  return (
    <ThemeContext.Provider
      value={{
        cursorEnabled,
        setCursorEnabled,
        introReplayKey,
        replayIntro,
        skipIntro,
        introDone,
        setIntroDone,
        assetsLoaded,
        assetProgress,
        sessionModalOpen,
        openSessionModal: () => setSessionModalOpen(true),
        closeSessionModal: () => setSessionModalOpen(false),
      }}
    >
      {children}
      <BookSessionModal
        open={sessionModalOpen}
        onClose={() => setSessionModalOpen(false)}
      />
      {cursorEnabled && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:flex flex-col items-start opacity-0"
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-colors duration-150 ${
              cursorInverted ? 'bg-white' : 'bg-[#111212]'
            }`}
          />
          <span
            className={`ml-2 -mt-0.5 rounded-full rounded-tl-[4px] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-tight transition-colors duration-150 shadow-sm ${
              cursorInverted
                ? 'bg-white text-[#111212]'
                : 'bg-[#111212] text-white'
            }`}
          >
            YOU
          </span>
        </div>
      )}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      cursorEnabled: true,
      setCursorEnabled: () => {},
      introReplayKey: 0,
      replayIntro: () => {},
      introDone: true,
      setIntroDone: () => {},
      assetsLoaded: true,
      assetProgress: 100,
      sessionModalOpen: false,
      openSessionModal: () => {},
      closeSessionModal: () => {},
    };
  }
  return ctx;
}
