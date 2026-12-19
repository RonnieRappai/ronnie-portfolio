import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  FileImage,
  GraduationCap,
  UsersThree,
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
  CaseStudyShotFrame,
} from '../components/NudgePrimitives';
import { SamsEmailParserDiagram } from '../components/CaseStudyMockups';
import { SkeletonImg } from '../components/SkeletonUI';
import { IMAGES, SAMSGEC_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function SamsgecPage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.sm-enter',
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

        // Keep SelectionBox corner handles static at 100% size; fade inner media only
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

        gsap.utils.toArray('.sm-reveal-item').forEach((item) => {
          gsap.fromTo(
            item,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: item, start: 'top 98%', once: true },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          '.sm-enter, .cs-reveal-heading, .cs-heading-line, .cs-shot-media, .sm-reveal-item',
          { y: 0, opacity: 1 }
        );
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const stickies = [
    {
      label: 'ROLE',
      val: SAMSGEC_DATA.overview.role,
      bg: '#A4E5F8',
      rot: '-2deg',
    },
    {
      label: 'TEAMMATES',
      val: 'Mohammed Aslam, Navami BR, Sinaj PS',
      bg: '#F5DDA1',
      rot: '1.8deg',
    },
    {
      label: 'FOCUS',
      val: 'PDF Parser & Directory Sync',
      bg: '#A1DFC5',
      rot: '1.4deg',
    },
    {
      label: 'PLATFORM',
      val: 'Web App (Admin & Student)',
      bg: '#FABED1',
      rot: '-1.5deg',
    },
  ];

  const outcomeDetails = [
    'Faculty upload a single consolidated PDF instead of sorting or manually re-typing individual student scores.',
    'Students view semester-wise grades and SGPA/CGPA directly inside SAMS without waiting through KTU portal downtime.',
    'Email prefix decoding organises cohorts by department and admission year while catching LET exceptions automatically.',
    'Draft previews let designated faculty review counts and averages before anything becomes visible to students.',
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SeoHead
        title="Samsgec KTU Result & Directory Automation UX Case Study — Ronnie Rappai"
        description="Digital Product Design case study by Ronnie Rappai streamlining KTU semester result publishing with automated PDF parsing and prefix-based student directory sync."
        path="/work/samsgec"
        type="article"
        article={{
          headline: 'Samsgec — Automated KTU Result Publishing & Student Directory UX',
          keywords:
            'Samsgec UX case study, Ronnie Rappai, Product Designer India, PDF parser workflow, student portal UX',
        }}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/work' },
          { name: 'Samsgec', path: '/work/samsgec' },
        ]}
      />
      <SiteHeader />

      <main className="overflow-x-clip w-full max-w-full nudge-grid-canvas pt-10 pb-20">
        <article className="mx-auto max-w-[1260px] px-4 sm:px-6 md:px-10">
          {/* Breadcrumb */}
          <Link
            to="/work"
            className="sm-enter inline-flex items-center gap-2 font-mono text-[13px] uppercase text-[#767777] hover:text-[#111212]"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>BACK TO CASE STUDIES</span>
          </Link>

          {/* Hero Specs Header (Final screens sit inside Solution Sections below) */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="sm-enter lg:col-span-7 min-w-0">
              <div className="flex items-center gap-2 font-mono text-[13px] font-medium uppercase text-[#111212]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#111212]" />
                <span>PRODUCT UX · COLLEGE PLATFORM</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                SAMSGEC
                <span className="sr-only">
                  {' '}
                  — KTU Result &amp; Student Directory Automation UX Case Study by Ronnie Rappai
                </span>
              </h1>

              <p className="mt-6 max-w-[640px] font-editorial text-[22px] sm:text-[26px] lg:text-[30px] font-medium leading-[1.25] tracking-[-0.02em] text-[#111212]">
                Results are published. But accessing them shouldn&apos;t be a struggle.
              </p>

              <ScrubParagraph
                text="Redesigning college-level KTU semester result publishing and student directory management with automated PDF parsing, SGPA/CGPA extraction, and zero-effort email prefix batch creation."
                className="mt-5 max-w-[660px] font-editorial text-[17px] md:text-[20px] leading-[1.6] text-[#454747]"
              />

              <div className="mt-8 flex flex-wrap gap-2.5">
                {['SYSTEMS UX', 'WORKFLOW AUTOMATION', 'DESIGN SYSTEMS', 'WEB APP'].map(
                  (tag) => (
                    <FolderBadge key={tag} label={tag} bg="#F1F2F3" text="#111212" />
                  )
                )}
              </div>
            </div>

            {/* 2x2 Rotated Pastel Sticky Specs */}
            <div className="sm-enter lg:col-span-5 grid grid-cols-2 gap-5 p-2.5 pt-2 min-w-0">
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

          {/* ==================== BOXED PORTFOLIO NARRATIVE ==================== */}
          <div className="mt-20 md:mt-28 space-y-24 md:space-y-32">
            {/* 01. THE PORTAL BOTTLENECK */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="01"
                eyebrow="THE CHALLENGE"
                title="When thousands check results simultaneously"
                subtitle="Every semester, KTU students depend on a single congested university portal right after examination results go live."
              />

              {/* Balanced 3 + 2 Full-Row Grid */}
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                {SAMSGEC_DATA.challengePoints.map((pt, i) => (
                  <div
                    key={pt}
                    className={`sm-reveal-item h-full border-2 border-[#111212] bg-white p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] flex items-start gap-4 ${BOX_INTERACT} ${
                      i < 3 ? 'md:col-span-2' : 'md:col-span-3'
                    }`}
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

              <div
                className={`sm-reveal-item mt-6 border-2 border-[#111212] bg-[#A4E5F8] p-6 sm:p-8 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <QuoteIllustration className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 shrink-0" />
                  <p className="font-editorial text-[20px] sm:text-[24px] md:text-[27px] font-semibold leading-[1.35] text-[#111212]">
                    The challenge isn&apos;t publishing results — it&apos;s making them accessible.
                    <QuoteIllustration
                      closing
                      className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 align-baseline"
                    />
                  </p>
                </div>
              </div>
            </section>

            {/* 02. WHAT WE FOUND */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="02"
                eyebrow="WHAT WE FOUND"
                title="Looking beyond the university portal"
                subtitle="Instead of rebuilding external infrastructure, I investigated how colleges already receive and distribute academic grades internally."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SAMSGEC_DATA.whatWeFound.map((item, idx) => (
                  <div
                    key={item}
                    className={`sm-reveal-item h-full border-2 border-[#111212] bg-white p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] flex items-start gap-4 ${BOX_INTERACT}`}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#111212] font-mono text-[12px] font-bold leading-none text-white">
                      0{idx + 1}
                    </span>
                    <p className="font-editorial text-[16.5px] md:text-[18px] leading-[1.55] text-[#111212]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={`sm-reveal-item mt-6 border-2 border-[#111212] bg-[#F5DDA1] p-6 sm:p-8 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <QuoteIllustration className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 shrink-0" />
                  <p className="font-editorial text-[20px] sm:text-[24px] md:text-[27px] font-semibold leading-[1.35] text-[#111212]">
                    The information was already reaching the colleges. Could we improve how
                    students access it?
                    <QuoteIllustration
                      closing
                      className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 align-baseline"
                    />
                  </p>
                </div>
              </div>
            </section>

            {/* 03. TWO USERS, ONE PIPELINE */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="03"
                eyebrow="HOW WE APPROACHED"
                title="Two distinct user needs inside one pipeline"
                subtitle="Designing a shared system meant balancing frictionless grade lookup for students with dependable upload and verification tools for faculty."
              />

              {/* Student Experience followed directly by Faculty / Admin Experience (no switcher buttons) */}
              <div className="space-y-10 mb-12">
                <div>
                  <div className="inline-flex items-center gap-2 border-2 border-[#111212] bg-[#36C5F0] px-3.5 py-2 font-mono text-[12px] font-bold uppercase leading-none text-[#111212] shadow-[3px_3px_0_0_#111212] mb-5">
                    <GraduationCap size={16} weight="bold" />
                    <span>STUDENT EXPERIENCE</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {SAMSGEC_DATA.studentNeeds.map((need, idx) => (
                      <div
                        key={need}
                        className={`sm-reveal-item h-full border-2 border-[#111212] bg-[#A4E5F8]/45 p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] flex flex-col justify-between ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex self-start items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212]">
                          STUDENT 0{idx + 1}
                        </span>
                        <p className="mt-3 font-editorial text-[17px] md:text-[18.5px] font-medium leading-[1.45] text-[#111212]">
                          {need}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 border-2 border-[#111212] bg-[#111212] px-3.5 py-2 font-mono text-[12px] font-bold uppercase leading-none text-white shadow-[3px_3px_0_0_#36C5F0] mb-5">
                    <UsersThree size={16} weight="bold" />
                    <span>FACULTY / ADMIN EXPERIENCE</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SAMSGEC_DATA.facultyNeeds.map((need, idx) => (
                      <div
                        key={need}
                        className={`sm-reveal-item h-full border-2 border-[#111212] bg-[#F1F2F3] p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] flex flex-col justify-between ${BOX_INTERACT}`}
                      >
                        <span className="inline-flex self-start items-center justify-center border border-[#111212] bg-white px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-[#111212]">
                          ADMIN 0{idx + 1}
                        </span>
                        <p className="mt-3 font-editorial text-[17px] md:text-[18.5px] font-medium leading-[1.45] text-[#111212]">
                          {need}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 7-Step Consolidated Pipeline in Balanced 3 + 4 Grid */}
              <div
                className={`sm-reveal-item border-2 border-[#111212] bg-white p-5 sm:p-7 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <span className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-3 py-1.5 font-mono text-[11.5px] font-bold uppercase leading-none text-white mb-5">
                  END-TO-END WORKFLOW · CONSOLIDATED PDF TO STUDENT VIEW
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
                  {SAMSGEC_DATA.workflowSteps.map((step, i) => (
                    <div
                      key={step}
                      className={`h-full border-2 border-[#111212] bg-[#F1F2F3]/85 p-4 shadow-[3px_3px_0_0_#111212] flex items-start gap-3.5 ${BOX_INTERACT_SOFT} ${
                        i < 3
                          ? 'lg:col-span-4'
                          : i === SAMSGEC_DATA.workflowSteps.length - 1
                            ? 'sm:col-span-2 lg:col-span-3'
                            : 'lg:col-span-3'
                      }`}
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#36C5F0] font-mono text-[12px] font-bold leading-none text-[#111212]">
                        0{i + 1}
                      </span>
                      <p className="font-editorial text-[16px] md:text-[17px] font-medium leading-[1.45] text-[#111212]">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 04. DESIGN SOLUTION & ITERATION (UNIFORM LEFT-VISUAL / RIGHT-CARDS LAYOUT) */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="04"
                eyebrow="RESULT PARSER DESIGN & ITERATION"
                title="From manual setup fields to automated extraction"
                subtitle="Reviewing the initial upload screen revealed manual entry friction, leading to a streamlined PDF parser with pre-publish verification."
              />

              <div className="space-y-16 md:space-y-20">
                {/* Stage 01: Initial Design */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6 min-w-0">
                    <CaseStudyShotFrame
                      src={SAMSGEC_DATA.designImages.initialDesign}
                      alt="SAMSGEC Initial Design screen showing scheme, semester, exam month/year, PDF upload, and history table"
                      tag="STAGE 01 · INITIAL ADMIN FLOW"
                      tagBg="#F5DDA1"
                      tagText="#111212"
                      handleFill="#F5DDA1"
                      caption="Initial admin upload flow required picking scheme, semester, and exam date manually before importing each PDF."
                    />
                  </div>

                  <div className="sm-reveal-item lg:col-span-6 min-w-0 space-y-5">
                    <div
                      className={`border-2 border-[#111212] bg-white p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                    >
                      <span className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase leading-none text-white">
                        INITIAL DESIGN
                      </span>
                      <h3 className="mt-4 font-editorial text-[26px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111212]">
                        Structured Admin Result Workspace
                      </h3>
                      <p className="mt-3 font-editorial text-[16.5px] md:text-[18.5px] leading-[1.6] text-[#454747]">
                        My initial design organised result uploads around scheme pills, semester
                        selectors, exam month/year inputs, and a full upload history table with
                        view, edit, and delete controls.
                      </p>
                    </div>

                    <ul className="space-y-3 font-editorial text-[15.5px] md:text-[17px] text-[#111212]">
                      {[
                        'Scheme, semester & exam month/year selectors clarify batch context',
                        'Dedicated PDF upload dropzone replaces ad-hoc file sharing',
                        'History table tracks every uploaded result sheet for quick edits',
                      ].map((ann, aIdx) => (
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

                {/* Iteration Narrative Text Between Initial Design and Iterated Stage 02 */}
                <div
                  className={`sm-reveal-item border-2 border-[#111212] bg-[#F5DDA1]/65 p-6 sm:p-8 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
                >
                  <span className="inline-flex items-center gap-1.5 border border-[#111212] bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase leading-none text-[#111212]">
                    AFTER ITERATION · SIMPLIFYING ADMIN INPUT
                  </span>
                  <p className="mt-3 font-editorial text-[20px] sm:text-[24px] md:text-[26px] font-semibold leading-[1.35] text-[#111212]">
                    When reviewing the initial admin workflow, we noticed manual scheme,
                    semester, and date selection created unnecessary repetition and room for human
                    error. Because that metadata already exists inside the university PDF, we
                    iterated to let an automated parser extract everything directly and present a
                    single verification draft before publishing.
                  </p>
                </div>

                {/* Stage 02: Iterated Automated PDF Parser + Verification (Exact Same Left-Image / Right-Cards Layout) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6 min-w-0">
                    <CaseStudyShotFrame
                      src={SAMSGEC_DATA.designImages.pdfParser}
                      alt="SAMSGEC automated PDF parser uploading university results and displaying pre-publish draft verification"
                      tag="STAGE 02 · AUTOMATED PARSER"
                      tagBg="#A1DFC5"
                      tagText="#111212"
                      handleFill="#A1DFC5"
                      caption="Replacing manual form fields with a consolidated PDF parser and live draft verification cut repetitive effort."
                    />
                  </div>

                  <div className="sm-reveal-item lg:col-span-6 min-w-0 space-y-5">
                    <div
                      className={`border-2 border-[#111212] bg-white p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase leading-none text-white">
                          ITERATED DESIGN
                        </span>
                        <span className="inline-flex items-center gap-1.5 border border-[#111212] bg-[#E01E5A] px-2.5 py-1.5 font-mono text-[10.5px] font-bold uppercase leading-none text-white">
                          <WarningCircle size={12} weight="fill" />
                          <span>FIX · MANUAL ENTRY ERRORS</span>
                        </span>
                      </div>
                      <h3 className="mt-4 font-editorial text-[26px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111212]">
                        Automated Extraction &amp; Draft Gate
                      </h3>
                      <p className="mt-3 font-editorial text-[16.5px] md:text-[18.5px] leading-[1.6] text-[#454747]">
                        When auditing the workflow further, we spotted that manual input creates
                        avoidable mistakes. Extracting metadata directly from the university PDF
                        leaves only one step for admins: verify the draft and hit Publish.
                      </p>
                    </div>

                    <ul className="space-y-3 font-editorial text-[15.5px] md:text-[17px] text-[#111212]">
                      {[
                        'One-click university PDF upload auto-reads student records & calculates SGPA/CGPA',
                        'Draft summary surfaces student count (435) and average SGPA (6.33) before publishing',
                        'Reduces repetitive data entry while keeping designated faculty in control',
                      ].map((ann, aIdx) => (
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
              </div>
            </section>

            {/* 05. DIRECTORY PREFIX ENGINE & EDGE CASES */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="05"
                eyebrow="DIRECTORY AUTOMATION"
                title="Turning email IDs into structured batches"
                subtitle="Beyond result management, administrators were sorting growing student directories manually across contacts and college email accounts."
              />

              {/* Symmetric 3-Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {SAMSGEC_DATA.directoryChallenge.map((ch, idx) => (
                  <div
                    key={ch}
                    className={`sm-reveal-item h-full border-2 border-[#111212] bg-white p-5 sm:p-6 shadow-[4px_4px_0_0_#111212] flex items-start gap-4 ${BOX_INTERACT}`}
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#ECB22E] font-mono text-[12px] font-bold leading-none text-[#111212]">
                      0{idx + 1}
                    </span>
                    <p className="font-editorial text-[16.5px] md:text-[18px] leading-[1.55] text-[#111212]">
                      {ch}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={`sm-reveal-item mt-6 mb-12 border-2 border-[#111212] bg-[#FABED1]/60 p-6 sm:p-8 shadow-[5px_5px_0_0_#111212] ${BOX_INTERACT}`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <QuoteIllustration className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 shrink-0" />
                  <p className="font-editorial text-[20px] sm:text-[24px] md:text-[27px] font-semibold leading-[1.35] text-[#111212]">
                    How might we automate student identification and directory organisation?
                    <QuoteIllustration
                      closing
                      className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 align-baseline"
                    />
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-6 min-w-0">
                  <CaseStudyShotFrame
                    src={SAMSGEC_DATA.designImages.directorySync}
                    alt="SAMSGEC Directory Sync screen automatically grouping 1,253 students across 18 department and admission year batches"
                    tag="STAGE 03 · PREFIX SYNC ENGINE"
                    tagBg="#36C5F0"
                    tagText="#111212"
                    handleFill="#36C5F0"
                    caption="Synced 1,253 students across 18 active class batches automatically—including Lateral Entry prefixes (LPKD23CS)."
                  />
                </div>

                <div className="sm-reveal-item lg:col-span-6 min-w-0 space-y-5">
                  <div className={`shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}>
                    <SamsEmailParserDiagram />
                  </div>

                  <div
                    className={`border-2 border-[#111212] bg-white p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                  >
                    <span className="inline-flex items-center gap-1.5 border border-[#111212] bg-[#E01E5A] px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase leading-none text-white">
                      <WarningCircle size={12} weight="fill" />
                      <span>EDGE CASE HANDLED · LATERAL ENTRY (LET)</span>
                    </span>
                    <h3 className="mt-3.5 font-editorial text-[22px] md:text-[26px] font-semibold text-[#111212]">
                      Designing beyond the happy path
                    </h3>
                    <p className="mt-2 font-editorial text-[16px] md:text-[17.5px] leading-[1.55] text-[#454747]">
                      Not every student follows the regular four-year email ID format. Adding
                      explicit parser matching for Lateral Entry (<code className="font-mono text-[14px]">LPKD23CS</code>)
                      prevents valid cohorts from being dropped or misclassified during sync.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 06. WHY THIS WORKS */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="06"
                eyebrow="WHY THIS WORKS"
                title="Connecting system automation to clarity"
                subtitle="Removing repetitive manual bottlenecks gives faculty confidence and gives students reliable access to their own records."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
                {SAMSGEC_DATA.whyThisWorks.map((title, idx) => (
                  <div
                    key={title}
                    className={`sm-reveal-item h-full border-2 border-[#111212] bg-white p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111212] bg-[#36C5F0] font-mono text-[12px] font-bold leading-none text-[#111212]">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-editorial text-[20px] md:text-[23px] font-semibold text-[#111212]">
                        {title.replace(/\.$/, '')}
                      </h3>
                    </div>
                    <p className="mt-3 font-editorial text-[16px] md:text-[18px] leading-[1.55] text-[#454747]">
                      {outcomeDetails[idx]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="sm-reveal-item border-2 border-[#111212] bg-[#111212] p-7 sm:p-10 text-white shadow-[5px_5px_0_0_#36C5F0] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#36C5F0]">
                <p className="font-mono text-[12px] uppercase text-[#36C5F0]">
                  CLOSING TAKEAWAY
                </p>
                <ScrubParagraph
                  text="The result data was already inside the college. Automated PDF parsing and prefix matching turned raw institutional documents into an effortless academic experience."
                  className="mt-3 font-editorial text-[22px] sm:text-[28px] lg:text-[32px] font-medium leading-[1.3] text-white"
                />
              </div>
            </section>

            {/* 07. WHAT I LEARNED */}
            <section className="pt-10 border-t border-[#111212]/15">
              <EditorialHeading
                num="07"
                eyebrow="WHAT I LEARNED"
                title="Beyond UI polish"
              />

              {/* Balanced 3 + 2 Full-Row Grid */}
              <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
                {SAMSGEC_DATA.thingsLearned.map((item, idx) => (
                  <div
                    key={item}
                    className={`sm-reveal-item h-full border-2 border-[#111212] p-6 shadow-[4px_4px_0_0_#111212] ${BOX_INTERACT} ${
                      idx < 3 ? 'md:col-span-2' : 'md:col-span-3'
                    }`}
                    style={{
                      backgroundColor: ['#A4E5F8', '#F5DDA1', '#A1DFC5', '#FABED1', '#F1F2F3'][
                        idx % 5
                      ],
                    }}
                  >
                    <span className="font-mono text-[12px] font-bold text-[#111212]/70">
                      0{idx + 1}.
                    </span>
                    <p className="mt-2.5 font-editorial text-[18px] md:text-[20px] font-semibold leading-[1.45] text-[#111212]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Previous / Next Case Study (Exact Landing Page Project Card Proportions) */}
          <section className="sm-reveal-item mx-auto max-w-[1260px] mt-28">
            <p className="font-hand text-[32px] text-[#111212] mb-2">
              previous case study
            </p>
            <Link
              to="/work/desh-keyboard"
              aria-label="Open Desh Keyboard case study"
              className="block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#36C5F0] focus-visible:outline-offset-4"
            >
              <FolderCard
                tabLabel="PROJECT 01"
                tabOffsetIndex={0}
                bgColor="#36C5F0"
                textColor="#111212"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 p-5 sm:p-6 md:p-7 lg:py-10 lg:px-9 md:min-h-[440px] lg:min-h-[520px] items-stretch">
                  <div className="md:col-span-6 h-full flex flex-col justify-between gap-5 min-h-0">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[-0.02em] opacity-85">
                        <span className="h-2.5 w-2.5 rounded-full shrink-0 bg-[#111212]" />
                        <span>FREELANCE · UX AUDIT</span>
                      </div>

                      <h3 className="mt-2.5 sm:mt-3 font-editorial text-[clamp(1.6rem,2.65vw,2.65rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                        Desh Keyboard
                      </h3>

                      <div className="mt-4 sm:mt-5 w-full max-w-[560px] flex items-start gap-2.5 sm:gap-3">
                        <QuoteIllustration className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 lg:h-10 lg:w-11 shrink-0" />

                        <p className="font-editorial text-[22px] sm:text-[24px] md:text-[24px] lg:text-[30px] xl:text-[33px] font-semibold leading-[1.18] tracking-[-0.025em]">
                          Sometimes, the problem isn&apos;t the feature — it&apos;s finding it.
                          <QuoteIllustration
                            closing
                            className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 lg:h-10 lg:w-11 align-baseline"
                          />
                        </p>
                      </div>

                      <div className="mt-5 sm:mt-6">
                        <ViewProjectLink asLabel />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-2">
                      {['ACCESSIBILITY', 'ONBOARDING'].map((tag) => (
                        <FolderBadge key={tag} label={tag} bg="#111212" text="#FFFFFF" />
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-6 h-full flex items-center justify-center p-2.5 min-h-0 min-w-0">
                    <SelectionBox
                      color="#111212"
                      strokeWidth={2}
                      handleFill="#36C5F0"
                      handleBorder="#111212"
                      handleSize={16}
                      className="w-full aspect-square sm:aspect-[6/5] md:aspect-auto md:h-[clamp(330px,46vh,420px)] lg:h-[clamp(390px,54vh,500px)] overflow-visible"
                    >
                      <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-tight bg-[#111212] text-white">
                          <FileImage size={13} weight="fill" />
                          <span>IMAGE.JPG</span>
                        </div>

                        <SkeletonImg
                          src={IMAGES.deshProjectCover}
                          alt="Desh Keyboard Malayalam onboarding screen on smartphone"
                          loading="lazy"
                          className="h-full w-full object-cover object-[45%_42%] scale-[1.14]"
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
