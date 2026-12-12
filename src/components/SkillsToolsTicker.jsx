import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SKILLS_TICKER, TOOLS_TICKER } from '../data/portfolioData';

export default function SkillsToolsTicker() {
  const wrapRef = useRef(null);
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (topTrackRef.current) {
          gsap.to(topTrackRef.current, {
            xPercent: -50,
            duration: 28,
            ease: 'none',
            repeat: -1,
          });
        }
        if (bottomTrackRef.current) {
          gsap.set(bottomTrackRef.current, { xPercent: -50 });
          gsap.to(bottomTrackRef.current, {
            xPercent: 0,
            duration: 26,
            ease: 'none',
            repeat: -1,
          });
        }
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (topTrackRef.current) gsap.set(topTrackRef.current, { xPercent: 0 });
        if (bottomTrackRef.current) gsap.set(bottomTrackRef.current, { xPercent: 0 });
      });
      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  const renderSkills = (prefix) => (
    <div className="flex shrink-0 items-center gap-3 pr-3">
      <span className="inline-flex items-center rounded-md border-2 border-[#121111] bg-[#ff4400] px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wider text-white">
        SKILLS
      </span>
      {SKILLS_TICKER.map((skill) => (
        <span
          key={`${prefix}-${skill}`}
          className="inline-flex items-center rounded-full border-2 border-[var(--line-strong)] bg-[var(--bg)] px-4 py-1.5 text-[14px] font-medium text-[var(--text)] whitespace-nowrap"
        >
          {skill}
        </span>
      ))}
    </div>
  );

  const renderTools = (prefix) => (
    <div className="flex shrink-0 items-center gap-3 pr-3">
      <span className="inline-flex items-center rounded-md border-2 border-[var(--line-strong)] bg-[var(--inverse-bg)] px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wider text-[var(--inverse-text)]">
        TOOLS
      </span>
      {TOOLS_TICKER.map((tool, i) => {
        const isRed = i % 3 === 0;
        const isBlack = i % 3 === 1;
        return (
          <div
            key={`${prefix}-${tool.name}`}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-2 whitespace-nowrap"
          >
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-md border font-mono text-[11px] font-bold ${
                isRed
                  ? 'border-[#121111] bg-[#ff4400] text-white'
                  : isBlack
                  ? 'border-[#121111] bg-[#121111] text-white'
                  : 'border-[#121111] bg-white text-[#121111]'
              }`}
            >
              {tool.abbr}
            </span>
            <span className="text-[13px] font-semibold text-[var(--text)]">
              {tool.name}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      ref={wrapRef}
      aria-label="Skills and tools"
      className="relative w-full overflow-x-clip py-8 md:py-12"
    >
      <div className="flex flex-col gap-4 -rotate-[1.8deg] scale-[1.02]">
        <div className="w-full overflow-hidden">
          <div
            ref={topTrackRef}
            className="flex w-max will-change-transform motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center"
          >
            {renderSkills('a')}
            <div className="motion-reduce:hidden" aria-hidden="true">
              {renderSkills('b')}
            </div>
          </div>
        </div>

        <div className="w-full border-t-2 border-dashed border-[var(--line)]" />

        <div className="w-full overflow-hidden">
          <div
            ref={bottomTrackRef}
            className="flex w-max will-change-transform motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center"
          >
            {renderTools('a')}
            <div className="motion-reduce:hidden" aria-hidden="true">
              {renderTools('b')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
