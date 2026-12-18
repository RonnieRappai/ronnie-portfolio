import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ScrubParagraph from '../components/ScrubParagraph';
import {
  SelectionBox,
  FolderBadge,
  FolderCard,
  HandUnderline,
} from '../components/NudgePrimitives';
import { SamsgecVisual } from '../components/CaseStudyMockups';
import { DESH_KEYBOARD_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function SquareShotFrame({
  src,
  alt,
  tag,
  tagBg = '#111212',
  tagText = '#FFFFFF',
  borderColor = '#111212',
  handleFill = '#FFFFFF',
  caption,
}) {
  return (
    <div className="dk-reveal-image">
      <SelectionBox
        color={borderColor}
        strokeWidth={2}
        handleFill={handleFill}
        handleBorder="#111212"
        handleSize={12}
        className="w-full aspect-square bg-white overflow-visible"
      >
        <div className="absolute inset-0 overflow-hidden bg-white">
          {tag && (
            <span
              className="absolute left-3 top-3 z-20 px-2.5 py-1 font-mono text-[11px] lg:text-[12px] font-semibold uppercase tracking-tight"
              style={{ backgroundColor: tagBg, color: tagText }}
            >
              {tag}
            </span>
          )}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      </SelectionBox>
      {caption && (
        <p className="mt-3.5 font-editorial text-[15px] md:text-[17px] leading-[1.45] text-[#454747]">
          {caption}
        </p>
      )}
    </div>
  );
}

function EditorialHeading({ num, eyebrow, title, subtitle }) {
  return (
    <div className="dk-reveal-heading mb-10 md:mb-12">
      <div className="inline-flex items-center gap-2 font-mono text-[12px] md:text-[13px] font-semibold uppercase tracking-wider text-[#111212]">
        <span className="inline-block bg-[#111212] px-2.5 py-0.5 text-[#36C5F0]">
          {num}
        </span>
        <span>{eyebrow}</span>
      </div>

      <h2 className="dk-heading-line mt-4 font-editorial text-[32px] sm:text-[42px] lg:text-[52px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111212]">
        {title}
      </h2>
      <HandUnderline className="dk-heading-underline mt-2.5 w-32 h-3 text-[#36C5F0]" />

      {subtitle && (
        <p className="mt-5 max-w-[780px] font-editorial text-[17px] md:text-[20px] leading-[1.55] text-[#454747]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function DeshKeyboardPage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.dk-enter',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
        );

        gsap.utils.toArray('.dk-reveal-heading').forEach((wrap) => {
          const line = wrap.querySelector('.dk-heading-line');
          const underline = wrap.querySelector('.dk-heading-underline');
          const tl = gsap.timeline({
            scrollTrigger: { trigger: wrap, start: 'top 90%', once: true },
          });
          if (line) {
            tl.fromTo(
              line,
              { y: 32, opacity: 0, scale: 0.98 },
              { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' }
            );
          }
          if (underline) {
            tl.fromTo(
              underline,
              { scaleX: 0, transformOrigin: 'left center' },
              { scaleX: 1, duration: 0.5, ease: 'power2.out' },
              '-=0.3'
            );
          }
        });

        gsap.utils.toArray('.dk-reveal-image').forEach((panel) => {
          gsap.fromTo(
            panel,
            { clipPath: 'inset(7% 0% 7% 0%)', y: 22, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: 'power3.out',
              scrollTrigger: { trigger: panel, start: 'top 92%', once: true },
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
              duration: 0.58,
              ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 94%', once: true },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          '.dk-enter, .dk-reveal-heading, .dk-heading-line, .dk-reveal-image, .dk-reveal-item',
          { y: 0, opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
        );
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const stickies = [
    { label: 'ROLE', val: DESH_KEYBOARD_DATA.overview.role, bg: '#A4E5F8', rot: '-2.5deg' },
    { label: 'PROJECT TYPE', val: DESH_KEYBOARD_DATA.overview.type, bg: '#F5DDA1', rot: '2deg' },
    { label: 'FOCUS', val: DESH_KEYBOARD_DATA.overview.focus, bg: '#A1DFC5', rot: '1.5deg' },
    { label: 'PLATFORM', val: DESH_KEYBOARD_DATA.overview.platform, bg: '#FABED1', rot: '-1.5deg' },
  ];

  const highPriorities = DESH_KEYBOARD_DATA.priorities.filter((p) => p.priority === 'HIGH');
  const mediumPriorities = DESH_KEYBOARD_DATA.priorities.filter((p) => p.priority === 'MEDIUM');

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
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

          {/* Hero Specs Header */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="dk-enter lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-[13px] font-medium uppercase text-[#111212]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#36C5F0]" />
                <span>FREELANCE · EXISTING PRODUCT UX AUDIT</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                DESH KEYBOARD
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
            <div className="dk-enter lg:col-span-5 grid grid-cols-2 gap-4 pt-2">
              {stickies.map((st) => (
                <div
                  key={st.label}
                  className="p-5 sticky-note-shadow"
                  style={{
                    backgroundColor: st.bg,
                    transform: `rotate(${st.rot})`,
                  }}
                >
                  <p className="font-mono text-[11px] md:text-[12px] font-semibold uppercase text-[#111212]/70">
                    {st.label}
                  </p>
                  <p className="mt-2 font-editorial text-[16px] md:text-[18px] font-semibold leading-snug text-[#111212]">
                    {st.val}
                  </p>
                </div>
              ))}
            </div>
          </header>

          {/* Hero 1:1 Visual Pair from Case Study PDF */}
          <section className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            <SquareShotFrame
              src={DESH_KEYBOARD_DATA.designStages[0].image}
              alt="Desh Keyboard redesigned Malayalam entry screen with audio control and two optional paths"
              tag="01 · REDESIGNED ENTRY"
              tagBg="#36C5F0"
              tagText="#111212"
              handleFill="#36C5F0"
            />
            <SquareShotFrame
              src={DESH_KEYBOARD_DATA.designStages[1].image}
              alt="Desh Keyboard guided typing interaction in Malayalam"
              tag="02 · GUIDED INTERACTION"
              tagBg="#111212"
              tagText="#FFFFFF"
              handleFill="#A1DFC5"
            />
          </section>

          {/* ==================== 10-STAGE EDITORIAL NARRATIVE ==================== */}
          <div className="mt-24 md:mt-32 space-y-28 md:space-y-36">
            {/* 01. THE PROBLEM */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="01"
                eyebrow="THE PROBLEM"
                title={DESH_KEYBOARD_DATA.problem.heading}
                subtitle="This project focused on auditing and improving an existing Malayalam keyboard application rather than building a product from scratch."
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <div className="divide-y divide-[#111212]/15 border-y border-[#111212]/15">
                    {DESH_KEYBOARD_DATA.problem.points.map((pt, i) => (
                      <div key={pt} className="dk-reveal-item py-4 flex items-start gap-4">
                        <span className="font-mono text-[13px] md:text-[14px] font-bold text-[#36C5F0] shrink-0 mt-1">
                          0{i + 1}
                        </span>
                        <p className="font-editorial text-[17px] md:text-[19px] leading-[1.55] text-[#111212]">
                          {pt}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="dk-reveal-item bg-[#A4E5F8] p-6 md:p-7 sticky-note-shadow -rotate-1">
                    <p className="font-mono text-[12px] font-bold uppercase text-[#111212]/75">
                      HOW MIGHT WE
                    </p>
                    <ScrubParagraph
                      text={DESH_KEYBOARD_DATA.problem.hmw}
                      className="mt-2 font-editorial text-[20px] md:text-[24px] font-semibold leading-[1.35] text-[#111212]"
                    />
                  </div>
                </div>

                {/* 1:1 Existing App Audit Screenshots */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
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
                {DESH_KEYBOARD_DATA.observations.map((obs, idx) => (
                  <div
                    key={obs.group}
                    className="dk-reveal-item p-6 md:p-7 sticky-note-shadow flex flex-col justify-between"
                    style={{
                      backgroundColor: obs.bg,
                      transform: `rotate(${['-1.2deg', '1deg', '-0.8deg'][idx]})`,
                    }}
                  >
                    <div>
                      <span className="inline-block bg-white/85 px-2.5 py-0.5 font-mono text-[11px] md:text-[12px] font-semibold uppercase text-[#111212]">
                        {obs.status}
                      </span>
                      <h3 className="mt-3 font-editorial text-[24px] md:text-[28px] font-semibold text-[#111212]">
                        {obs.group}
                      </h3>
                      <ul className="mt-4 space-y-2.5 font-editorial text-[16px] md:text-[18px] leading-[1.5] text-[#111212]/90">
                        {obs.points.map((pt) => (
                          <li key={pt}>— {pt}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-6 pt-4 border-t border-[#111212]/15 font-editorial text-[15px] md:text-[16px] leading-[1.45] text-[#111212]/85">
                      <strong className="font-semibold">Observed friction:</strong> {obs.friction}
                    </p>
                  </div>
                ))}
              </div>

              <p className="dk-reveal-item mt-8 max-w-[820px] border-l-4 border-[#111212] pl-5 font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#454747]">
                <strong className="text-[#111212]">Research scope note:</strong> These insights
                reflect direct qualitative observations from the audit, rather than a
                statistically representative large-sample study.
              </p>
            </section>

            {/* 03. LISTING THE PROBLEMS */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="03"
                eyebrow="PROBLEM INVENTORY"
                title="Translating user behaviour into usability barriers"
                subtitle="Grouping the observations into four usability pillars and eight specific interface failures."
              />

              {/* 4 Category Callouts — horizontal open columns, no heavy boxes */}
              <div className="dk-reveal-item grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10 border-b border-[#111212]/15">
                {DESH_KEYBOARD_DATA.auditCategories.map((cat) => (
                  <div key={cat.category} className="border-t-4 border-[#111212] pt-3">
                    <span
                      className="inline-block px-2.5 py-0.5 font-mono text-[11px] md:text-[12px] font-bold uppercase text-[#111212]"
                      style={{ backgroundColor: cat.bg }}
                    >
                      {cat.category}
                    </span>
                    <p className="mt-3 font-editorial text-[17px] md:text-[19px] leading-[1.45] text-[#111212]">
                      {cat.summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* 8 Findings editorial two-column list */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[#111212]/10">
                {DESH_KEYBOARD_DATA.expandedProblems.map((prob, idx) => (
                  <div
                    key={prob}
                    className="dk-reveal-item py-4 flex items-baseline gap-4"
                  >
                    <span className="font-mono text-[13px] md:text-[14px] font-bold text-[#767777] shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="font-editorial text-[17px] md:text-[19px] leading-[1.5] text-[#111212]">
                      {prob}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mental Model Comparison Rows */}
              <div className="mt-12 space-y-6">
                <p className="font-mono text-[12px] md:text-[13px] font-bold uppercase text-[#767777]">
                  MENTAL MODEL GAP · INTERFACE VS USER BEHAVIOUR
                </p>
                {DESH_KEYBOARD_DATA.mentalModelAudit.map((row) => (
                  <div
                    key={row.step}
                    className="dk-reveal-item border-t border-[#111212]/20 pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5"
                  >
                    <div className="lg:col-span-3">
                      <span className="font-mono text-[12px] md:text-[13px] font-bold uppercase text-[#111212]">
                        {row.step}
                      </span>
                    </div>
                    <div className="lg:col-span-3">
                      <span className="font-mono text-[11px] uppercase text-[#767777] block mb-1">
                        INTERFACE SHOWS
                      </span>
                      <p className="font-editorial text-[16px] md:text-[17px] leading-[1.5] text-[#454747]">
                        {row.interfaceShows}
                      </p>
                    </div>
                    <div className="lg:col-span-3">
                      <span className="font-mono text-[11px] uppercase text-[#767777] block mb-1">
                        USER INTERPRETS
                      </span>
                      <p className="font-editorial text-[16px] md:text-[17px] leading-[1.5] text-[#454747]">
                        {row.userThinks}
                      </p>
                    </div>
                    <div className="lg:col-span-3 border-l-4 border-[#FABED1] pl-4">
                      <span className="font-mono text-[11px] uppercase text-[#111212] block mb-1">
                        ACTUAL ACTION
                      </span>
                      <p className="font-editorial text-[16px] md:text-[17px] font-medium leading-[1.5] text-[#111212]">
                        {row.userDoes}
                      </p>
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
                className="max-w-[880px] font-editorial text-[22px] md:text-[28px] font-medium leading-[1.35] text-[#111212] mb-12"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                <div>
                  <div className="inline-block bg-[#FABED1] px-3 py-1 font-mono text-[12px] font-bold uppercase text-[#111212] mb-5">
                    HIGH PRIORITY · ADDRESS FIRST
                  </div>
                  <div className="divide-y divide-[#111212]/15 border-y border-[#111212]/15">
                    {highPriorities.map((item) => (
                      <div key={item.problem} className="dk-reveal-item py-5">
                        <h3 className="font-editorial text-[20px] md:text-[23px] font-semibold text-[#111212]">
                          {item.problem}
                        </h3>
                        <p className="mt-1.5 font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#454747]">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="inline-block bg-[#F5DDA1] px-3 py-1 font-mono text-[12px] font-bold uppercase text-[#111212] mb-5">
                    MEDIUM PRIORITY · SUPPORTING IMPROVEMENTS
                  </div>
                  <div className="divide-y divide-[#111212]/15 border-y border-[#111212]/15">
                    {mediumPriorities.map((item) => (
                      <div key={item.problem} className="dk-reveal-item py-5">
                        <h3 className="font-editorial text-[20px] md:text-[23px] font-semibold text-[#111212]">
                          {item.problem}
                        </h3>
                        <p className="mt-1.5 font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#454747]">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 05. DECISION STORIES (EACH WITH 1:1 PROBLEM & SOLUTION IMAGES) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="05"
                eyebrow="DECISION STORIES · HIGH & MEDIUM"
                title="Turning findings into deliberate trade-offs"
                subtitle="Each decision pairs an observed 1:1 problem screen with its corresponding 1:1 design solution, options considered, and rationale."
              />

              <div className="space-y-20 md:space-y-24">
                {DESH_KEYBOARD_DATA.decisionStories.map((story) => (
                  <div
                    key={story.no}
                    className="border-t-2 border-[#111212] pt-8 md:pt-10"
                  >
                    <div className="dk-reveal-item flex flex-wrap items-center justify-between gap-3 mb-8">
                      <div>
                        <span className="font-mono text-[12px] md:text-[13px] font-bold uppercase text-[#767777]">
                          {story.no}
                        </span>
                        <h3 className="mt-1 font-editorial text-[26px] sm:text-[32px] lg:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111212]">
                          {story.title}
                        </h3>
                      </div>
                      <span
                        className="px-3 py-1 font-mono text-[12px] font-bold uppercase text-[#111212]"
                        style={{ backgroundColor: story.badgeBg }}
                      >
                        {story.priority}
                      </span>
                    </div>

                    {/* Paired 1:1 Identifying Problem & Solution Images */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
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

                    {/* Clean Open Editorial Decision Breakdown */}
                    <div className="dk-reveal-item grid grid-cols-1 lg:grid-cols-12 gap-8 font-editorial text-[16px] md:text-[18px] leading-[1.6]">
                      <div className="lg:col-span-6 space-y-5">
                        <div>
                          <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase text-[#767777] block mb-1">
                            THE PROBLEM &amp; EVIDENCE
                          </span>
                          <p className="text-[#111212]">{story.problem}</p>
                          <p className="mt-2 text-[#454747]">{story.evidence}</p>
                        </div>

                        <div>
                          <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase text-[#767777] block mb-1.5">
                            OPTIONS CONSIDERED
                          </span>
                          <ul className="space-y-1.5 text-[#454747]">
                            {story.options.map((opt) => (
                              <li key={opt}>— {opt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-5 lg:border-l lg:border-[#111212]/15 lg:pl-8">
                        <div className="border-l-4 border-[#36C5F0] pl-4">
                          <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase text-[#111212] block mb-1">
                            THE DECISION &amp; WHY
                          </span>
                          <p className="font-semibold text-[#111212]">{story.decision}</p>
                          <p className="mt-1.5 text-[#454747]">{story.why}</p>
                        </div>

                        <div className="border-l-4 border-[#ECB22E] pl-4">
                          <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase text-[#111212] block mb-1">
                            TRADE-OFF &amp; VALIDATION
                          </span>
                          <p className="text-[#454747]">{story.tradeOff}</p>
                          <p className="mt-1.5 font-medium text-[#111212]">
                            {story.validation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 06. SHOWING THE DESIGNS */}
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
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`lg:col-span-6 ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <SquareShotFrame
                        src={stg.image}
                        alt={stg.title}
                        tag={stg.stage}
                        tagBg={idx === 0 ? '#36C5F0' : idx === 1 ? '#F5DDA1' : '#A1DFC5'}
                        tagText="#111212"
                        handleFill={idx === 0 ? '#36C5F0' : idx === 1 ? '#F5DDA1' : '#A1DFC5'}
                      />
                    </div>

                    <div
                      className={`dk-reveal-item lg:col-span-6 ${
                        idx % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <span className="inline-block bg-[#111212] px-3 py-1 font-mono text-[12px] font-semibold uppercase text-white">
                        REPRESENTS {stg.represents}
                      </span>
                      <h3 className="mt-4 font-editorial text-[28px] md:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111212]">
                        {stg.title}
                      </h3>
                      <p className="mt-4 font-editorial text-[17px] md:text-[19px] leading-[1.6] text-[#454747]">
                        {stg.summary}
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-[#111212]/15 pt-5 font-editorial text-[16px] md:text-[18px] text-[#111212]">
                        {stg.annotations.map((ann) => (
                          <li key={ann} className="flex items-start gap-2.5">
                            <span className="text-[#36C5F0] font-bold">•</span>
                            <span>{ann}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 07. AUDITING & FEEDBACK */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="07"
                eyebrow="AUDITING & FEEDBACK"
                title="Did the first design actually work?"
                subtitle="Testing the initial prototype with my mother and father immediately uncovered a mismatch between how clear the screen looked and how users actually acted."
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-5">
                  <SquareShotFrame
                    src={DESH_KEYBOARD_DATA.auditImages.initialDesign}
                    alt="Initial Malayalam onboarding design tested with family members"
                    tag="FIRST TEST · TEXT-ONLY SCREEN"
                    tagBg="#FABED1"
                    tagText="#111212"
                    handleFill="#FABED1"
                    caption="Initial test screen: family members bypassed the explanation text and tapped directly on the buttons."
                  />
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="divide-y divide-[#111212]/15 border-y border-[#111212]/15">
                    {DESH_KEYBOARD_DATA.firstAudit.map((row) => (
                      <div key={row.tested} className="dk-reveal-item py-4">
                        <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase text-[#767777]">
                          {row.tested}
                        </span>
                        <p className="mt-1 font-editorial text-[17px] md:text-[19px] leading-[1.5] text-[#111212]">
                          {row.observed}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="dk-reveal-item bg-[#F5DDA1] p-6 sticky-note-shadow rotate-[0.8deg]">
                    <p className="font-mono text-[12px] font-bold uppercase text-[#111212]/75">
                      KEY VALIDATION FINDING
                    </p>
                    <p className="mt-2 font-editorial text-[19px] md:text-[22px] font-semibold leading-[1.4] text-[#111212]">
                      &ldquo;The initial design looked straightforward, but observing actual
                      interactions revealed that users were not engaging with the
                      instructions as I expected.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 08. ITERATION & RE-AUDITING */}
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
                  tagBg="#FABED1"
                  tagText="#111212"
                  handleFill="#FABED1"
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

              {/* Iteration 01 & 02 Editorial Summary */}
              <div className="space-y-8 mb-12">
                {DESH_KEYBOARD_DATA.iterations.map((it) => (
                  <div
                    key={it.no}
                    className="dk-reveal-item border-t border-[#111212]/20 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
                  >
                    <div className="lg:col-span-4">
                      <span className="bg-[#36C5F0] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#111212]">
                        {it.no}
                      </span>
                      <h3 className="mt-2 font-editorial text-[21px] md:text-[24px] font-semibold text-[#111212]">
                        {it.title}
                      </h3>
                    </div>
                    <div className="lg:col-span-8 space-y-2 font-editorial text-[16px] md:text-[18px] leading-[1.55]">
                      <p className="text-[#454747]">
                        <strong className="text-[#111212]">Before:</strong> {it.before}
                      </p>
                      <p className="text-[#111212]">
                        <strong>After:</strong> {it.after}
                      </p>
                      <p className="text-[#454747]">
                        <strong className="text-[#111212]">Why:</strong> {it.why}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Re-audit Honest Checklist */}
              <div className="dk-reveal-item border-t-2 border-[#111212] pt-6">
                <p className="font-mono text-[12px] md:text-[13px] font-bold uppercase text-[#767777] mb-4">
                  RE-AUDIT CHECKLIST · HONEST VALIDATION STATUS
                </p>
                <div className="divide-y divide-[#111212]/15 border-b border-[#111212]/15">
                  {DESH_KEYBOARD_DATA.reauditChecklist.map((row) => (
                    <div
                      key={row.criterion}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
                          <p className="font-editorial text-[17px] md:text-[19px] font-semibold text-[#111212]">
                            {row.criterion}
                          </p>
                          <p className="font-editorial text-[15px] md:text-[17px] text-[#454747]">
                            {row.check}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 self-start sm:self-center px-3 py-1 font-mono text-[11px] font-bold uppercase ${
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

            {/* 09. WHY THIS WORKS */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="09"
                eyebrow="WHY THIS WORKS"
                title="Connecting design decisions to UX outcomes"
                subtitle="Improved discoverability and first-use confidence are framed as expected contributions toward stronger user retention rather than claimed statistical metrics."
              />

              <div className="divide-y divide-[#111212]/15 border-y border-[#111212]/15 mb-10">
                {DESH_KEYBOARD_DATA.whyThisWorks.map((item) => (
                  <div
                    key={item.num}
                    className="dk-reveal-item py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-[13px] md:text-[14px] font-bold text-[#36C5F0]">
                        {item.num}
                      </span>
                      <h3 className="font-editorial text-[20px] md:text-[23px] font-semibold text-[#111212]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="md:col-span-7 font-editorial text-[16px] md:text-[19px] leading-[1.55] text-[#454747]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="dk-reveal-item bg-[#111212] p-7 sm:p-10 text-white">
                <p className="font-mono text-[12px] uppercase text-[#36C5F0]">
                  CLOSING TAKEAWAY
                </p>
                <ScrubParagraph
                  text="The goal wasn't to add more features to Desh Keyboard. It was to make the existing features easier to understand, discover and use."
                  className="mt-3 font-editorial text-[22px] sm:text-[28px] lg:text-[32px] font-medium leading-[1.3] text-white"
                />
                <HandUnderline className="mt-4 w-40 h-3 text-[#36C5F0]" />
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
                    className="dk-reveal-item p-6 sticky-note-shadow"
                    style={{
                      backgroundColor: [
                        '#A4E5F8',
                        '#F5DDA1',
                        '#A1DFC5',
                        '#FABED1',
                        '#F1F2F3',
                        '#A4E5F8',
                      ][idx % 6],
                      transform: `rotate(${['-1deg', '0.8deg', '-0.6deg', '1deg', '-0.8deg', '0.6deg'][idx % 6]})`,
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

          {/* Next Project Card */}
          <section className="dk-reveal-item mx-auto max-w-[1260px] mt-28">
            <p className="font-hand text-[32px] text-[#111212] mb-2">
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
                    <p className="mt-3 font-editorial text-[17px] md:text-[19px] text-white/80 max-w-md">
                      Automated KTU PDF result parsing and batch directory sync
                      serving 1,253 students across 18 batches.
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 border-b border-white/70 pb-1 font-mono text-[13px] uppercase">
                      <span>READ CASE STUDY</span>
                      <ArrowUpRight size={15} weight="bold" />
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
