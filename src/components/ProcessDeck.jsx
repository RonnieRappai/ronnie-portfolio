import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Calendar, MagnifyingGlass, FlowArrow, Layout, Sparkle, Check } from '@phosphor-icons/react';
import { PROCESS_CARDS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function CardDiagram({ type }) {
  if (type === 'audit') {
    return (
      <div className="flex items-center justify-center gap-3 h-full">
        <div className="rounded-lg border-2 border-[#121111] bg-white px-3 py-2 text-[12px] font-bold text-[#121111] -rotate-3">
          ?
        </div>
        <div className="rounded-lg border-2 border-[#121111] bg-[#ff4400] px-3 py-2 text-[12px] font-bold text-white rotate-2">
          UX Audit
        </div>
        <MagnifyingGlass size={24} weight="bold" className="text-[#121111]" />
      </div>
    );
  }
  if (type === 'frame') {
    return (
      <div className="flex items-center justify-center gap-2 h-full">
        <span className="rounded-full border-2 border-[#121111] bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#121111]">
          Symptom
        </span>
        <span className="text-[#121111] font-bold">→</span>
        <span className="rounded-full border-2 border-[#121111] bg-[#121111] px-3 py-1 font-mono text-[11px] font-bold text-white">
          Core Problem
        </span>
      </div>
    );
  }
  if (type === 'prioritize') {
    return (
      <div className="flex items-center justify-center gap-2 h-full">
        <span className="rounded-md border-2 border-[#121111] bg-[#ff4400] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
          P1
        </span>
        <span className="rounded-md border-2 border-[#121111] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#121111]">
          P2
        </span>
        <span className="rounded-md border-2 border-[#121111] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#696970]">
          P3
        </span>
      </div>
    );
  }
  if (type === 'flow') {
    return (
      <div className="flex items-center justify-center gap-2 h-full text-[#121111]">
        <FlowArrow size={28} weight="bold" className="text-[#ff4400]" />
        <div className="flex flex-col gap-1 font-mono text-[10px] font-bold">
          <span className="rounded border border-[#121111] bg-white px-2 py-0.5">Learner Path</span>
          <span className="rounded border border-[#121111] bg-white px-2 py-0.5">Admin Flow</span>
        </div>
      </div>
    );
  }
  if (type === 'system') {
    return (
      <div className="flex items-center justify-center gap-3 h-full text-[#121111]">
        <Layout size={24} weight="bold" />
        <Sparkle size={22} weight="fill" className="text-[#ff4400]" />
        <span className="rounded border-2 border-[#121111] bg-white px-2.5 py-1 font-mono text-[11px] font-bold">
          4/8 Grid
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center gap-2 h-full">
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#121111] bg-[#ff4400] px-3.5 py-1.5 text-[12px] font-bold text-white">
        <Check size={14} weight="bold" />
        Shipped Live
      </span>
    </div>
  );
}

export default function ProcessDeck() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.process-deck-card');
        if (!cards.length || !sectionRef.current || !trackRef.current) return;

        // Fan / unstack horizontally across scroll runway
        gsap.fromTo(
          trackRef.current,
          { x: 0 },
          {
            x: () => {
              const overflow = trackRef.current.scrollWidth - trackRef.current.parentElement.clientWidth;
              return overflow > 0 ? -overflow : 0;
            },
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90px',
              end: 'bottom bottom',
              scrub: 0.7,
            },
          }
        );

        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { rotate: i % 2 === 0 ? -3 : 3, y: i * 6 },
            {
              rotate: 0,
              y: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 60%',
                end: 'center center',
                scrub: 0.6,
              },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (trackRef.current) gsap.set(trackRef.current, { x: 0 });
        gsap.set('.process-deck-card', { rotate: 0, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full border-b-2 border-[var(--line-strong)] bg-[var(--surface)] lg:min-h-[1900px]"
    >
      <div className="lg:sticky lg:top-[84px] mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 py-16 md:px-10 lg:px-20 lg:py-20 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
              How I{' '}
              <span className="inline-block rounded-lg border-2 border-[var(--line-strong)] bg-[#ff4400] px-2.5 py-0.5 text-white">
                think
              </span>{' '}
              and ship.
            </h2>
            <p className="max-w-[560px] text-[16px] md:text-[18px] text-[var(--text-muted)]">
              Six deliberate steps from raw user observation to tested, shipped product.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border-2 border-[var(--line-strong)] bg-[var(--bg)] px-5 text-[14px] font-semibold text-[var(--text)] transition-transform duration-200 hover:-translate-y-0.5 sticker-accent"
          >
            <Calendar size={16} weight="bold" />
            <span>Start a project</span>
          </Link>
        </div>

        {/* Sticky Fan-Out Card Deck */}
        <div className="w-full overflow-x-auto lg:overflow-visible pb-4">
          <div
            ref={trackRef}
            className="flex gap-5 md:gap-6 w-max lg:w-max"
          >
            {PROCESS_CARDS.map((card, idx) => (
              <article
                key={card.num}
                className="process-deck-card relative flex w-[280px] sm:w-[310px] shrink-0 flex-col justify-between rounded-[20px] border-2 border-[var(--line-strong)] bg-[#121111] p-6 text-white sticker-accent"
              >
                {card.badge === 'PROCESS' && (
                  <span className="absolute -top-3.5 left-5 rounded-t-md border-2 border-[var(--line-strong)] bg-[#121111] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white">
                    PROCESS
                  </span>
                )}
                {card.badge === 'SHIPPED' && (
                  <span className="absolute -top-3.5 right-5 rotate-3 rounded-md border-2 border-[var(--line-strong)] bg-[#ff4400] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white">
                    SHIPPED
                  </span>
                )}

                <div>
                  <h3 className="text-[24px] font-bold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <div className="mt-1 font-mono text-[32px] font-extrabold leading-none text-[#ff4400]">
                    {card.num}
                  </div>
                  <p className="mt-4 text-[15px] font-semibold leading-snug text-white">
                    {card.lead}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#a3a3a8]">
                    {card.body}
                  </p>
                </div>

                <div
                  className={`mt-6 h-[112px] rounded-xl border-2 border-white/20 p-3 ${
                    idx % 2 === 0 ? 'bg-[#f5f5f5]' : 'bg-[#fff2ec]'
                  }`}
                >
                  <CardDiagram type={card.diagram} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
