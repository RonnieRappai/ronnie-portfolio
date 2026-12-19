import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from './ThemeContext';
import { R_PATH, DOT_PATH } from './RRLogo';
import { SelectionBox } from './NudgePrimitives';

// Ensures loader shows strictly once per initial site entry (never again on Home nav clicks or remounts)
let introAlreadyShownInSession = false;

export function markIntroSkipped() {
  introAlreadyShownInSession = true;
}

export default function IntroSplash() {
  const { introDone, setIntroDone, assetsLoaded, assetProgress } = useTheme();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (introAlreadyShownInSession || introDone) return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [drawPct, setDrawPct] = useState(0);
  const [drawDone, setDrawDone] = useState(false);

  const overlayRef = useRef(null);
  const frameRef = useRef(null);
  const ghostLayerRef = useRef(null);
  const traceLayerRef = useRef(null);
  const fillLayerRef = useRef(null);
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (introAlreadyShownInSession || introDone) {
      introAlreadyShownInSession = true;
      setIntroDone(true);
      setVisible(false);
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [introDone, setIntroDone]);

  const finishSplash = () => {
    introAlreadyShownInSession = true;
    setVisible(false);
  };

  // Run RR. vector draw timeline once on initial visible mount
  useEffect(() => {
    if (!visible || introAlreadyShownInSession) return;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setIntroDone(true);
      finishSplash();
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tracePaths = traceLayerRef.current?.querySelectorAll('.loader-trace');
      if (!tracePaths?.length) return;

      const counter = { value: 0 };
      gsap.set(ghostLayerRef.current, { opacity: 1 });
      gsap.set(traceLayerRef.current, { opacity: 1 });
      gsap.set(tracePaths, { strokeDasharray: '32 68', strokeDashoffset: 0 });
      gsap.set(fillLayerRef.current, { opacity: 0, scale: 0.96 });
      gsap.set(frameRef.current, { scale: 0.9, opacity: 0, y: 18 });
      gsap.set(overlayRef.current, { opacity: 1, yPercent: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          setDrawPct(100);
          setDrawDone(true);
        },
      });

      tl.to(frameRef.current, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.42,
        ease: 'power3.out',
      })
        .to(
          '.loader-sticker',
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            stagger: 0.08,
            ease: 'back.out(1.6)',
          },
          '-=0.2'
        )
        .to(
          tracePaths,
          {
            strokeDashoffset: -100,
            duration: 1.45,
            ease: 'power2.inOut',
          },
          'draw'
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.45,
            ease: 'power2.inOut',
            onUpdate: () => setDrawPct(Math.round(counter.value)),
          },
          'draw'
        )
        .to(
          fillLayerRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.36,
            ease: 'power2.out',
          },
          'fill'
        )
        .to(
          [ghostLayerRef.current, traceLayerRef.current],
          {
            opacity: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          'fill+=0.06'
        );

      return () => {
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [visible, setIntroDone]);

  // Wait cleanly until BOTH draw completes AND all assets load; reflect real loading % if network waits
  useEffect(() => {
    if (!visible || !drawDone || !assetsLoaded || dismissedRef.current) return;
    dismissedRef.current = true;
    introAlreadyShownInSession = true;

    if (!overlayRef.current) {
      setIntroDone(true);
      finishSplash();
      return;
    }

    gsap.to(overlayRef.current, {
      yPercent: -5,
      opacity: 0,
      duration: 0.48,
      delay: 0.16,
      ease: 'power3.inOut',
      onStart: () => setIntroDone(true),
      onComplete: finishSplash,
    });
  }, [visible, drawDone, assetsLoaded, setIntroDone]);

  if (!visible || introAlreadyShownInSession) return null;

  const pct = drawDone ? (assetsLoaded ? 100 : assetProgress) : Math.min(drawPct, assetProgress);
  const statusLabel =
    assetsLoaded && drawDone
      ? '100% READY'
      : drawDone && !assetsLoaded
        ? `${String(pct).padStart(2, '0')}% LOADING`
        : `${String(pct).padStart(2, '0')}% READY`;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Ronnie Rappai portfolio"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white nudge-grid-canvas text-[#111212] px-4"
    >
      {/* Center Portfolio Selection Box Only */}
      <div ref={frameRef} className="relative">
        <div className="loader-sticker opacity-0 scale-90 absolute -left-8 -top-6 z-20 -rotate-[10deg] bg-[#A1DFC5] px-3 py-1 font-mono text-[11px] font-medium uppercase text-[#111212] sticky-note-shadow">
          PORTFOLIO
        </div>
        <div className="loader-sticker opacity-0 scale-90 absolute -right-6 -bottom-5 z-20 rotate-[8deg] bg-[#F5DDA1] px-3 py-1 font-mono text-[11px] font-medium uppercase text-[#111212] sticky-note-shadow whitespace-nowrap">
          {statusLabel}
        </div>

        <SelectionBox
          color="#36C5F0"
          strokeWidth={2}
          handleFill="#36C5F0"
          handleBorder="#111212"
          handleSize={12}
          className="bg-white/90 px-10 py-7 md:px-14 md:py-9"
        >
          <div className="relative w-[132px] md:w-[164px] aspect-[204/96]">
            <svg
              ref={ghostLayerRef}
              viewBox="0 0 204 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path d={R_PATH} fillRule="evenodd" stroke="#D3D5D9" strokeWidth="2.5" />
              <g transform="translate(83, 0)">
                <path d={R_PATH} fillRule="evenodd" stroke="#D3D5D9" strokeWidth="2.5" />
              </g>
              <path d={DOT_PATH} stroke="#D3D5D9" strokeWidth="2.5" />
            </svg>

            <svg
              ref={traceLayerRef}
              viewBox="0 0 204 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                className="loader-trace"
                d={R_PATH}
                pathLength={100}
                fillRule="evenodd"
                stroke="#111212"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g transform="translate(83, 0)">
                <path
                  className="loader-trace"
                  d={R_PATH}
                  pathLength={100}
                  fillRule="evenodd"
                  stroke="#111212"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <path
                className="loader-trace"
                d={DOT_PATH}
                pathLength={100}
                stroke="#ff4400"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <svg
              ref={fillLayerRef}
              viewBox="0 0 204 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-label="RR. Logo"
            >
              <path d={R_PATH} fill="#111212" fillRule="evenodd" />
              <g transform="translate(83, 0)">
                <path d={R_PATH} fill="#111212" fillRule="evenodd" />
              </g>
              <path d={DOT_PATH} fill="#ff4400" />
            </svg>
          </div>
        </SelectionBox>
      </div>
    </div>
  );
}
