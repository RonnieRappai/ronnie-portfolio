import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import { SelectionBox, HandUnderline } from './NudgePrimitives';
import { DAILY_UI_WORKS, GRAPHIC_DESIGNS_GALLERY } from '../data/portfolioData';

// 9 items arranged in a radial tunnel matching TunnelHero Z-depth & golden-angle spiral
const TUNNEL_ITEMS = [
  { ...DAILY_UI_WORKS[0], tag: '01 · JUICIFY APP' },
  { ...DAILY_UI_WORKS[1], tag: '02 · JUICIFY WEB' },
  { ...DAILY_UI_WORKS[2], tag: '03 · PAYMENT UI' },
  { ...DAILY_UI_WORKS[3], tag: '04 · CHECKOUT FLOW' },
  { ...DAILY_UI_WORKS[4], tag: '05 · EDITORIAL WEB' },
  { ...GRAPHIC_DESIGNS_GALLERY[7], tag: '06 · JUICIFY CARDS' },
  { ...DAILY_UI_WORKS[0], title: 'Drink Flow Study', tag: '07 · MOBILE UI' },
  { ...DAILY_UI_WORKS[2], title: 'Checkout Card States', tag: '08 · FINTECH UI' },
  { ...DAILY_UI_WORKS[3], title: 'Cart Summary Study', tag: '09 · PRODUCT UI' },
];

const SPIRAL_ANGLES = [18, 125, 225, 315, 55, 165, 265, 355, 95];
const TILTS = [3, -5, 7, -9, 10, -3, 5, -7, 8];

export default function DailyUiTunnelSection({ onOpenLightbox }) {
  const stageRef = useRef(null);
  const cardsRef = useRef([]);
  const ringsRef = useRef([]);
  const centerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [scrollFactor, setScrollFactor] = useState(0);

  useEffect(() => {
    const mm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mm.matches) return;

    let rafId;
    const start = performance.now();

    const loop = (now) => {
      const elapsed = (now - start) / 1000;
      const el = stageRef.current;

      // Measure scroll progress smoothly within viewport so tunnel drifts as you scroll + continuously moves
      let rectProgress = 0.45;
      if (el) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        rectProgress = Math.min(1.4, Math.max(-0.4, (vh - r.top) / (vh + r.height)));
      }
      setScrollFactor(rectProgress);

      // Ease inverse mouse parallax
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.08;

      const isMobile = window.innerWidth < 640;
      const radiusX = isMobile ? 115 : window.innerWidth < 1024 ? 210 : 300;
      const radiusY = isMobile ? 120 : window.innerWidth < 1024 ? 170 : 210;

      // Cycle continuous Z-loop across [-1650 .. +420]
      const span = 1800;
      const baseSpeed = 140; // px/sec smooth endless forward tunnel flight

      TUNNEL_ITEMS.forEach((_, i) => {
        const node = cardsRef.current[i];
        if (!node) return;

        let z = -1500 + ((i * 200 + elapsed * baseSpeed + rectProgress * 460) % span);
        if (z > 300) z -= span;

        const rad = (SPIRAL_ANGLES[i] * Math.PI) / 180;
        const offsetX = Math.cos(rad) * radiusX + pointerRef.current.x * -38;
        const offsetY = Math.sin(rad) * radiusY + pointerRef.current.y * -28;

        // TunnelHero exact linear depth opacity ramp
        let opacity = 1;
        if (z < -1250) {
          opacity = Math.max(0, (z + 1650) / 400);
        } else if (z > 80) {
          opacity = Math.max(0, (360 - z) / 280);
        }

        node.style.opacity = opacity.toFixed(3);
        node.style.transform = `translate3d(calc(-50% + ${offsetX.toFixed(1)}px), calc(-50% + ${offsetY.toFixed(1)}px), ${z.toFixed(1)}px) rotateZ(${TILTS[i]}deg)`;
      });

      // Concentric rings receding/approaching seamlessly
      [0, 1, 2].forEach((rIdx) => {
        const ring = ringsRef.current[rIdx];
        if (!ring) return;
        let rz = -1400 + ((rIdx * 650 + elapsed * 120) % 1950);
        if (rz > 400) rz -= 1950;
        const rop = rz < -1100 ? (rz + 1550) / 450 : rz > 100 ? Math.max(0, (420 - rz) / 320) : 1;
        ring.style.opacity = rop.toFixed(3);
        ring.style.transform = `translate3d(-50%, -50%, ${rz.toFixed(1)}px)`;
      });

      if (centerRef.current) {
        const cScale = 0.92 + Math.min(0.22, Math.max(0, rectProgress * 0.2));
        centerRef.current.style.transform = `scale(${cScale.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    pointerRef.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointerRef.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };

  const handleMouseLeave = () => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  };

  return (
    <section className="relative mx-auto max-w-[1260px] px-4 py-16 md:px-8 md:py-24">
      <div className="section-fade-up flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-hand text-[32px] md:text-[36px] leading-none text-[#111212]">
            interface depth &amp; studies!
          </span>
          <HandUnderline className="mt-1 w-28 h-3 text-[#111212]" />
        </div>

        <Link
          to="/graphicdesign"
          className="group inline-flex items-center gap-2 border border-[#111212] bg-white px-4 py-2 font-mono text-[12px] font-medium uppercase text-[#111212] transition-colors hover:bg-[#36C5F0]"
        >
          <span>VIEW ALL DAILY UI</span>
          <ArrowUpRight
            size={14}
            weight="bold"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      <SelectionBox
        color="#36C5F0"
        strokeWidth={2}
        handleFill="#36C5F0"
        handleBorder="#111212"
        handleSize={12}
        tag="DAILY UI · 3D TUNNEL"
        tagBg="#36C5F0"
        tagText="#111212"
        className="overflow-hidden bg-[#05050A]"
      >
        <div
          ref={stageRef}
          data-cursor-invert="true"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
          className="relative flex h-[480px] sm:h-[580px] md:h-[680px] w-full items-center justify-center overflow-hidden bg-[#05050A] select-none"
        >
          {/* Ambient Tunnel Radial Glow + Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(54, 197, 240, 0.14) 0%, rgba(99, 102, 241, 0.1) 35%, transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 70% at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.72) 100%)',
            }}
          />

          {/* Concentric Z-Drifting Rings */}
          <div
            aria-hidden="true"
            style={{ transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute inset-0 hidden sm:block"
          >
            <div
              ref={(el) => { ringsRef.current[0] = el; }}
              className="absolute left-1/2 top-1/2 h-[488px] w-[488px] rounded-full border border-white/10 shadow-[0_0_16px_rgba(255,255,255,0.08)]"
            >
              <span className="absolute -top-0.5 left-1/2 -ml-0.5 h-1.5 w-1.5 rounded-full bg-white" />
            </div>
            <div
              ref={(el) => { ringsRef.current[1] = el; }}
              className="absolute left-1/2 top-1/2 h-[540px] w-[540px] rounded-full border border-dashed border-white/10"
            />
            <div
              ref={(el) => { ringsRef.current[2] = el; }}
              className="absolute left-1/2 top-1/2 h-[440px] w-[440px] rounded-full border-2 border-dotted border-white/10"
            />
          </div>

          {/* 3D Perspective Tunnel Cards (Hidden/Flattened cleanly under reduced motion) */}
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="absolute inset-0 motion-reduce:hidden"
          >
            {TUNNEL_ITEMS.map((item, i) => (
              <button
                key={`${item.tag}-${i}`}
                ref={(el) => { cardsRef.current[i] = el; }}
                type="button"
                onClick={() => onOpenLightbox?.({ ...item, category: 'Daily UI' })}
                style={{ willChange: 'transform, opacity' }}
                className="group absolute left-1/2 top-1/2 h-[145px] w-[116px] sm:h-[190px] sm:w-[152px] md:h-[225px] md:w-[180px] overflow-hidden rounded-[14px] bg-[#171717] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.16)] transition-shadow duration-500 hover:shadow-[0_25px_50px_-12px_rgba(54,197,240,0.65),0_0_0_1px_rgba(54,197,240,0.85)]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 flex items-end p-3 sm:p-4 text-left"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.86) 0%, transparent 65%)',
                  }}
                >
                  <span className="font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.14em] text-white/95 drop-shadow">
                    {item.tag}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Static Accessible Grid under prefers-reduced-motion */}
          <div className="hidden motion-reduce:grid grid-cols-3 gap-4 p-8 z-10 w-full max-w-2xl">
            {DAILY_UI_WORKS.slice(0, 3).map((item) => (
              <div key={item.title} className="aspect-[4/5] border border-white/20 overflow-hidden bg-[#171717]">
                <img src={item.src} alt={item.title} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>

          {/* Center Fixed Typography ("DAILY UI") */}
          <div
            ref={centerRef}
            className="pointer-events-none relative z-10 flex max-w-[740px] flex-col items-center px-6 text-center"
          >
            <p className="mb-3 font-mono text-[10px] sm:text-[12px] uppercase tracking-[0.28em] text-[#A5B4FC]">
              UI EXPLORATIONS · PROTOTYPES
            </p>
            <h2
              className="font-display whitespace-nowrap text-[clamp(2.2rem,7.8vw,5.8rem)] font-normal uppercase leading-[0.9] tracking-[-0.03em]"
              style={{
                backgroundImage:
                  'linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%, rgba(164, 229, 248, 0.52) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              DAILY UI
            </h2>
            <p className="mt-3 max-w-[34ch] font-editorial text-[13px] sm:text-[15px] font-light leading-[1.5] text-[#9CA3AF]">
              Focused consumer apps, payment card interactions, checkout systems, and
              editorial interfaces.
            </p>
          </div>

          {/* Bottom Scroll/Drift Cue matching TunnelHero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
            style={{ opacity: Math.max(0.25, 1 - Math.abs(scrollFactor - 0.35)) }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/65">
              DRIFTING IN 3D · CLICK ANY FRAME
            </span>
            <span className="h-4 w-px bg-gradient-to-b from-[#A5B4FC] to-transparent" />
          </div>
        </div>
      </SelectionBox>
    </section>
  );
}
