import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Gear, CirclesThreePlus, Sparkle } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import {
  SelectionBox,
  PolaroidCard,
  CursorTag,
  AmberCloverIcon,
  MagentaHourglassIcon,
} from '../components/NudgePrimitives';
import {
  ABOUT_EXPERIENCE,
  ABOUT_CERTIFICATIONS,
  RESUME_ACHIEVEMENTS,
  IMAGES,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const WORK_PRINCIPLES = [
  {
    title: 'Starting with why, not what',
    body: "Before jumping into wireframes, I want to understand what problem we're actually solving. During the Desh Keyboard audit, older adults didn't lack features—they missed Voice Typing because onboarding text went unread.",
    bg: '#A4E5F8',
    note: 'think first, draw later.',
    side: 'left',
  },
  {
    title: 'Designing for real constraints',
    body: 'Whether an older parent navigating a mobile keyboard for the first time or 1,253 students crashing a university result portal at once on Samsgec, solutions have to hold up under imperfect real-world conditions.',
    bg: '#F5DDA1',
    note: 'empathy beats polish.',
    side: 'right',
  },
  {
    title: 'Testing with real people early',
    body: 'Written instructions assumed everyone reads carefully. Watching family members skip straight to buttons shifted Desh Keyboard immediately toward Malayalam-first optional choices and audio guidance.',
    bg: '#A1DFC5',
    note: 'ship, test, listen, iterate.',
    side: 'left',
  },
  {
    title: 'Systems that scale calmly',
    body: 'Across µLearn GEC Palakkad and Whitespace Community, I focus on reusable Figma tokens, predictable patterns, and clean engineering handoff with React and GSAP motion.',
    bg: '#FABED1',
    note: 'clean structure frees creativity.',
    side: 'right',
  },
];

export default function AboutPage() {
  const pageRef = useRef(null);
  const [activeDock, setActiveDock] = useState('bio');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.about-reveal',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
          }
        );

        ['bio', 'story', 'work'].forEach((id) => {
          ScrollTrigger.create({
            trigger: `#section-${id}`,
            start: 'top 50%',
            end: 'bottom 50%',
            onEnter: () => setActiveDock(id),
            onEnterBack: () => setActiveDock(id),
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.about-reveal', { y: 0, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const dockItems = [
    { id: 'bio', label: 'BIO', Icon: Gear },
    { id: 'story', label: 'STORY', Icon: CirclesThreePlus },
    { id: 'work', label: 'WORK', Icon: Sparkle },
  ];

  const jumpTo = (id) => {
    setActiveDock(id);
    const el = document.getElementById(`section-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas relative pt-12 pb-20">
        {/* Left Floating Section Dock (matches /about Nudge reference) */}
        <aside
          aria-label="About page sections"
          className="hidden xl:flex fixed left-14 top-40 z-30 flex-col gap-2 rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-lg"
        >
          {dockItems.map(({ id, label, Icon }) => {
            const active = activeDock === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => jumpTo(id)}
                className={`flex flex-col items-center justify-center rounded-xl px-2.5 py-2.5 transition-colors ${
                  active
                    ? 'bg-[#111212] text-white'
                    : 'text-[#767777] hover:bg-[#F1F2F3] hover:text-[#111212]'
                }`}
              >
                <Icon size={18} weight="fill" />
                <span className="mt-1 font-mono text-[10px] font-medium uppercase">
                  {label}
                </span>
              </button>
            );
          })}
        </aside>

        <div className="mx-auto max-w-[920px] px-4 md:px-8 space-y-24">
          {/* 1. MAIN BIO FRAME (Amber Figma Frame) */}
          <section id="section-bio" className="about-reveal pt-6">
            <SelectionBox
              color="#ECB22E"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#ECB22E"
              handleSize={10}
              tag="MAIN BIO"
              tagBg="#ECB22E"
              tagText="#111212"
              className="bg-white/90 p-6 sm:p-10 md:p-12"
            >
              <h1 className="font-editorial text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.22] tracking-[-0.03em] text-[#111212]">
                I&apos;m Ronnie{' '}
                <img
                  src={IMAGES.heroPortrait}
                  alt="Ronnie"
                  className="inline-block h-10 w-10 md:h-11 md:w-11 rounded-sm object-cover align-middle mx-1 border border-[#111212]/15"
                />{' '}
                a UI/UX designer in Kerala who gets excited{' '}
                <AmberCloverIcon className="inline-block h-8 w-8 align-middle mx-1" />{' '}
                about making complicated things simple{' '}
                <MagentaHourglassIcon className="inline-block h-8 w-8 align-middle mx-1" />
                .
              </h1>

              <div className="mt-6 space-y-4 font-editorial text-[16px] md:text-[17px] leading-[1.55] text-[#454747] max-w-[700px]">
                <p>
                  I spend my time auditing usability bottlenecks, redesigning
                  educational platforms, and building community-driven design
                  initiatives where clarity is non-negotiable.
                </p>
                <p>
                  From observing how first-time users navigate Malayalam
                  keyboards to automating semester result pipelines for 1,250+
                  college students, I believe good design stays out of the
                  user&apos;s way.
                </p>
              </div>

              {/* Sticky Notes + Tilted Polaroid inside Main Bio Frame */}
              <div className="relative mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-5">
                  <div className="bg-[#F5DDA1] p-5 font-editorial text-[15px] leading-[1.5] text-[#111212] sticky-note-shadow">
                    Currently, I lead the UI/UX Interest Group at µLearn GEC
                    Palakkad, mentoring aspiring designers, conducting design
                    sessions, and collaborating with tech teams.
                  </div>

                  <div className="-rotate-2 bg-[#F5DDA1] p-5 font-editorial text-[15px] leading-[1.5] text-[#111212] sticky-note-shadow">
                    Previously, I designed 40+ event creatives at TinkerHub
                    and audited Desh Keyboard as a freelance UX Designer.
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col items-center justify-center relative">
                  <CursorTag
                    label="RONNIE"
                    bg="#ECB22E"
                    text="#111212"
                    rotate="-4deg"
                    pointerSide="left"
                    className="mb-3"
                  />
                  <PolaroidCard
                    src={IMAGES.heroPortrait}
                    caption="it's me"
                    rotate="6deg"
                  />
                </div>
              </div>
            </SelectionBox>
          </section>

          {/* 2. EXPERIENCE & CERTIFICATIONS FRAME (Cyan Figma Frame) */}
          <section id="section-story" className="about-reveal">
            <SelectionBox
              color="#36C5F0"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#36C5F0"
              handleSize={10}
              tag="EXPERIENCE & LEARNING"
              tagBg="#36C5F0"
              tagText="#111212"
              className="bg-white/90 p-6 sm:p-10 md:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-5">
                {ABOUT_EXPERIENCE.map((item, idx) => (
                  <div
                    key={item.org}
                    className={`p-6 border border-[#111212]/10 sticky-note-shadow ${
                      idx === 0 ? 'bg-[#A1DFC5]' : 'bg-[#A4E5F8]'
                    }`}
                  >
                    <p className="font-mono text-[11px] font-medium uppercase text-[#111212]/70">
                      {item.role}
                    </p>
                    <h2 className="mt-1.5 font-editorial text-[22px] font-semibold tracking-[-0.02em] text-[#111212]">
                      {item.org}
                    </h2>
                    <p className="mt-3 font-editorial text-[14px] leading-[1.55] text-[#111212]/85">
                      {item.description}
                    </p>
                  </div>
                ))}

                {ABOUT_CERTIFICATIONS.map((cert, idx) => (
                  <div
                    key={cert.title}
                    className={`p-6 border border-[#111212]/10 sticky-note-shadow ${
                      idx === 0 ? 'bg-[#F5DDA1]' : 'bg-[#FABED1]'
                    }`}
                  >
                    <p className="font-mono text-[11px] font-medium uppercase text-[#111212]/70">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#111212]">
                      {cert.title}
                    </h3>
                    <p className="mt-2.5 font-editorial text-[14px] leading-[1.5] text-[#111212]/85">
                      {cert.description}
                    </p>
                  </div>
                ))}

                {RESUME_ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.title}
                    className="p-6 border border-[#111212]/10 sticky-note-shadow"
                    style={{ backgroundColor: ach.bg }}
                  >
                    <p className="font-mono text-[11px] font-medium uppercase text-[#111212]/70">
                      {ach.meta}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#111212]">
                      {ach.title}
                    </h3>
                    <p className="mt-2.5 font-editorial text-[14px] leading-[1.5] text-[#111212]/85">
                      {ach.description}
                    </p>
                  </div>
                ))}
              </div>
            </SelectionBox>
          </section>

          {/* 3. WORK PRINCIPLES FRAME (Magenta Pink Figma Frame) */}
          <section id="section-work" className="about-reveal">
            <SelectionBox
              color="#E01E5A"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#E01E5A"
              handleSize={10}
              tag="WHAT DRIVES MY WORK"
              tagBg="#E01E5A"
              tagText="#FFFFFF"
              className="bg-white/90 p-6 sm:p-10 md:p-12"
            >
              <div className="space-y-10">
                {WORK_PRINCIPLES.map((item) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-6"
                  >
                    {item.side === 'right' && (
                      <div className="hidden md:flex md:col-span-5 items-center justify-end gap-3 pr-2">
                        <span className="font-hand text-[26px] -rotate-3 text-[#111212]">
                          {item.note}
                        </span>
                        <svg viewBox="0 0 60 28" className="w-12 h-6 text-[#111212]" fill="none" aria-hidden="true">
                          <path d="M4 16 C22 6, 40 6, 54 14" stroke="currentColor" strokeWidth="1.4" />
                          <path d="M46 9 L55 14 L46 19" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </div>
                    )}

                    <div
                      className="md:col-span-7 p-6 md:p-8"
                      style={{ backgroundColor: item.bg }}
                    >
                      <h3 className="font-editorial text-[26px] md:text-[34px] font-medium leading-[1.12] tracking-[-0.03em] text-[#111212]">
                        {item.title}
                      </h3>
                      <p className="mt-3 font-editorial text-[15px] leading-[1.5] text-[#111212]/85">
                        {item.body}
                      </p>
                    </div>

                    {item.side === 'left' && (
                      <div className="hidden md:flex md:col-span-5 items-center gap-3 pl-2">
                        <svg viewBox="0 0 60 28" className="w-12 h-6 text-[#111212]" fill="none" aria-hidden="true">
                          <path d="M4 10 C18 20, 38 20, 54 14" stroke="currentColor" strokeWidth="1.4" />
                          <path d="M46 9 L55 14 L46 20" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                        <span className="font-hand text-[26px] -rotate-6 text-[#111212]">
                          {item.note}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SelectionBox>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
