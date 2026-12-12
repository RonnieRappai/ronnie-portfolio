import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowUpRight,
  UsersThree,
  GraduationCap,
} from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import {
  SelectionBox,
  FolderBadge,
  FolderCard,
} from '../components/NudgePrimitives';
import {
  SamsgecVisual,
  SamsEmailParserDiagram,
  DeshKeyboardVisual,
} from '../components/CaseStudyMockups';
import { SAMSGEC_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function SamsgecPage() {
  const pageRef = useRef(null);
  const [roleView, setRoleView] = useState('student');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.sm-enter',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
        );

        gsap.utils.toArray('.sm-section').forEach((sec) => {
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
        gsap.set('.sm-enter, .sm-section', { y: 0, opacity: 1 });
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
      rot: '-2.5deg',
    },
    {
      label: 'SCALE',
      val: '1,253 Students · 18 Batches',
      bg: '#F5DDA1',
      rot: '2deg',
    },
    {
      label: 'FOCUS',
      val: 'PDF Parser & Directory Sync',
      bg: '#A1DFC5',
      rot: '1.5deg',
    },
    {
      label: 'PLATFORM',
      val: 'Web App (Admin & Student)',
      bg: '#FABED1',
      rot: '-1.5deg',
    },
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas pt-10 pb-16">
        <article className="mx-auto max-w-[1160px] px-4 md:px-10">
          {/* Breadcrumb */}
          <Link
            to="/work"
            className="sm-enter inline-flex items-center gap-2 font-mono text-[12px] uppercase text-[#767777] hover:text-[#111212]"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>BACK TO CASE STUDIES</span>
          </Link>

          {/* Hero Specs Header */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="sm-enter lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-[12px] font-medium uppercase text-[#111212]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#111212]" />
                <span>PRODUCT UX · COLLEGE PLATFORM</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.75rem,6.8vw,5.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                SAMSGEC
              </h1>

              <p className="mt-5 max-w-[540px] font-editorial text-[20px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111212]">
                Results are published. But accessing them shouldn&apos;t be a
                struggle.
              </p>

              <p className="mt-4 max-w-[560px] font-editorial text-[16px] leading-[1.55] text-[#454747]">
                Redesigning college-level KTU semester result publishing and student
                directory management with automated PDF parsing, SGPA/CGPA
                extraction, and zero-effort email prefix batch creation.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {['SYSTEMS UX', 'WORKFLOW AUTOMATION', 'DESIGN SYSTEMS', 'WEB APP'].map(
                  (tag) => (
                    <FolderBadge key={tag} label={tag} bg="#F1F2F3" text="#111212" />
                  )
                )}
              </div>
            </div>

            {/* 2x2 Rotated Pastel Sticky Specs */}
            <div className="sm-enter lg:col-span-5 grid grid-cols-2 grid-flow-dense gap-3 pt-2">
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

          {/* Full-Width Selection Framed Visual */}
          <section className="sm-enter mt-14">
            <SelectionBox
              color="#111212"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#111212"
              handleSize={10}
              tag="ADMIN + DIRECTORY SYSTEM"
              tagBg="#ECB22E"
              tagText="#111212"
              className="bg-[#111212] overflow-hidden"
            >
              <SamsgecVisual />
            </SelectionBox>
          </section>

          {/* Case Study Body */}
          <div className="mx-auto max-w-[820px] mt-20 space-y-20">
            {/* The Real Problem */}
            <section className="sm-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                The Portal Bottleneck
              </h2>
              <div className="mt-5 space-y-3 font-editorial text-[17px] leading-[1.6] text-[#454747]">
                {SAMSGEC_DATA.challengePoints.map((pt) => (
                  <p key={pt}>— {pt}</p>
                ))}
              </div>

              <div className="mt-7 border-l-4 border-[#ECB22E] bg-[#F5DDA1]/35 p-5">
                <p className="font-mono text-[11px] font-medium uppercase text-[#111212]/70">
                  THE SHIFT IN INSIGHT
                </p>
                <p className="mt-1.5 font-editorial text-[16px] font-medium leading-[1.5] text-[#111212]">
                  {SAMSGEC_DATA.whatWeFound.join(' ')}
                </p>
              </div>
            </section>

            {/* Dual Experience Switcher (Student vs Faculty) */}
            <section className="sm-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                Two Users, One Pipeline
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRoleView('student')}
                  className={`inline-flex items-center gap-2 border-2 border-[#111212] px-4 py-2 font-mono text-[12px] uppercase transition-colors ${
                    roleView === 'student'
                      ? 'bg-[#36C5F0] text-[#111212]'
                      : 'bg-white text-[#111212] hover:bg-[#F1F2F3]'
                  }`}
                >
                  <GraduationCap size={16} weight="bold" />
                  <span>STUDENT NEEDS</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRoleView('faculty')}
                  className={`inline-flex items-center gap-2 border-2 border-[#111212] px-4 py-2 font-mono text-[12px] uppercase transition-colors ${
                    roleView === 'faculty'
                      ? 'bg-[#111212] text-white'
                      : 'bg-white text-[#111212] hover:bg-[#F1F2F3]'
                  }`}
                >
                  <UsersThree size={16} weight="bold" />
                  <span>FACULTY / ADMIN NEEDS</span>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 grid-flow-dense gap-4">
                {(roleView === 'student'
                  ? SAMSGEC_DATA.studentNeeds
                  : SAMSGEC_DATA.facultyNeeds
                ).map((need, idx) => (
                  <div
                    key={need}
                    className="border border-[#111212]/15 p-5"
                    style={{
                      backgroundColor: idx % 2 === 0 ? '#A4E5F8' : '#F1F2F3',
                    }}
                  >
                    <p className="font-mono text-[10px] uppercase text-[#111212]/65">
                      REQUIREMENT {idx + 1}
                    </p>
                    <p className="mt-2 font-editorial text-[16px] font-medium text-[#111212]">
                      {need}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Automated PDF Workflow */}
            <section className="sm-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                Consolidated PDF to Published Grades
              </h2>
              <div className="mt-6 space-y-2.5">
                {SAMSGEC_DATA.workflowSteps.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 border border-[#E5E7EB] bg-white px-5 py-3.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#111212] font-mono text-[12px] font-medium text-white">
                      {i + 1}
                    </span>
                    <span className="font-editorial text-[16px] font-medium text-[#111212]">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Directory Prefix Pattern Automation */}
            <section className="sm-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                Email Prefix Directory Automation
              </h2>
              <p className="mt-3 font-editorial text-[16px] leading-[1.55] text-[#454747]">
                By decoding college register prefixes embedded directly inside
                student email IDs, administrators group entire incoming cohorts into
                verified department batches automatically.
              </p>

              <div className="mt-6">
                <SamsEmailParserDiagram />
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 grid-flow-dense gap-4">
                {SAMSGEC_DATA.whyThisWorks.map((win, idx) => (
                  <div
                    key={win}
                    className="p-4 border border-[#111212]/10"
                    style={{
                      backgroundColor: ['#A1DFC5', '#F5DDA1', '#A4E5F8', '#FABED1'][idx % 4],
                    }}
                  >
                    <p className="font-editorial text-[16px] font-semibold text-[#111212]">
                      {win}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Takeaways */}
            <section className="sm-section">
              <h2 className="font-editorial text-[32px] md:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111212]">
                What I Learned
              </h2>
              <ul className="mt-5 space-y-3 font-editorial text-[16px] leading-[1.55] text-[#454747]">
                {SAMSGEC_DATA.thingsLearned.map((item) => (
                  <li key={item} className="border-b border-[#E5E7EB] pb-3">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Next Project Card */}
          <section className="sm-section mx-auto max-w-[1160px] mt-24">
            <p className="font-hand text-[30px] text-[#111212] mb-2">
              previous case study
            </p>
            <Link to="/work/desh-keyboard" className="block group">
              <FolderCard
                tabLabel="PROJECT 01"
                tabOffsetIndex={0}
                bgColor="#36C5F0"
                textColor="#111212"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-10 items-center">
                  <div className="md:col-span-6">
                    <h3 className="font-editorial text-[34px] md:text-[46px] font-medium leading-[1.08] tracking-[-0.03em]">
                      Desh Keyboard
                    </h3>
                    <p className="mt-3 font-editorial text-[16px] text-[#111212]/85 max-w-md">
                      Exploring Malayalam-first optional onboarding and repeatable
                      audio assistance for older adults.
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 border-b border-[#111212]/70 pb-1 font-mono text-[12px] uppercase">
                      <span>READ CASE STUDY</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </span>
                  </div>
                  <div className="md:col-span-6 overflow-hidden border border-[#111212]">
                    <DeshKeyboardVisual compact />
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
