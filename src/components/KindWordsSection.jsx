import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUp, ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { TESTIMONIALS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function KindWordsSection() {
  const [pairIndex, setPairIndex] = useState(0);
  const [expanded, setExpanded] = useState({});
  const sectionRef = useRef(null);

  const pairs = [
    [TESTIMONIALS[0], TESTIMONIALS[1]],
    [TESTIMONIALS[2], TESTIMONIALS[3]],
    [TESTIMONIALS[4], TESTIMONIALS[5]],
  ];

  const visiblePair = pairs[pairIndex];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.kind-card-anim',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.kind-card-anim', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const toggleExpand = (author) => {
    setExpanded((prev) => ({ ...prev, [author]: !prev[author] }));
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="w-full border-y-2 border-[var(--line-strong)] bg-[#121111] py-20 md:py-28 px-4 md:px-10 lg:px-20 text-white"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-white">
              Kind words from{' '}
              <span className="inline-block rounded-lg border-2 border-white bg-[#ff4400] px-2.5 py-0.5 text-white">
                collaborators
              </span>
              .
            </h2>
            <p className="max-w-[560px] text-[16px] md:text-[18px] text-[#a3a3a8]">
              Real notes from teammates, community leads, and peers I design and build with.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#a3a3a8]">
              0{pairIndex + 1} / 0{pairs.length}
            </span>
            <button
              type="button"
              onClick={() => setPairIndex((p) => (p - 1 + pairs.length) % pairs.length)}
              aria-label="Previous testimonials"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#1b1a1a] text-white transition-transform hover:-translate-y-0.5 sticker-red"
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => setPairIndex((p) => (p + 1) % pairs.length)}
              aria-label="Next testimonials"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#ff4400] text-white transition-transform hover:-translate-y-0.5"
            >
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8 items-start">
          {visiblePair.map((item, idx) => {
            const isOpen = !!expanded[item.author];
            return (
              <article
                key={item.author}
                className={`kind-card-anim flex flex-col justify-between rounded-[24px] border-2 border-white bg-white p-7 md:p-9 text-[#121111] transition-transform duration-300 hover:rotate-0 sticker-red-md ${
                  idx === 0 ? '-rotate-[1.2deg]' : 'rotate-[1.2deg]'
                }`}
              >
                <div>
                  <p className="font-display text-[20px] sm:text-[23px] font-bold leading-[1.35] tracking-[-0.02em] text-[#121111]">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {isOpen && (
                    <p className="mt-4 rounded-xl border border-[#e5e5e5] bg-[#f5f5f5] p-4 text-[14px] leading-relaxed text-[#696970]">
                      Worked closely with Ronnie Rappai across design audits, systems reviews, and student community sprints—delivering clear user flows and dependable execution.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleExpand(item.author)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#121111] bg-[#ff4400] px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5 sticker-sm"
                  >
                    <span>{isOpen ? 'Hide note' : 'Read the full note'}</span>
                    {isOpen ? <ArrowUp size={14} weight="bold" /> : <ArrowDown size={14} weight="bold" />}
                  </button>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#e5e5e5] pt-5">
                  <div>
                    <h3 className="text-[16px] font-bold text-[#121111]">
                      {item.author}
                    </h3>
                    <p className="text-[13px] text-[#696970]">{item.role}</p>
                  </div>
                  <span className="rounded-full border border-[#121111] bg-[#f5f5f5] px-3 py-1 font-mono text-[11px] font-medium text-[#121111]">
                    {item.badge}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
