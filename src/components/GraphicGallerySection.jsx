import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import HorizontalAccordion from './HorizontalAccordion';
import { GRAPHIC_DESIGNS_GALLERY, DAILY_UI_WORKS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function GraphicGallerySection() {
  const sectionRef = useRef(null);
  const dailyTrackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (dailyTrackRef.current) {
          gsap.to(dailyTrackRef.current, {
            xPercent: -50,
            duration: 32,
            ease: 'none',
            repeat: -1,
          });
        }

        gsap.utils.toArray('.gallery-poster-card').forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 28, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.65,
              delay: (i % 4) * 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
              },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (dailyTrackRef.current) gsap.set(dailyTrackRef.current, { xPercent: 0 });
        gsap.set('.gallery-poster-card', { y: 0, scale: 1, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="w-full bg-[var(--bg)] py-20 md:py-28 overflow-x-clip"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-4 md:px-10 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
              Graphic{' '}
              <span className="inline-block rounded-lg border-2 border-[#121111] bg-[#121111] px-2.5 py-0.5 text-white">
                design
              </span>{' '}
              gallery<span className="text-[#ff4400]">.</span>
            </h2>
            <p className="max-w-[580px] text-[16px] md:text-[18px] text-[var(--text-muted)]">
              Posters, event branding, and Daily UI explorations crafted across campus communities and freelance work.
            </p>
          </div>

          <Link
            to="/graphicdesign"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border-2 border-[var(--line-strong)] bg-[var(--bg)] px-5 text-[14px] font-semibold text-[var(--text)] transition-transform duration-200 hover:-translate-y-0.5 sticker-red"
          >
            <span>Open full gallery</span>
            <ArrowUpRight size={15} weight="bold" />
          </Link>
        </div>

        <HorizontalAccordion items={GRAPHIC_DESIGNS_GALLERY.slice(0, 4)} />

        {/* Gapless 4-Column Poster Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-5">
          {GRAPHIC_DESIGNS_GALLERY.map((item, idx) => (
            <div
              key={item.title}
              className={`gallery-poster-card group relative overflow-hidden rounded-[20px] border-2 border-[var(--line-strong)] bg-[#121111] sticker-sm transition-transform duration-300 hover:-translate-y-1 ${
                idx % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
              } hover:rotate-0`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--line-strong)] bg-[var(--card-surface)] px-4 py-3">
                <span className="truncate text-[13px] font-bold text-[var(--text)]">
                  {item.title}
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase text-[#ff4400]">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily UI Infinite Marquee Strip */}
      <div className="mt-14 w-full overflow-hidden">
        <div
          ref={dailyTrackRef}
          className="flex w-max gap-5 will-change-transform motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center"
        >
          {[...DAILY_UI_WORKS, ...DAILY_UI_WORKS].map((item, idx) => (
            <div
              key={`dui-${idx}`}
              className={`group relative h-[220px] w-[220px] sm:h-[260px] sm:w-[260px] shrink-0 overflow-hidden rounded-[20px] border-2 border-[var(--line-strong)] bg-[#121111] sticker-sm ${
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
