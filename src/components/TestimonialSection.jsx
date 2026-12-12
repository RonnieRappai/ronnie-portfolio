import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { TESTIMONIALS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.testimonial-card-anim',
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
            },
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.testimonial-card-anim', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const columns = [0, 1, 2].map((colIdx) =>
    TESTIMONIALS.map((item, globalIdx) => ({ ...item, globalIdx })).filter(
      (item) => item.col === colIdx
    )
  );

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-6 md:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] sm:text-[32px] md:text-[36px] font-semibold uppercase leading-[1.2] tracking-[-0.04em] text-[#1a1a1a]">
              Testimonials<span className="text-[#ff4400]">.</span>
            </h2>
            <p className="text-[16px] leading-6 text-[#7c7f80]">
              Hear insights from our partners—collaboration fuels success.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#121111] bg-white text-[#121111] transition-colors duration-200 hover:bg-[#121111] hover:text-white"
            >
              <ArrowLeft size={18} weight="bold" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#121111] bg-[#121111] text-white transition-colors duration-200 hover:bg-[#ff4400] hover:border-[#ff4400]"
            >
              <ArrowRight size={18} weight="bold" />
            </button>
          </div>
        </div>

        {/* Highlighted Partner Spotlight Carousel */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-[20px] border border-[#121111] bg-[#fafafa] p-6 md:p-8">
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex -space-x-3">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select testimonial from ${t.author}`}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-[12px] font-semibold uppercase transition-transform duration-300 ${
                    idx === activeIndex
                      ? 'z-10 scale-110 border-[#ff4400] bg-[#121111] text-white'
                      : 'border-white bg-[#2a2a28] text-white/80 hover:scale-105'
                  }`}
                >
                  {t.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#1a1a1a]">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </p>
            <p className="mt-2 text-[14px] font-medium text-[#696970]">
              {activeTestimonial.author} — {activeTestimonial.role}
            </p>
          </div>
        </div>

        {/* Exact 3-Column Staggered Layout with Bottom White Fade */}
        <div className="relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {columns.map((colItems, colIdx) => (
              <div
                key={colIdx}
                className={`flex flex-col gap-6 ${
                  colIdx === 1 ? 'md:mt-4' : ''
                }`}
              >
                {colItems.map((item) => {
                  const isHighlighted = item.globalIdx === activeIndex;
                  return (
                    <article
                      key={item.author}
                      onClick={() => setActiveIndex(item.globalIdx)}
                      className={`testimonial-card-anim cursor-pointer rounded-[20px] border bg-white p-7 transition-all duration-300 hover:-translate-y-1 ${
                        isHighlighted
                          ? 'border-[#ff4400] shadow-sm'
                          : 'border-[#121111]'
                      }`}
                    >
                      <p className="text-[15px] leading-6 text-[#696970]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-6 flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#ff4400] bg-[#0a0a0a] text-[13px] font-semibold text-white">
                          {item.author
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .slice(0, 2)}
                        </div>
                        <span className="text-[15px] font-medium text-[#1a1a1a]">
                          {item.author}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 88%)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
