import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Plus, Minus } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { SelectionBox, FolderCard, CursorTag } from '../components/NudgePrimitives';
import {
  PROCESS_CARDS,
  SKILLS_TICKER,
  TOOLS_TICKER,
  FAQ_ITEMS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    title: 'Interaction Design & UX Audits',
    desc: 'Identifying real usability bottlenecks—like overlooked Voice Typing or cluttered menus—and turning friction into clear, confident flows.',
    bg: '#ECB22E',
    text: '#111212',
    deliverables: ['Heuristic Audit', 'User Flows', 'Wireframes'],
  },
  {
    title: 'Prototyping & Micro-Motion',
    desc: 'Building interactive prototypes in Figma, Framer, and React + GSAP so timing, transitions, and affordances feel responsive before launch.',
    bg: '#2FBC81',
    text: '#111212',
    deliverables: ['Interactive Prototypes', 'GSAP Motion', 'React UI'],
  },
  {
    title: 'Qualitative User Research',
    desc: 'Testing screens early across different age groups and literacy levels so accessibility decisions come from real observation, not assumptions.',
    bg: '#E01E5A',
    text: '#FFFFFF',
    deliverables: ['Cohort Observation', 'Usability Testing', 'Audio Onboarding'],
  },
  {
    title: 'Design Systems & Graphic Craft',
    desc: 'Creating reusable Figma tokens, multi-role admin/student dashboards, and high-impact event branding that scales cleanly with engineering.',
    bg: '#36C5F0',
    text: '#111212',
    deliverables: ['Design Tokens', 'Component Libraries', 'Brand Collateral'],
  },
];

export default function ServicesPage() {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.srv-reveal',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.srv-reveal', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas pt-12 pb-20">
        <div className="mx-auto max-w-[1220px] px-4 md:px-10 space-y-24">
          {/* Header */}
          <header className="srv-reveal flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="font-display text-[clamp(3rem,8vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                SERVICES
              </h1>
              <p className="mt-4 max-w-xl font-editorial text-[18px] text-[#454747]">
                Focused product design, usability audits, accessible onboarding, and
                front-end ready motion systems.
              </p>
            </div>
            <CursorTag
              label="OPEN FOR WORK"
              bg="#36C5F0"
              text="#111212"
              rotate="3deg"
              pointerSide="left"
            />
          </header>

          {/* 2x2 Gapless Color Capability Blocks */}
          <section className="srv-reveal grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-5">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="p-8 md:p-10 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                style={{ backgroundColor: cap.bg, color: cap.text }}
              >
                <div>
                  <h2 className="font-editorial text-[26px] md:text-[32px] font-medium leading-[1.12] tracking-[-0.03em]">
                    {cap.title}
                  </h2>
                  <p className="mt-4 font-editorial text-[15px] leading-[1.55] opacity-90">
                    {cap.desc}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {cap.deliverables.map((d) => (
                    <span
                      key={d}
                      className="border border-current/30 bg-white/85 text-[#111212] px-3 py-1 font-mono text-[11px] uppercase"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* 6-Step Process Folder Grid */}
          <section className="srv-reveal">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-hand text-[32px] text-[#111212]">
                  how I work
                </span>
                <h2 className="font-editorial text-[34px] md:text-[44px] font-medium leading-[1.08] tracking-[-0.03em]">
                  End-to-End Design Process
                </h2>
              </div>
              <div className="-rotate-2 bg-[#F5DDA1] px-4 py-2 font-editorial text-[14px] sticky-note-shadow">
                Research first. Structure second. Polish with motion.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-flow-dense gap-6">
              {PROCESS_CARDS.map((step, i) => (
                <FolderCard
                  key={step.title}
                  tabLabel={`STEP ${step.num.replace('.', '')}`}
                  tabOffsetIndex={0}
                  bgColor="#F1F2F3"
                  textColor="#111212"
                >
                  <div className="p-6 min-h-[210px] flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-[24px] font-semibold text-[#111212]">
                        {step.title}
                      </h3>
                      <p className="mt-2 font-editorial text-[15px] font-medium text-[#111212]">
                        {step.lead}
                      </p>
                      <p className="mt-2 font-editorial text-[14px] leading-[1.5] text-[#454747]">
                        {step.body}
                      </p>
                    </div>
                    <span
                      className="mt-4 self-start h-1.5 w-12"
                      style={{
                        backgroundColor: [
                          '#36C5F0',
                          '#ECB22E',
                          '#2FBC81',
                          '#E01E5A',
                          '#111212',
                          '#36C5F0',
                        ][i % 6],
                      }}
                    />
                  </div>
                </FolderCard>
              ))}
            </div>
          </section>

          {/* Tools & FAQ Frame */}
          <section className="srv-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <SelectionBox
                color="#36C5F0"
                strokeWidth={1.5}
                handleFill="#36C5F0"
                handleBorder="#111212"
                handleSize={9}
                tag="TOOLKIT & SKILLS"
                tagBg="#36C5F0"
                tagText="#111212"
                className="bg-white p-6 md:p-8"
              >
                <div className="flex flex-wrap gap-2">
                  {TOOLS_TICKER.map((t) => (
                    <span
                      key={t.name}
                      className="inline-flex items-center gap-1.5 bg-[#F1F2F3] px-3 py-1.5 font-mono text-[12px] text-[#111212]"
                    >
                      <strong>{t.abbr}</strong>
                      <span>{t.name}</span>
                    </span>
                  ))}
                </div>
                <div className="mt-6 border-t border-[#E5E7EB] pt-5 flex flex-wrap gap-2">
                  {SKILLS_TICKER.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#E5E7EB] px-2.5 py-1 font-editorial text-[12px] text-[#454747]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SelectionBox>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-editorial text-[28px] font-medium tracking-[-0.02em] mb-4">
                Common Questions
              </h2>
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="border border-[#E5E7EB] bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-editorial text-[17px] font-medium text-[#111212]"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <Minus size={16} weight="bold" />
                      ) : (
                        <Plus size={16} weight="bold" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E5E7EB] bg-[#F1F2F3] px-5 py-4 font-editorial text-[15px] leading-[1.55] text-[#454747]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
