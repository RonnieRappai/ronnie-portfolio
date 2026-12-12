import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowUpRight,
  SpeakerHigh,
  CheckCircle,
} from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import {
  SelectionBox,
  FolderBadge,
  FolderCard,
} from '../components/NudgePrimitives';
import { DeshKeyboardVisual, SamsgecVisual } from '../components/CaseStudyMockups';
import { DESH_KEYBOARD_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function DeshKeyboardPage() {
  const pageRef = useRef(null);
  const [onboardingChoice, setOnboardingChoice] = useState('help');
  const [audioReplayCount, setAudioReplayCount] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.dk-enter',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
        );

        gsap.utils.toArray('.dk-section').forEach((sec) => {
          gsap.fromTo(
            sec,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: { trigger: sec, start: 'top 84%' },
            }
          );
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.dk-enter, .dk-section', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const stickies = [
    {
      label: 'ROLE',
      val: DESH_KEYBOARD_DATA.overview.role,
      bg: '#A4E5F8',
      rot: '-2.5deg',
    },
    {
      label: 'PROJECT TYPE',
      val: DESH_KEYBOARD_DATA.overview.type,
      bg: '#F5DDA1',
      rot: '2deg',
    },
    {
      label: 'FOCUS',
      val: 'Discoverability & Audio UX',
      bg: '#A1DFC5',
      rot: '1.5deg',
    },
    {
      label: 'PLATFORM',
      val: DESH_KEYBOARD_DATA.overview.platform,
      bg: '#FABED1',
      rot: '-1.5deg',
    },
  ];

  const allDecisions = [
    ...DESH_KEYBOARD_DATA.priorities.p1.map((d) => ({ ...d, tier: 'P1 · HIGH IMPACT', bg: '#A4E5F8' })),
    ...DESH_KEYBOARD_DATA.priorities.p2.map((d) => ({ ...d, tier: 'P2 · SUPPORTING', bg: '#F5DDA1' })),
    ...DESH_KEYBOARD_DATA.priorities.p3.map((d) => ({ ...d, tier: 'P3 · INTERACTION', bg: '#A1DFC5' })),
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas pt-10 pb-16">
        <article className="mx-auto max-w-[1160px] px-4 md:px-10">
          {/* Breadcrumb */}
          <Link
            to="/work"
            className="dk-enter inline-flex items-center gap-2 font-mono text-[12px] uppercase text-[#767777] hover:text-[#111212]"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>BACK TO CASE STUDIES</span>
          </Link>

          {/* Hero Specs Header matching Nudge Case Study Reference */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="dk-enter lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-[12px] font-medium uppercase text-[#111212]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#36C5F0]" />
                <span>FREELANCE · MOBILE UX AUDIT</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,6.4vw,5.2rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                DESH KEYBOARD
              </h1>

              <p className="mt-5 max-w-[540px] font-editorial text-[20px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111212]">
                Sometimes, the problem isn&apos;t the feature — it&apos;s finding it.
              </p>

              <p className="mt-4 max-w-[560px] font-editorial text-[16px] leading-[1.55] text-[#454747]">
                A usability-focused improvement exploring how better discoverability,
                optional Malayalam-first paths, and repeatable audio guidance help
                older adults and first-time users unlock essential features.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {['UX AUDIT', 'DISCOVERABILITY', 'ACCESSIBILITY', 'ONBOARDING'].map(
                  (tag) => (
                    <FolderBadge key={tag} label={tag} bg="#F1F2F3" text="#111212" />
                  )
                )}
              </div>
            </div>

            {/* 2x2 Rotated Pastel Sticky Specs */}
            <div className="dk-enter lg:col-span-5 grid grid-cols-2 grid-flow-dense gap-3 pt-2">
              {stickies.map((st) => (
                <div
                  key={st.label}
                  className="p-4 sticky-note-shadow"
                  style={{
                    backgroundColor: st.bg,
                    transform: `rotate(${st.rot})`,
                  }}
                >
                  <p className="font-mono text-[11px] font-medium uppercase text-[#111212]/70">
                    {st.label}
                  </p>
                  <p className="mt-1.5 font-editorial text-[15px] font-semibold leading-snug text-[#111212]">
                    {st.val}
                  </p>
                </div>
              ))}
            </div>
          </header>

          {/* Full-Width Figma Selection Framed Mockup */}
          <section className="dk-enter mt-14">
            <SelectionBox
              color="#111212"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#111212"
              handleSize={10}
              tag="PROTOTYPE PREVIEW"
              tagBg="#36C5F0"
              tagText="#111212"
              className="bg-white overflow-hidden"
            >
              <DeshKeyboardVisual />
            </SelectionBox>
          </section>

          {/* Editorial Content Flow */}
          <div className="mx-auto max-w-[820px] mt-20 space-y-20">
            {/* The Real Problem */}
            <section className="dk-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                The Real Problem
              </h2>
              <div className="mt-5 space-y-4 font-editorial text-[17px] leading-[1.6] text-[#454747]">
                <p>
                  Desh Keyboard already offered high-value capabilities like
                  Malayalam typing, Voice Typing, and quick language switching.
                  However, during the initial UX audit, first-time users—especially
                  older adults—repeatedly tapped multiple icons and long-pressed
                  keys just trying to locate basic options.
                </p>
                <p className="border-l-4 border-[#36C5F0] pl-5 font-medium text-[#111212]">
                  The challenge wasn&apos;t typing in Malayalam. It was helping
                  first-time users discover what the keyboard could already do.
                </p>
              </div>
            </section>

            {/* Qualitative Observations by Age Group */}
            <section className="dk-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                Observing Across Age Groups
              </h2>
              <p className="mt-3 font-editorial text-[16px] leading-[1.55] text-[#454747]">
                Qualitative sessions with smartphone users revealed a clear drop in
                self-guided feature discovery past age 40.
              </p>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 grid-flow-dense gap-4">
                {DESH_KEYBOARD_DATA.observations.map((obs, idx) => (
                  <div
                    key={obs.group}
                    className="p-5 border border-[#111212]/15 sticky-note-shadow"
                    style={{
                      backgroundColor: ['#A4E5F8', '#F5DDA1', '#FABED1'][idx],
                    }}
                  >
                    <p className="font-mono text-[11px] font-medium uppercase text-[#111212]/75">
                      COHORT
                    </p>
                    <h3 className="mt-1 font-editorial text-[19px] font-semibold text-[#111212]">
                      {obs.group}
                    </h3>
                    <ul className="mt-3 space-y-2 font-editorial text-[14px] leading-[1.45] text-[#111212]/90">
                      {obs.points.map((pt) => (
                        <li key={pt}>— {pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Four Key Findings */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 grid-flow-dense gap-4">
                {DESH_KEYBOARD_DATA.findings.map((finding) => (
                  <div
                    key={finding.title}
                    className="border border-[#E5E7EB] bg-[#F1F2F3] p-5"
                  >
                    <h3 className="font-editorial text-[17px] font-semibold text-[#111212]">
                      {finding.title}
                    </h3>
                    <p className="mt-1.5 font-editorial text-[14px] leading-[1.45] text-[#454747]">
                      {finding.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Finding the Fix: Interactive Malayalam Onboarding Demo */}
            <section className="dk-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                Finding the Fix: Optional + Audio-First
              </h2>
              <p className="mt-3 font-editorial text-[16px] leading-[1.55] text-[#454747]">
                Testing written screens with my parents exposed a flaw right away:
                they skipped paragraphs and tapped straight for buttons. Pairing
                Malayalam action labels with repeatable voice prompts solved it on
                retest.
              </p>

              <div className="mt-7">
                <SelectionBox
                  color="#36C5F0"
                  strokeWidth={1.5}
                  handleFill="#36C5F0"
                  handleBorder="#111212"
                  handleSize={9}
                  tag="INTERACTIVE FLOW CHECK"
                  tagBg="#ECB22E"
                  tagText="#111212"
                  className="bg-white p-6 md:p-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-6 space-y-4">
                      <p className="font-mono text-[11px] uppercase text-[#767777]">
                        CHOOSE USER PATH
                      </p>
                      <div className="flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setOnboardingChoice('help')}
                          className={`flex items-center justify-between border-2 border-[#111212] px-4 py-3 text-left font-editorial text-[15px] font-semibold transition-colors ${
                            onboardingChoice === 'help'
                              ? 'bg-[#36C5F0] text-[#111212]'
                              : 'bg-white text-[#111212] hover:bg-[#F1F2F3]'
                          }`}
                        >
                          <span>സഹായം വേണം (Need Help)</span>
                          <span className="font-mono text-[11px] uppercase">
                            GUIDED
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setOnboardingChoice('skip')}
                          className={`flex items-center justify-between border-2 border-[#111212] px-4 py-3 text-left font-editorial text-[15px] font-semibold transition-colors ${
                            onboardingChoice === 'skip'
                              ? 'bg-[#111212] text-white'
                              : 'bg-white text-[#111212] hover:bg-[#F1F2F3]'
                          }`}
                        >
                          <span>ഇപ്പോൾ വേണ്ട (Not Now)</span>
                          <span className="font-mono text-[11px] uppercase">
                            SKIP
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-6 border border-[#E5E7EB] bg-[#F1F2F3] p-5">
                      {onboardingChoice === 'help' ? (
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="bg-[#A1DFC5] px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase">
                              AUDIO PROMPT ACTIVE
                            </span>
                            <button
                              type="button"
                              onClick={() => setAudioReplayCount((c) => c + 1)}
                              className="inline-flex items-center gap-1.5 border border-[#111212] bg-white px-2.5 py-1 font-mono text-[11px] uppercase hover:bg-[#ECB22E]"
                            >
                              <SpeakerHigh size={13} weight="bold" />
                              <span>REPLAY ({audioReplayCount})</span>
                            </button>
                          </div>
                          <p className="mt-4 font-editorial text-[16px] font-medium text-[#111212]">
                            &ldquo;വോയിസ് ടൈപ്പിംഗ് ഉപയോഗിക്കാൻ മൈക്ക് ബട്ടൺ അമർത്തുക.&rdquo;
                          </p>
                          <p className="mt-2 font-editorial text-[13px] text-[#454747]">
                            Focused single-feature audio guidance so older adults act
                            with confidence without reading long copy.
                          </p>
                        </div>
                      ) : (
                        <div>
                          <span className="bg-[#111212] text-white px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase">
                            EXPERIENCED USER
                          </span>
                          <p className="mt-4 font-editorial text-[16px] font-medium text-[#111212] flex items-center gap-2">
                            <CheckCircle size={18} weight="fill" className="text-[#2FBC81]" />
                            <span>Direct Keyboard Access</span>
                          </p>
                          <p className="mt-2 font-editorial text-[13px] text-[#454747]">
                            Zero forced tutorials—familiar users enter Malayalam
                            typing immediately without friction.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </SelectionBox>
              </div>
            </section>

            {/* Prioritised Design Decisions */}
            <section className="dk-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                Design Decisions &amp; Prioritisation
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 grid-flow-dense gap-4">
                {allDecisions.map((item) => (
                  <div
                    key={item.decision}
                    className="p-5 border border-[#111212]/10"
                    style={{ backgroundColor: item.bg }}
                  >
                    <p className="font-mono text-[10px] font-medium uppercase text-[#111212]/70">
                      {item.tier}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[18px] font-semibold leading-snug text-[#111212]">
                      {item.decision}
                    </h3>
                    <p className="mt-2 font-editorial text-[14px] text-[#111212]/80">
                      {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Decision Stories */}
            <section className="dk-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                What Actually Changed
              </h2>
              <div className="mt-6 space-y-5">
                {DESH_KEYBOARD_DATA.stories.slice(0, 4).map((story) => (
                  <div
                    key={story.title}
                    className="border border-[#E5E7EB] bg-white p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial text-[21px] font-semibold text-[#111212]">
                        {story.title}
                      </h3>
                      <span className="bg-[#F1F2F3] px-2.5 py-0.5 font-mono text-[11px] uppercase text-[#454747]">
                        {story.priority}
                      </span>
                    </div>
                    <p className="mt-3 font-editorial text-[15px] leading-[1.55] text-[#454747]">
                      <strong className="text-[#111212]">Friction:</strong>{' '}
                      {story.problem}
                    </p>
                    <p className="mt-2 font-editorial text-[15px] leading-[1.55] text-[#454747]">
                      <strong className="text-[#111212]">Outcome:</strong>{' '}
                      {story.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Next Project Card */}
          <section className="dk-section mx-auto max-w-[1160px] mt-24">
            <p className="font-hand text-[30px] text-[#111212] mb-2">
              next case study
            </p>
            <Link to="/work/samsgec" className="block group" data-cursor-invert="true">
              <FolderCard
                tabLabel="NEXT PROJECT"
                tabOffsetIndex={0}
                bgColor="#111212"
                textColor="#FFFFFF"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-10 items-center">
                  <div className="md:col-span-6">
                    <h3 className="font-editorial text-[34px] md:text-[46px] font-medium leading-[1.08] tracking-[-0.03em]">
                      Samsgec
                    </h3>
                    <p className="mt-3 font-editorial text-[16px] text-white/80 max-w-md">
                      Automated KTU PDF result parsing and batch directory sync
                      serving 1,253 students across 18 batches.
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 border-b border-white/70 pb-1 font-mono text-[12px] uppercase">
                      <span>READ CASE STUDY</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </span>
                  </div>
                  <div className="md:col-span-6 overflow-hidden border border-white/25">
                    <SamsgecVisual compact />
                  </div>
                </div>
              </FolderCard>
            </Link>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
