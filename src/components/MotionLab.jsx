import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Play, PaperPlaneTilt, ArrowUpRight } from '@phosphor-icons/react';
import { MOTION_PRINCIPLES } from '../data/portfolioData';

export default function MotionLab() {
  const [activeDemos, setActiveDemos] = useState({});
  const [reducedDemoMode, setReducedDemoMode] = useState(false);
  const demoRefs = useRef({});

  const triggerDemo = (id) => {
    setActiveDemos((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    const container = demoRefs.current[id];
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (id === 'easing') {
      const linearDot = container.querySelector('.dot-linear');
      const easeDot = container.querySelector('.dot-ease');
      gsap.fromTo(linearDot, { x: 0 }, { x: 165, duration: 0.72, ease: 'none' });
      gsap.fromTo(easeDot, { x: 0 }, { x: 165, duration: 0.72, ease: 'power3.out' });
    } else if (id === 'timing') {
      const toggleKnob = container.querySelector('.timing-knob');
      const sheet = container.querySelector('.timing-sheet');
      gsap.fromTo(toggleKnob, { x: 0 }, { x: 20, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' });
      gsap.fromTo(sheet, { y: 18, opacity: 0.5 }, { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' });
    } else if (id === 'anticipation') {
      const btn = container.querySelector('.ant-btn');
      const bubble = container.querySelector('.ant-bubble');
      const tl = gsap.timeline();
      tl.to(btn, { scale: 0.85, x: -4, duration: 0.12, ease: 'power2.in' })
        .to(btn, { scale: 1.08, x: 4, duration: 0.2, ease: 'back.out(2)' })
        .to(btn, { scale: 1, x: 0, duration: 0.16 })
        .fromTo(bubble, { y: 10, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }, '-=0.25');
    } else if (id === 'follow') {
      const card = container.querySelector('.follow-card');
      const inner = container.querySelector('.follow-inner');
      gsap.fromTo(card, { y: 16, scale: 0.94 }, { y: 0, scale: 1, duration: 0.48, ease: 'back.out(1.7)' });
      gsap.fromTo(inner, { y: 12 }, { y: 0, duration: 0.52, delay: 0.04, ease: 'back.out(2)' });
    } else if (id === 'staging') {
      const rows = container.querySelectorAll('.stage-row');
      gsap.fromTo(rows, { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, stagger: 0.08, ease: 'power2.out' });
    } else if (id === 'reduced') {
      const nextMode = !reducedDemoMode;
      setReducedDemoMode(nextMode);
      const box = container.querySelector('.reduced-box');
      if (nextMode) {
        gsap.fromTo(box, { opacity: 0.2 }, { opacity: 1, duration: 0.12, ease: 'none' });
      } else {
        gsap.fromTo(box, { scaleX: 0.3, opacity: 0.2 }, { scaleX: 1, opacity: 1, duration: 0.48, ease: 'power3.out' });
      }
    }
  };

  return (
    <section className="w-full bg-[var(--bg)] py-20 md:py-28 px-4 md:px-10 lg:px-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
              Motion that{' '}
              <span className="inline-block rounded-lg border-2 border-[var(--line-strong)] bg-[#ff4400] px-2.5 py-0.5 text-white">
                explains
              </span>
              .
            </h2>
            <p className="max-w-[580px] text-[16px] md:text-[18px] text-[var(--text-muted)]">
              I use GSAP motion to clarify interfaces, not decorate them. Click any card below to trigger its rule live.
            </p>
          </div>

          <Link
            to="/graphicdesign"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border-2 border-[var(--line-strong)] bg-[var(--bg)] px-5 text-[14px] font-semibold text-[var(--text)] transition-transform duration-200 hover:-translate-y-0.5 sticker-accent"
          >
            <span>Explore visual works</span>
            <ArrowUpRight size={15} weight="bold" />
          </Link>
        </div>

        {/* Gapless 3x2 Interactive Motion Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-dense gap-6">
          {MOTION_PRINCIPLES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => triggerDemo(item.id)}
              className={`group flex flex-col text-left overflow-hidden rounded-[20px] border-2 border-[var(--line-strong)] bg-[var(--card-surface)] transition-transform duration-300 hover:-translate-y-1 sticker-sm ${
                idx % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
              } hover:rotate-0`}
            >
              {/* Demo Canvas */}
              <div
                ref={(el) => {
                  demoRefs.current[item.id] = el;
                }}
                className={`relative flex h-44 w-full flex-col justify-center border-b-2 border-[var(--line-strong)] px-6 ${
                  idx % 2 === 0 ? 'bg-[#f5f5f5]' : 'bg-[#fff2ec]'
                } text-[#1a1a1a]`}
              >
                <span className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#121111] bg-white text-[#121111] transition-colors group-hover:bg-[#ff4400] group-hover:text-white">
                  <Play size={12} weight="fill" />
                </span>

                {item.id === 'easing' && (
                  <div className="space-y-4">
                    <div>
                      <span className="font-mono text-[10px] text-[#696970]">Linear</span>
                      <div className="mt-1 relative h-0.5 w-full border-b-2 border-dashed border-[#121111]/30">
                        <span className="dot-linear absolute -top-2 left-0 h-4 w-4 rounded-full bg-[#121111]" />
                      </div>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#ff4400] font-semibold">Ease-out</span>
                      <div className="mt-1 relative h-0.5 w-full border-b-2 border-dashed border-[#121111]/30">
                        <span className="dot-ease absolute -top-2 left-0 h-4 w-4 rounded-full bg-[#ff4400]" />
                      </div>
                    </div>
                  </div>
                )}

                {item.id === 'timing' && (
                  <div className="flex items-center justify-center gap-6">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-11 rounded-full border-2 border-[#121111] bg-white p-1">
                        <div className="timing-knob h-3.5 w-3.5 rounded-full bg-[#ff4400]" />
                      </div>
                      <span className="font-mono text-[10px] text-[#696970]">200ms</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="timing-sheet h-16 w-16 rounded-xl border-2 border-[#121111] bg-white p-2 flex flex-col justify-between">
                        <div className="h-1.5 w-8 rounded bg-[#121111]/20" />
                        <div className="h-2 w-full rounded bg-[#ff4400]" />
                      </div>
                      <span className="font-mono text-[10px] text-[#696970]">480ms</span>
                    </div>
                  </div>
                )}

                {item.id === 'anticipation' && (
                  <div className="mx-auto flex w-48 flex-col gap-2 rounded-xl border-2 border-[#121111] bg-white p-3">
                    <div className="ant-bubble self-end rounded-lg border border-[#121111] bg-[#ff4400] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      ready!
                    </div>
                    <div className="flex items-center justify-between rounded-full border border-[#121111] px-2.5 py-1">
                      <span className="font-mono text-[10px] text-[#696970]">Tap send</span>
                      <span className="ant-btn inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#121111] text-white">
                        <PaperPlaneTilt size={11} weight="fill" />
                      </span>
                    </div>
                  </div>
                )}

                {item.id === 'follow' && (
                  <div className="follow-card mx-auto flex w-44 flex-col gap-2 rounded-xl border-2 border-[#121111] bg-white p-3">
                    <div className="follow-inner flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#ff4400]" />
                      <span className="h-2.5 w-24 rounded bg-[#121111]" />
                    </div>
                    <div className="follow-inner h-2 w-28 rounded bg-[#121111]/25" />
                  </div>
                )}

                {item.id === 'staging' && (
                  <div className="mx-auto flex w-44 flex-col gap-2">
                    <div className="stage-row h-4 w-full rounded-md border border-[#121111] bg-white px-2 font-mono text-[10px] leading-4">
                      01 · Understand
                    </div>
                    <div className="stage-row h-4 w-4/5 rounded-md border border-[#121111] bg-white px-2 font-mono text-[10px] leading-4">
                      02 · Structure
                    </div>
                    <div className="stage-row h-4 w-3/5 rounded-md border border-[#121111] bg-[#ff4400] px-2 font-mono text-[10px] leading-4 text-white">
                      03 · Ship
                    </div>
                  </div>
                )}

                {item.id === 'reduced' && (
                  <div className="mx-auto flex flex-col items-center gap-2.5">
                    <div className="inline-flex rounded-full border-2 border-[#121111] bg-white p-0.5 font-mono text-[10px] font-bold">
                      <span
                        className={`rounded-full px-2.5 py-0.5 ${
                          !reducedDemoMode ? 'bg-[#121111] text-white' : 'text-[#696970]'
                        }`}
                      >
                        Full
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 ${
                          reducedDemoMode ? 'bg-[#ff4400] text-white' : 'text-[#696970]'
                        }`}
                      >
                        Reduced
                      </span>
                    </div>
                    <div className="reduced-box h-6 w-36 origin-left rounded-md border-2 border-[#121111] bg-[#121111]" />
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-[11px] text-[#ff4400] font-semibold">
                    {item.meta}
                  </span>
                  <h3 className="mt-1 text-[20px] font-bold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] font-semibold text-[var(--text)]">
                    {item.lead}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
                    {item.body}
                  </p>
                </div>
                <span className="mt-4 font-mono text-[11px] text-[var(--text-subtle)]">
                  {activeDemos[item.id] ? `Played (${activeDemos[item.id]})` : 'Click to preview'}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* 2-Column Process & Application Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8 pt-4">
          <div className="rounded-[20px] border-2 border-[var(--line-strong)] bg-[var(--surface)] p-6 md:p-8">
            <h3 className="text-[20px] font-bold text-[var(--text)]">How I build motion.</h3>
            <div className="mt-4 grid grid-cols-2 gap-4 font-mono text-[13px]">
              <div>
                <span className="text-[#ff4400] font-bold">01</span> Storyboard flow
              </div>
              <div>
                <span className="text-[#ff4400] font-bold">02</span> Figma prototype
              </div>
              <div>
                <span className="text-[#ff4400] font-bold">03</span> GSAP ScrollTrigger
              </div>
              <div>
                <span className="text-[#ff4400] font-bold">04</span> Reduced-motion parity
              </div>
            </div>
          </div>

          <div className="rounded-[20px] border-2 border-[var(--line-strong)] bg-[var(--surface)] p-6 md:p-8">
            <h3 className="text-[20px] font-bold text-[var(--text)]">Where it works.</h3>
            <div className="mt-4 grid grid-cols-2 gap-4 text-[14px] text-[var(--text-muted)]">
              <div>
                <strong className="text-[var(--text)]">Feedback</strong> — onboarding audio cues &amp; toggles
              </div>
              <div>
                <strong className="text-[var(--text)]">Orientation</strong> — sticky process deck
              </div>
              <div>
                <strong className="text-[var(--text)]">Guidance</strong> — step-by-step typing flows
              </div>
              <div>
                <strong className="text-[var(--text)]">Character</strong> — tactile sticker physics
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
