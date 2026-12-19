import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DAILY_UI_WORKS } from '../data/portfolioData';
import { HandUnderline } from './NudgePrimitives';
import { SkeletonImg } from './SkeletonUI';

gsap.registerPlugin(ScrollTrigger);

const ROW_CORNER_COLORS = ['#36C5F0', '#E01E5A', '#ECB22E', '#2FBC81'];

// Use all 15 unique works in each cycle (~3,750px wide) so no image ever repeats within the same visible row
const ROW_ONE_UNIQUE = DAILY_UI_WORKS.slice(0, 15);
const ROW_TWO_UNIQUE = [...DAILY_UI_WORKS.slice(8), ...DAILY_UI_WORKS.slice(0, 8)];

export default function DailyUiVelocitySection({ onOpenLightbox }) {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  // Featured-Works matching GSAP heading + sticky note reveal
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const headingTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.du-heading-reveal',
          start: 'top 95%',
          once: true,
        },
      });

      headingTl
        .fromTo(
          '.du-explore',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
        )
        .fromTo(
          '.du-underline',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.55, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '.du-title-line',
          { y: 38, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.du-sticky-note',
          { scale: 0.85, opacity: 0, rotation: 2 },
          { scale: 1, opacity: 1, rotation: -2, duration: 0.6, ease: 'back.out(1.6)' },
          '-=0.3'
        );

      gsap.to('.du-sticky-note', {
        rotation: 0.5,
        y: -3,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      return () => {
        headingTl.scrollTrigger?.kill();
        headingTl.kill();
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.du-explore, .du-underline, .du-title-line, .du-sticky-note', {
        y: 0,
        scale: 1,
        scaleX: 1,
        opacity: 1,
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let pos1 = -25;
    let pos2 = -15;
    let vel = 0;

    const wrapPct = (val) => {
      let res = val % 50;
      if (res > 0) res -= 50;
      return res;
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      const targetVel = Math.max(-16, Math.min(16, scrollDelta * 0.24));
      vel += (targetVel - vel) * 0.1;

      pos1 = wrapPct(pos1 + (0.95 + vel) * dt);
      pos2 = wrapPct(pos2 - (0.95 + vel) * dt);

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${pos1.toFixed(3)}%, 0px, 0px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${pos2.toFixed(3)}%, 0px, 0px)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const row1Items = [...ROW_ONE_UNIQUE, ...ROW_ONE_UNIQUE];
  const row2Items = [...ROW_TWO_UNIQUE, ...ROW_TWO_UNIQUE];

  const renderCard = (item, idx, rowKey, colorOffset = 0) => {
    const accent = ROW_CORNER_COLORS[(idx + colorOffset) % ROW_CORNER_COLORS.length];
    return (
      <button
        key={`${rowKey}-${idx}-${item.title}`}
        type="button"
        onClick={() => onOpenLightbox?.({ ...item, category: 'Daily UI' })}
        aria-label={`Inspect ${item.title}`}
        style={{ border: `2px solid ${accent}` }}
        className="group relative mx-3.5 sm:mx-4 shrink-0 bg-white p-1.5 shadow-[0_8px_20px_-10px_rgba(17,18,18,0.2)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
      >
        {/* Multi-Color Figma Corner Anchor Boxes */}
        <span
          aria-hidden="true"
          style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
          className="absolute -left-2 -top-2 z-20 h-3.5 w-3.5 pointer-events-none"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
          className="absolute -right-2 -top-2 z-20 h-3.5 w-3.5 pointer-events-none"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
          className="absolute -left-2 -bottom-2 z-20 h-3.5 w-3.5 pointer-events-none"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
          className="absolute -right-2 -bottom-2 z-20 h-3.5 w-3.5 pointer-events-none"
        />

        <div className="h-[200px] w-[165px] sm:h-[250px] sm:w-[205px] overflow-hidden bg-[#F1F2F3]">
          <SkeletonImg
            src={item.src}
            alt={item.title}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </button>
    );
  };

  return (
    <section className="relative w-full pt-14 pb-20 md:pt-20 md:pb-24">
      {/* Supporting Text + Featured Works-style Reveal Heading */}
      <div className="du-heading-reveal mx-auto max-w-[1260px] px-4 md:px-8 mb-12 md:mb-16 flex flex-col items-center text-center">
        <span className="du-explore font-hand text-[32px] md:text-[38px] leading-none text-[#111212]">
          sharp UI craft!
        </span>
        <HandUnderline className="du-underline mt-1 mb-5 w-32 h-3 text-[#111212]" />

        <h2 className="font-display whitespace-nowrap text-[clamp(2.8rem,9.5vw,8.0rem)] font-normal uppercase leading-[0.88] tracking-[0.04em] text-[#111212]">
          <span className="du-title-line inline-block whitespace-nowrap">DAILY UI</span>
        </h2>

        <div className="du-sticky-note mt-6 max-w-[300px] -rotate-2 bg-[#FABED1] px-5 py-3 text-left font-editorial text-[14px] leading-[1.35] text-[#111212] sticky-note-shadow transition-transform duration-300 hover:rotate-0 hover:scale-105">
          Bite-sized interface studies exploring micro-interactions, typography &amp; clean hierarchy.
        </div>
      </div>

      {/* Edge-to-Edge Zero-Side-Padding Full-Bleed Tracks */}
      <div className="w-full overflow-x-hidden overflow-y-visible px-0 py-6 space-y-8">
        <div
          ref={row1Ref}
          className="flex w-max will-change-transform motion-reduce:animate-none"
        >
          {row1Items.map((item, idx) => renderCard(item, idx, 'r1', 0))}
        </div>

        <div
          ref={row2Ref}
          className="flex w-max will-change-transform motion-reduce:animate-none"
        >
          {row2Items.map((item, idx) => renderCard(item, idx, 'r2', 2))}
        </div>
      </div>
    </section>
  );
}
