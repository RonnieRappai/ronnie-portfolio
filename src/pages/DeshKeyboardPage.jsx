import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  CheckCircle,
  FileImage,
  WarningCircle,
} from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ScrubParagraph from '../components/ScrubParagraph';
import SeoHead from '../components/SeoHead';
import {
  SelectionBox,
  FolderBadge,
  FolderCard,
  QuoteIllustration,
  ViewProjectLink,
  CASE_STUDY_BOX_HOVER as BOX_INTERACT,
  CASE_STUDY_BOX_HOVER_SOFT as BOX_INTERACT_SOFT,
  CaseStudyEditorialHeading as EditorialHeading,
  CaseStudyShotFrame as SquareShotFrame,
} from '../components/NudgePrimitives';
import { SkeletonImg } from '../components/SkeletonUI';
import { DESH_KEYBOARD_DATA, IMAGES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function DeshKeyboardPage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.dk-enter',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        gsap.utils.toArray('.cs-reveal-heading').forEach((wrap) => {
          const line = wrap.querySelector('.cs-heading-line');
          if (line) {
            gsap.fromTo(
              line,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: wrap, start: 'top 90%', once: true },
              }
            );
          }
        });

        // Keep SelectionBox corner handles static at 100% size; softly fade inner media only
        gsap.utils.toArray('.cs-shot-media').forEach((media) => {
          gsap.fromTo(
            media,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.45,
              ease: 'power2.out',
              scrollTrigger: { trigger: media, start: 'top 92%', once: true },
            }
          );
        });

        gsap.utils.toArray('.dk-reveal-item').forEach((item) => {
          gsap.fromTo(
            item,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: item, start: 'top 98%', once: true },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          '.dk-enter, .cs-reveal-heading, .cs-heading-line, .cs-shot-media, .dk-reveal-item',
          { y: 0, opacity: 1 }
        );
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const stickies = [
    { label: 'ROLE', val: DESH_KEYBOARD_DATA.overview.role, bg: '#A4E5F8', rot: '-2deg' },
    { label: 'PROJECT TYPE', val: DESH_KEYBOARD_DATA.overview.type, bg: '#F5DDA1', rot: '1.8deg' },
    { label: 'FOCUS', val: DESH_KEYBOARD_DATA.overview.focus, bg: '#A1DFC5', rot: '1.4deg' },
    { label: 'PLATFORM', val: DESH_KEYBOARD_DATA.overview.platform, bg: '#FABED1', rot: '-1.5deg' },
  ];

  const highPriorities = DESH_KEYBOARD_DATA.priorities.filter((p) => p.priority === 'HIGH');
  const mediumPriorities = DESH_KEYBOARD_DATA.priorities.filter((p) => p.priority === 'MEDIUM');

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SeoHead
        title="Desh Keyboard UX Audit & Onboarding Case Study — Ronnie Rappai"
        description="UX/UI case study by Ronnie Rappai auditing Desh Keyboard across age groups and designing optional Malayalam and audio-assisted onboarding for older and first-time users."
        path="/work/desh-keyboard"
        type="article"
        article={{
          headline: 'Desh Keyboard — UX Audit & Accessible Malayalam Onboarding',
          keywords:
            'Desh Keyboard UX audit, Ronnie Rappai, UX Designer Kerala, accessible onboarding, Malayalam keyboard UX',
        }}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/work' },
          { name: 'Desh Keyboard', path: '/work/desh-keyboard' },
        ]}
      />
      <SiteHeader />

      <main className="overflow-x-clip w-full max-w-full nudge-grid-canvas pt-10 pb-20">
        <article className="mx-auto max-w-[1260px] px-4 sm:px-6 md:px-10">
          {/* Breadcrumb */}
          <Link
            to="/work"
            className="dk-enter inline-flex items-center gap-2 font-mono text-[13px] uppercase text-[#767777] hover:text-[#111212]"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>BACK TO CASE STUDIES</span>
          </Link>

          {/* Hero Specs Header (Final screens moved cleanly into Section 06 Solution) */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="dk-enter lg:col-span-7 min-w-0">
              <div className="flex items-center gap-2 font-mono text-[13px] font-medium uppercase text-[#111212]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#36C5F0]" />
                <span>FREELANCE · EXISTING PRODUCT UX AUDIT</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                DESH KEYBOARD
                <span className="sr-only">
                  {' '}
                  — UX Audit &amp; Accessible Malayalam Onboarding Case Study by Ronnie Rappai
                </span>
              </h1>

              <p className="mt-6 max-w-[640px] font-editorial text-[22px] sm:text-[26px] lg:text-[30px] font-medium leading-[1.25] tracking-[-0.02em] text-[#111212]">
                Sometimes, the problem isn&apos;t the feature — it&apos;s finding it.
              </p>

              <ScrubParagraph
                text="I audited an existing Malayalam keyboard app, observed how different age groups interacted with it, identified usability barriers, prioritised by impact, made optional audio-first design decisions, tested with family members, and iterated from feedback."
                className="mt-5 max-w-[660px] font-editorial text-[17px] md:text-[20px] leading-[1.6] text-[#454747]"
              />

              <div className="mt-8 flex flex-wrap gap-2.5">
                {['UX AUDIT', 'AGE-GROUP OBSERVATION', 'DECISION STORIES', 'AUDIO ONBOARDING'].map(
                  (tag) => (
                    <FolderBadge key={tag} label={tag} bg="#F1F2F3" text="#111212" />
                  )
                )}
              </div>
            </div>

            {/* 2x2 Rotated Pastel Sticky Specs */}
            <div className="dk-enter lg:col-span-5 grid grid-cols-2 gap-5 p-2.5 pt-2 min-w-0">
              {stickies.map((st) => (
                <div key={st.label} className="min-w-0" style={{ transform: `rotate(${st.rot})` }}>
                  <div
                    className={`h-full border-2 border-[#111212] p-5 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                    style={{ backgroundColor: st.bg }}
                  >
                    <p className="font-mono text-[11px] md:text-[12px] font-semibold uppercase text-[#111212]/70">
                      {st.label}
                    </p>
                    <p className="mt-2 font-editorial text-[16px] md:text-[18px] font-semibold leading-snug text-[#111212]">
                      {st.val}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </header>

          {/* ==================== 10-STAGE BOXED PORTFOLIO NARRATIVE ==================== */}
          <div className="mt-20 md:mt-28 space-y-24 md:space-y-32">
            {/* 01. THE PROBLEM */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="01"
                eyebrow="THE PROBLEM"
                title={DESH_KEYBOARD_DATA.problem.heading}
                subtitle="This project focused on auditing and improving an existing Malayalam keyboard application rather than building a product from scratch."
              />

              {/* Symmetrical 2x2 Problem Point Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DESH_KEYBOARD_DATA.problem.points.map((pt, i) => (
                  <div
                    key={pt}
                    className={`dk-reveal-item h-full border-2 border-[#111212] bg-white p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] flex items-start gap-4 ${BOX_INTERACT}`}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#36C5F0] font-mono text-[12px] font-bold leading-none text-[#111212]">
                      0{i + 1}
                    </span>
                    <p className="font-editorial text-[16.5px] md:text-[18px] leading-[1.55] text-[#111212]">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>

              {/* Full-Width Quote Statement Card (Replaces "HOW MIGHT WE" pill box) */}
              <div
                className={`dk-reveal-item mt-6 border-2 border-[#111212] bg-[#A4E5F8] p-6 sm:p-8 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <QuoteIllustration className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 shrink-0" />
                  <p className="font-editorial text-[20px] sm:text-[24px] md:text-[27px] font-semibold leading-[1.35] text-[#111212]">
                    {DESH_KEYBOARD_DATA.problem.hmw}
                    <QuoteIllustration
                      closing
                      className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 align-baseline"
                    />
                  </p>
                </div>
              </div>

              {/* Paired 1:1 Existing App Audit Screenshots (Corner Box Style + Black/White Captions) */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <SquareShotFrame
                  src={DESH_KEYBOARD_DATA.auditImages.existingFlow}
                  alt="Existing Desh Keyboard Step 2 screen leading into dense layout selector"
                  tag="AUDIT 01 · SETUP DROP-OFF"
                  tagBg="#FABED1"
                  tagText="#111212"
                  handleFill="#FABED1"
                  caption="After Select Keyboard, users hit dense layout tiles without guided next steps."
                />
                <SquareShotFrame
                  src={DESH_KEYBOARD_DATA.auditImages.dualMic}
                  alt="WhatsApp screen showing green app mic vs dark keyboard voice typing mic"
                  tag="AUDIT 02 · DUAL MIC CONFLICT"
                  tagBg="#ECB22E"
                  tagText="#111212"
                  handleFill="#ECB22E"
                  caption="Two microphone icons caused older users to ask: Which one to choose?"
                />
              </div>
            </section>

            {/* 02. OBSERVING ACROSS AGE GROUPS */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="02"
                eyebrow="OBSERVING ACROSS AGE GROUPS"
                title="Understanding real behaviour across age groups"
                subtitle="While auditing the screenshots, I noticed older adults struggled even to install apps from the Play Store—so I observed how three age brackets responded to Desh Keyboard."
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {DESH_KEYBOARD_DATA.observations.map((obs) => (
                  <div
                    key={obs.group}
                    className={`dk-reveal-item h-full border-2 border-[#111212] p-6 md:p-7 shadow-[5px_5px_0_0_#111212] flex flex-col justify-between ${BOX_INTERACT}`}
                    style={{ backgroundColor: obs.bg }}
                  >
                    <div>
                      <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase leading-none text-[#111212]">
                        {obs.status}
                      </span>
                      <h3 className="mt-3.5 font-editorial text-[24px] md:text-[28px] font-semibold text-[#111212]">
                        {obs.group}
                      </h3>
                      <ul className="mt-4 space-y-2.5 font-editorial text-[16px] md:text-[17.5px] leading-[1.5] text-[#111212]/90">
                        {obs.points.map((pt) => (
                          <li key={pt}>— {pt}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-6 pt-4 border-t border-[#111212]/20 font-editorial text-[15px] md:text-[16px] leading-[1.45] text-[#111212]/90">
                      <strong className="font-semibold">Observed friction:</strong> {obs.friction}
                    </p>
                  </div>
                ))}
              </div>

              {/* Full-Width Research Scope Note matching grid width */}
              <div
                className={`dk-reveal-item mt-8 w-full border-2 border-[#111212] bg-[#F1F2F3] p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <p className="font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#454747]">
                  <strong className="text-[#111212]">Research scope note:</strong> These insights
                  reflect direct qualitative observations from the audit, rather than a
                  statistically representative large-sample study.
                </p>
              </div>
            </section>

            {/* 03. PROBLEM INVENTORY & MENTAL MODEL (ALL PROBLEMS IN BOXES + 3-CONTAINER MENTAL MODEL) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="03"
                eyebrow="PROBLEM INVENTORY"
                title="Translating user behaviour into usability barriers"
                subtitle="Grouping the observations into four usability pillars and eight specific interface failures."
              />

              {/* 4 Category Callout Boxes */}
              <div className="dk-reveal-item grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {DESH_KEYBOARD_DATA.auditCategories.map((cat) => (
                  <div
                    key={cat.category}
                    className={`h-full border-2 border-[#111212] bg-white p-5 shadow-[4px_4px_0_0_#111212] flex flex-col justify-between ${BOX_INTERACT}`}
                  >
                    <div>
                      <span
                        className="inline-flex items-center justify-center border border-[#111212] px-2.5 py-1 font-mono text-[11px] font-bold uppercase leading-none text-[#111212]"
                        style={{ backgroundColor: cat.bg }}
                      >
                        {cat.category}
                      </span>
                      <p className="mt-3.5 font-editorial text-[16.5px] md:text-[18px] leading-[1.45] text-[#111212]">
                        {cat.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 8 Findings in Crisp Two-Column Boxes */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {DESH_KEYBOARD_DATA.expandedProblems.map((prob, idx) => (
                  <div
                    key={prob}
                    className={`dk-reveal-item h-full border-2 border-[#111212] bg-[#F1F2F3]/85 p-4 sm:p-5 shadow-[3px_3px_0_0_#111212] flex items-start gap-3.5 ${BOX_INTERACT_SOFT}`}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#111212] font-mono text-[12px] font-bold leading-none text-white">
                      0{idx + 1}
                    </span>
                    <p className="font-editorial text-[16.5px] md:text-[18px] leading-[1.5] text-[#111212]">
                      {prob}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mental Model Comparison — 3 Containers per Step Following Same Layout */}
              <div className="mt-14 space-y-6">
                <div className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-3 py-1.5 font-mono text-[12px] font-bold uppercase leading-none text-white">
                  MENTAL MODEL GAP · INTERFACE VS USER BEHAVIOUR
                </div>

                {DESH_KEYBOARD_DATA.mentalModelAudit.map((row) => (
                  <div
                    key={row.step}
                    className={`dk-reveal-item border-2 border-[#111212] bg-white p-5 sm:p-6 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
                  >
                    <p className="font-mono text-[12px] md:text-[13px] font-bold uppercase text-[#111212] mb-4">
                      {row.step}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div
                        className={`border-2 border-[#111212] bg-[#F1F2F3]/75 p-4 flex flex-col justify-between ${BOX_INTERACT_SOFT}`}
                      >
                        <span className="inline-flex self-start items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase leading-none text-[#111212]">
                          INTERFACE SHOWS
                        </span>
                        <p className="mt-3 font-editorial text-[15.5px] md:text-[16.5px] leading-[1.5] text-[#454747]">
                          {row.interfaceShows}
                        </p>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#F5DDA1]/45 p-4 flex flex-col justify-between ${BOX_INTERACT_SOFT}`}
                      >
                        <span className="inline-flex self-start items-center justify-center border border-[#111212] bg-[#F5DDA1] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase leading-none text-[#111212]">
                          USER INTERPRETS
                        </span>
                        <p className="mt-3 font-editorial text-[15.5px] md:text-[16.5px] leading-[1.5] text-[#111212]">
                          {row.userThinks}
                        </p>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#FABED1]/55 p-4 flex flex-col justify-between ${BOX_INTERACT_SOFT}`}
                      >
                        <span className="inline-flex self-start items-center justify-center border border-[#111212] bg-[#FABED1] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase leading-none text-[#111212]">
                          ACTUAL ACTION
                        </span>
                        <p className="mt-3 font-editorial text-[15.5px] md:text-[16.5px] font-medium leading-[1.5] text-[#111212]">
                          {row.userDoes}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. PRIORITISING THE PROBLEMS */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="04"
                eyebrow="PRIORITISATION"
                title="What deserves attention first?"
                subtitle="Evaluated qualitatively by Impact on task completion, Frequency observed during the audit, and User Dependency—not presented as quantitative survey metrics."
              />

              <ScrubParagraph
                text="I prioritised problems based on how significantly they affected users' ability to discover and independently use existing features, rather than treating every usability issue equally."
                className="max-w-[880px] font-editorial text-[22px] md:text-[28px] font-medium leading-[1.35] text-[#111212] mb-10"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                <div>
                  <span className="inline-flex items-center justify-center border-2 border-[#111212] bg-[#FABED1] px-3 py-1.5 font-mono text-[12px] font-bold uppercase leading-none text-[#111212] mb-5">
                    HIGH PRIORITY · ADDRESS FIRST
                  </span>
                  <div className="space-y-4">
                    {highPriorities.map((item) => (
                      <div
                        key={item.problem}
                        className={`dk-reveal-item border-2 border-[#111212] bg-white p-5 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <h3 className="font-editorial text-[20px] md:text-[22px] font-semibold text-[#111212]">
                          {item.problem}
                        </h3>
                        <p className="mt-1.5 font-editorial text-[16px] md:text-[17.5px] leading-[1.55] text-[#454747]">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="inline-flex items-center justify-center border-2 border-[#111212] bg-[#F5DDA1] px-3 py-1.5 font-mono text-[12px] font-bold uppercase leading-none text-[#111212] mb-5">
                    MEDIUM PRIORITY · SUPPORTING IMPROVEMENTS
                  </span>
                  <div className="space-y-4">
                    {mediumPriorities.map((item) => (
                      <div
                        key={item.problem}
                        className={`dk-reveal-item border-2 border-[#111212] bg-white p-5 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <h3 className="font-editorial text-[20px] md:text-[22px] font-semibold text-[#111212]">
                          {item.problem}
                        </h3>
                        <p className="mt-1.5 font-editorial text-[16px] md:text-[17.5px] leading-[1.55] text-[#454747]">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 05. DECISION STORIES (CONTAINERS + CORNER-BOX IMAGES + CLEAR SUPPORTING COPY) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="05"
                eyebrow="DECISION STORIES · HIGH & MEDIUM"
                title="Turning findings into deliberate trade-offs"
                subtitle="Rather than presenting final screens in isolation, each decision documents the real usability bottleneck, the alternatives considered, the trade-offs accepted, and what testing revealed."
              />

              <div className="space-y-16 md:space-y-20">
                {DESH_KEYBOARD_DATA.decisionStories.map((story) => (
                  <div
                    key={story.no}
                    className={`border-2 border-[#111212] bg-white p-5 sm:p-8 md:p-10 shadow-[6px_6px_0_0_#111212] ${BOX_INTERACT}`}
                  >
                    <div className="dk-reveal-item flex flex-wrap items-center justify-between gap-3 pb-6 border-b-2 border-[#111212]/15 mb-8">
                      <div>
                        <span className="font-mono text-[12px] md:text-[13px] font-bold uppercase text-[#767777]">
                          {story.no}
                        </span>
                        <h3 className="mt-1 font-editorial text-[25px] sm:text-[30px] lg:text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111212]">
                          {story.title}
                        </h3>
                      </div>
                      <span
                        className="inline-flex items-center justify-center border border-[#111212] px-3 py-1.5 font-mono text-[11.5px] font-bold uppercase leading-none text-[#111212]"
                        style={{ backgroundColor: story.badgeBg }}
                      >
                        {story.priority}
                      </span>
                    </div>

                    {/* Paired Problem & Solution Images inside Landing-Page Corner SelectionBoxes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      <SquareShotFrame
                        src={story.problemImage}
                        alt={`${story.no} problem: ${story.problemCaption}`}
                        tag={story.problemTag}
                        tagBg="#FABED1"
                        tagText="#111212"
                        borderColor="#111212"
                        handleFill="#FABED1"
                        caption={story.problemCaption}
                      />
                      <SquareShotFrame
                        src={story.solutionImage}
                        alt={`${story.no} solution: ${story.solutionCaption}`}
                        tag={story.solutionTag}
                        tagBg="#A1DFC5"
                        tagText="#111212"
                        borderColor="#111212"
                        handleFill="#A1DFC5"
                        caption={story.solutionCaption}
                      />
                    </div>

                    {/* 2x2 Boxed Narrative Containers */}
                    <div className="dk-reveal-item grid grid-cols-1 md:grid-cols-2 gap-5 font-editorial text-[15.5px] md:text-[17px] leading-[1.58]">
                      <div
                        className={`border-2 border-[#111212] bg-[#FABED1]/35 p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-3">
                          THE PROBLEM &amp; EVIDENCE
                        </span>
                        <p className="font-medium text-[#111212]">{story.problem}</p>
                        <p className="mt-2.5 text-[#454747]">{story.evidence}</p>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#F1F2F3] p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-3">
                          OPTIONS CONSIDERED
                        </span>
                        <ul className="space-y-2 text-[#111212]">
                          {story.options.map((opt) => (
                            <li
                              key={opt}
                              className="border border-[#111212]/20 bg-white px-3.5 py-2 text-[15px] leading-[1.45] text-[#454747]"
                            >
                              {opt}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#A4E5F8]/45 p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-[#36C5F0] px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-3">
                          THE DECISION &amp; WHY
                        </span>
                        <p className="font-semibold text-[#111212]">{story.decision}</p>
                        <p className="mt-2.5 text-[#454747]">{story.why}</p>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#F5DDA1]/45 p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-[#ECB22E] px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-3">
                          TRADE-OFF &amp; VALIDATION
                        </span>
                        <p className="text-[#454747]">{story.tradeOff}</p>
                        <p className="mt-2.5 font-medium text-[#111212]">{story.validation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 06. SHOWING THE DESIGNS (UNIFORM LEFT-IMAGE / RIGHT-CARDS LAYOUT FOR ALL 3 STAGES) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="06"
                eyebrow="SHOWING THE DESIGNS"
                title="Three-stage Malayalam onboarding flow"
                subtitle="Every screen directly connects back to Decisions 01–04, moving users smoothly from entry choice to hands-on guided practice."
              />

              <div className="space-y-16 md:space-y-20">
                {DESH_KEYBOARD_DATA.designStages.map((stg, idx) => (
                  <div
                    key={stg.stage}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                  >
                    <div className="lg:col-span-6 min-w-0">
                      <SquareShotFrame
                        src={stg.image}
                        alt={stg.title}
                        tag={stg.stage}
                        tagBg={idx === 0 ? '#36C5F0' : idx === 1 ? '#F5DDA1' : '#A1DFC5'}
                        tagText="#111212"
                        handleFill={idx === 0 ? '#36C5F0' : idx === 1 ? '#F5DDA1' : '#A1DFC5'}
                      />
                    </div>

                    <div className="dk-reveal-item lg:col-span-6 min-w-0 space-y-5">
                      <div
                        className={`border-2 border-[#111212] bg-white p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase leading-none text-white">
                          REPRESENTS {stg.represents}
                        </span>
                        <h3 className="mt-4 font-editorial text-[26px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111212]">
                          {stg.title}
                        </h3>
                        <p className="mt-3 font-editorial text-[16.5px] md:text-[18.5px] leading-[1.6] text-[#454747]">
                          {stg.summary}
                        </p>
                      </div>

                      <ul className="space-y-3 font-editorial text-[15.5px] md:text-[17px] text-[#111212]">
                        {stg.annotations.map((ann, aIdx) => (
                          <li
                            key={ann}
                            className={`border-2 border-[#111212] bg-[#F1F2F3] p-4 shadow-[3px_3px_0_0_#111212] flex items-start gap-3 ${BOX_INTERACT_SOFT}`}
                          >
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[#111212] bg-[#36C5F0] font-mono text-[11px] font-bold leading-none text-[#111212]">
                              0{aIdx + 1}
                            </span>
                            <span className="leading-[1.45]">{ann}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 07. AUDITING & FEEDBACK (BALANCED 2x2 GRID + KEY VALIDATION FINDING + RED ISSUE LABELS) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="07"
                eyebrow="AUDITING & FEEDBACK"
                title="Did the first design actually work?"
                subtitle="Testing the initial prototype with my mother and father immediately uncovered a mismatch between how clear the screen looked and how users actually acted."
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-5 min-w-0">
                  <SquareShotFrame
                    src={DESH_KEYBOARD_DATA.auditImages.initialDesign}
                    alt="Initial Malayalam onboarding design tested with family members"
                    tag="ISSUE · TEXT-ONLY SCREEN SKIPPED"
                    tagBg="#E01E5A"
                    tagText="#FFFFFF"
                    handleFill="#E01E5A"
                    caption="Initial test screen: family members bypassed the explanation text and tapped directly on the buttons."
                  />
                </div>

                <div className="lg:col-span-7 min-w-0 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {DESH_KEYBOARD_DATA.firstAudit.map((row) => (
                      <div
                        key={row.tested}
                        className={`dk-reveal-item h-full border-2 border-[#111212] bg-white p-5 shadow-[4px_4px_0_0_#111212] flex flex-col justify-between gap-3 ${BOX_INTERACT}`}
                      >
                        <div>
                          <span
                            className={`inline-flex items-center gap-1.5 border border-[#111212] px-2.5 py-1 font-mono text-[10px] font-bold uppercase leading-none ${
                              row.isIssue
                                ? 'bg-[#E01E5A] text-white'
                                : 'bg-[#A1DFC5] text-[#111212]'
                            }`}
                          >
                            {row.isIssue && <WarningCircle size={12} weight="fill" />}
                            <span>{row.issueLabel}</span>
                          </span>
                          <p className="mt-3 font-mono text-[11px] font-bold uppercase text-[#767777]">
                            {row.tested}
                          </p>
                        </div>
                        <p className="font-editorial text-[16px] md:text-[17.5px] leading-[1.45] text-[#111212]">
                          {row.observed}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`dk-reveal-item border-2 border-[#111212] bg-[#F5DDA1] p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                  >
                    <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase leading-none text-[#111212]">
                      KEY VALIDATION FINDING
                    </span>
                    <p className="mt-3 font-editorial text-[19px] md:text-[22px] font-semibold leading-[1.4] text-[#111212]">
                      &ldquo;The initial design looked straightforward, but observing actual
                      interactions revealed that users were not engaging with the
                      instructions as I expected.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 08. ITERATION & RE-AUDITING (BOXED CONTAINERS) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="08"
                eyebrow="ITERATION & RE-AUDITING"
                title="Responding to evidence from real testing"
                subtitle="Rather than defending the text-heavy screen, I shifted to audio-supported onboarding and guided live interaction."
              />

              {/* Paired 1:1 Before vs After */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <SquareShotFrame
                  src={DESH_KEYBOARD_DATA.auditImages.initialDesign}
                  alt="Before: Initial text-only design skipped by family testers"
                  tag="BEFORE · SKIPPED WRITTEN TEXT"
                  tagBg="#E01E5A"
                  tagText="#FFFFFF"
                  handleFill="#E01E5A"
                  caption="Parents skipped reading written Malayalam paragraphs and tapped actions immediately."
                />
                <SquareShotFrame
                  src={DESH_KEYBOARD_DATA.auditImages.audioFix}
                  alt="After: Audio speaker button added for navigating each onboarding screen"
                  tag="AFTER · AUDIO ASSISTANCE ADDED"
                  tagBg="#A1DFC5"
                  tagText="#111212"
                  handleFill="#A1DFC5"
                  caption="Adding visible audio guidance enabled testers to follow steps independently on retest."
                />
              </div>

              {/* Iteration 01 & 02 Containers */}
              <div className="space-y-6 mb-12">
                {DESH_KEYBOARD_DATA.iterations.map((it) => (
                  <div
                    key={it.no}
                    className={`dk-reveal-item border-2 border-[#111212] bg-white p-6 sm:p-7 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
                  >
                    <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#111212]/15 mb-5">
                      <span className="inline-flex items-center justify-center border border-[#111212] bg-[#36C5F0] px-3 py-1 font-mono text-[11px] font-bold uppercase leading-none text-[#111212]">
                        {it.no}
                      </span>
                      <h3 className="font-editorial text-[21px] md:text-[24px] font-semibold text-[#111212]">
                        {it.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-editorial text-[15.5px] md:text-[17px] leading-[1.55]">
                      <div
                        className={`border-2 border-[#111212] bg-[#FABED1]/40 p-4 ${BOX_INTERACT_SOFT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-2.5">
                          BEFORE
                        </span>
                        <p className="text-[#454747]">{it.before}</p>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#A1DFC5]/45 p-4 ${BOX_INTERACT_SOFT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-2.5">
                          AFTER
                        </span>
                        <p className="font-medium text-[#111212]">{it.after}</p>
                      </div>

                      <div
                        className={`border-2 border-[#111212] bg-[#F1F2F3] p-4 ${BOX_INTERACT_SOFT}`}
                      >
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212] mb-2.5">
                          WHY IT MATTERED
                        </span>
                        <p className="text-[#454747]">{it.why}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Re-audit Honest Checklist in Boxes */}
              <div
                className={`dk-reveal-item border-2 border-[#111212] bg-[#F1F2F3]/75 p-5 sm:p-7 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <span className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-3 py-1.5 font-mono text-[11.5px] font-bold uppercase leading-none text-white mb-5">
                  RE-AUDIT CHECKLIST · HONEST VALIDATION STATUS
                </span>
                <div className="space-y-3">
                  {DESH_KEYBOARD_DATA.reauditChecklist.map((row) => (
                    <div
                      key={row.criterion}
                      className={`border-2 border-[#111212] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${BOX_INTERACT_SOFT}`}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle
                          size={20}
                          weight="fill"
                          className={`shrink-0 mt-1 ${
                            row.observed ? 'text-[#1C6B43]' : 'text-[#767777]'
                          }`}
                        />
                        <div>
                          <p className="font-editorial text-[17px] md:text-[18.5px] font-semibold text-[#111212]">
                            {row.criterion}
                          </p>
                          <p className="font-editorial text-[15px] md:text-[16.5px] text-[#454747]">
                            {row.check}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 self-start sm:self-center inline-flex items-center justify-center border border-[#111212] px-3 py-1.5 text-center font-mono text-[10.5px] font-bold uppercase leading-none ${
                          row.observed
                            ? 'bg-[#A1DFC5] text-[#111212]'
                            : 'bg-[#F5DDA1] text-[#111212]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 09. WHY THIS WORKS (BOXED OUTCOME GRID) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="09"
                eyebrow="WHY THIS WORKS"
                title="Connecting design decisions to UX outcomes"
                subtitle="Improved discoverability and first-use confidence are framed as expected contributions toward stronger user retention rather than claimed statistical metrics."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
                {DESH_KEYBOARD_DATA.whyThisWorks.map((item, idx) => (
                  <div
                    key={item.num}
                    className={`dk-reveal-item h-full border-2 border-[#111212] bg-white p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT} ${
                      idx === DESH_KEYBOARD_DATA.whyThisWorks.length - 1 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#36C5F0] font-mono text-[12px] font-bold leading-none text-[#111212]">
                        {item.num}
                      </span>
                      <h3 className="font-editorial text-[20px] md:text-[23px] font-semibold text-[#111212]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#454747]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={`dk-reveal-item border-2 border-[#111212] bg-[#111212] p-7 sm:p-10 text-white shadow-[5px_5px_0_0_#36C5F0] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#36C5F0]`}
              >
                <p className="font-mono text-[12px] uppercase text-[#36C5F0]">
                  CLOSING TAKEAWAY
                </p>
                <ScrubParagraph
                  text="The goal wasn't to add more features to Desh Keyboard. It was to make the existing features easier to understand, discover and use."
                  className="mt-3 font-editorial text-[22px] sm:text-[28px] lg:text-[32px] font-medium leading-[1.3] text-white"
                />
              </div>
            </section>

            {/* 10. WHAT I LEARNED */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="10"
                eyebrow="WHAT I LEARNED"
                title="Beyond designing screens"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {DESH_KEYBOARD_DATA.lessonsLearned.map((lesson, idx) => (
                  <div
                    key={lesson.num}
                    className={`dk-reveal-item h-full border-2 border-[#111212] p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                    style={{
                      backgroundColor: [
                        '#A4E5F8',
                        '#F5DDA1',
                        '#A1DFC5',
                        '#FABED1',
                        '#F1F2F3',
                        '#A4E5F8',
                      ][idx % 6],
                    }}
                  >
                    <span className="font-mono text-[12px] font-bold text-[#111212]/70">
                      {lesson.num}
                    </span>
                    <h3 className="mt-2 font-editorial text-[20px] md:text-[22px] font-semibold text-[#111212]">
                      {lesson.title}
                    </h3>
                    <p className="mt-2 font-editorial text-[16px] md:text-[17px] leading-[1.5] text-[#111212]/85">
                      {lesson.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Next Case Study (Exact Landing Page Project Card Proportions) */}
          <section className="dk-reveal-item mx-auto max-w-[1260px] mt-28">
            <p className="font-hand text-[32px] text-[#111212] mb-2">
              next case study
            </p>
            <Link
              to="/work/samsgec"
              aria-label="Open Samsgec case study"
              className="block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#36C5F0] focus-visible:outline-offset-4"
              data-cursor-invert="true"
            >
              <FolderCard
                tabLabel="NEXT PROJECT"
                tabOffsetIndex={0}
                bgColor="#111212"
                textColor="#FFFFFF"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 p-5 sm:p-6 md:p-7 lg:py-10 lg:px-9 md:min-h-[440px] lg:min-h-[520px] items-stretch">
                  <div className="md:col-span-6 h-full flex flex-col justify-between gap-5 min-h-0">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[-0.02em] opacity-85">
                        <span className="h-2.5 w-2.5 rounded-full shrink-0 bg-white" />
                        <span>PRODUCT UX · WEB APP</span>
                      </div>

                      <h3 className="mt-2.5 sm:mt-3 font-editorial text-[clamp(1.6rem,2.65vw,2.65rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                        Samsgec
                      </h3>

                      <div className="mt-4 sm:mt-5 w-full max-w-[560px] flex items-start gap-2.5 sm:gap-3">
                        <QuoteIllustration
                          dark
                          className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 lg:h-10 lg:w-11 shrink-0"
                        />

                        <p className="font-editorial text-[22px] sm:text-[24px] md:text-[24px] lg:text-[30px] xl:text-[33px] font-semibold leading-[1.18] tracking-[-0.025em]">
                          Results are published. But accessing them shouldn&apos;t be a struggle.
                          <QuoteIllustration
                            dark
                            closing
                            className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 lg:h-10 lg:w-11 align-baseline"
                          />
                        </p>
                      </div>

                      <div className="mt-5 sm:mt-6">
                        <ViewProjectLink asLabel light />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-2">
                      {['SYSTEMS UX', 'AUTOMATION'].map((tag) => (
                        <FolderBadge key={tag} label={tag} bg="#FFFFFF" text="#111212" />
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-6 h-full flex items-center justify-center p-2.5 min-h-0 min-w-0">
                    <SelectionBox
                      color="#FFFFFF"
                      strokeWidth={2}
                      handleFill="#111212"
                      handleBorder="#FFFFFF"
                      handleSize={16}
                      className="w-full aspect-square sm:aspect-[6/5] md:aspect-auto md:h-[clamp(330px,46vh,420px)] lg:h-[clamp(390px,54vh,500px)] overflow-visible"
                    >
                      <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-tight bg-white text-[#111212]">
                          <FileImage size={13} weight="fill" />
                          <span>IMAGE.JPG</span>
                        </div>

                        <SkeletonImg
                          src={IMAGES.samsgecProjectCover}
                          alt="Samsgec KTU Result parser interface on laptop"
                          loading="lazy"
                          className="h-full w-full object-cover object-[48%_46%] scale-[1.14]"
                        />
                      </div>
                    </SelectionBox>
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
