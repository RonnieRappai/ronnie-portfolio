import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { GRAPHIC_DESIGNS_GALLERY, DAILY_UI_WORKS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function VisualCraftShowcase() {
  const sectionRef = useRef(null);
  const postersTrackRef = useRef(null);
  const dailyTrackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (postersTrackRef.current) {
          gsap.to(postersTrackRef.current, {
            xPercent: -50,
            duration: 38,
            ease: 'none',
            repeat: -1,
          });
        }
        if (dailyTrackRef.current) {
          gsap.set(dailyTrackRef.current, { xPercent: -50 });
          gsap.to(dailyTrackRef.current, {
            xPercent: 0,
            duration: 34,
            ease: 'none',
            repeat: -1,
          });
        }

        // Image Scale & Fade Scroll
        gsap.utils.toArray('.craft-scale-card').forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.85, opacity: 0.45 },
            {
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 45%',
                scrub: 0.5,
              },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (postersTrackRef.current) gsap.set(postersTrackRef.current, { xPercent: 0 });
        if (dailyTrackRef.current) gsap.set(dailyTrackRef.current, { xPercent: 0 });
        gsap.set('.craft-scale-card', { scale: 1, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[var(--bg)] py-20 md:py-28 overflow-x-clip"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 md:px-10 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
              Graphic{' '}
              <span className="inline-block rounded-lg border-2 border-[var(--line-strong)] bg-[#ff4400] px-2.5 py-0.5 text-white">
                craft
              </span>{' '}
              &amp; Daily UI.
            </h2>
            <p className="max-w-[580px] text-[16px] md:text-[18px] text-[var(--text-muted)]">
              Clean, communicative posters and early UI explorations—visual rhythm that feeds into every product system.
            </p>
          </div>

          <Link
            to="/graphicdesign"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border-2 border-[var(--line-strong)] bg-[var(--bg)] px-5 text-[14px] font-semibold text-[var(--text)] transition-transform duration-200 hover:-translate-y-0.5 sticker-accent"
          >
            <span>More graphic works</span>
            <ArrowUpRight size={15} weight="bold" />
          </Link>
        </div>
      </div>

      {/* Marquee Row 1: Graphic Posters */}
      <div className="mt-12 w-full overflow-hidden">
        <div
          ref={postersTrackRef}
          className="flex w-max gap-5 will-change-transform motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center"
        >
          {[...GRAPHIC_DESIGNS_GALLERY, ...GRAPHIC_DESIGNS_GALLERY].map((item, idx) => (
            <div
              key={`gd-${idx}`}
              className={`craft-scale-card group relative h-[320px] w-[250px] sm:h-[380px] sm:w-[295px] shrink-0 overflow-hidden rounded-[20px] border-2 border-[var(--line-strong)] bg-[#121111] sticker-sm ${
                idx >= GRAPHIC_DESIGNS_GALLERY.length ? 'motion-reduce:hidden' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2: Daily UI Works */}
      <div className="mt-6 w-full overflow-hidden">
        <div
          ref={dailyTrackRef}
          className="flex w-max gap-5 will-change-transform motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center"
        >
          {[...DAILY_UI_WORKS, ...DAILY_UI_WORKS].map((item, idx) => (
            <div
              key={`dui-${idx}`}
              className={`craft-scale-card group relative h-[240px] w-[240px] sm:h-[290px] sm:w-[290px] shrink-0 overflow-hidden rounded-[20px] border-2 border-[var(--line-strong)] bg-[#121111] sticker-sm ${
                idx >= DAILY_UI_WORKS.length ? 'motion-reduce:hidden' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
