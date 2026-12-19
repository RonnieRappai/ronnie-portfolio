import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Briefcase,
  CaretDown,
  Certificate,
  CheckCircle,
  Gear,
  GraduationCap,
  Wrench,
} from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import SeoHead from '../components/SeoHead';
import { SkeletonImg } from '../components/SkeletonUI';
import {
  SelectionBox,
  RuriPrimaryButton,
  HandUnderline,
  AmberCloverIcon,
  MagentaHourglassIcon,
} from '../components/NudgePrimitives';
import {
  ABOUT_EDUCATION,
  ABOUT_EXPERIENCE,
  ABOUT_CERTIFICATIONS,
  ABOUT_TOOLS,
  IMAGES,
  LINKS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function SectionTitle({ label, title, rightSlot = null }) {
  return (
    <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b-2 border-[#111212]/15 pb-6">
      <div>
        <span className="font-hand text-[26px] md:text-[30px] leading-none text-[#111212]">
          {label}
        </span>
        <HandUnderline className="mt-0.5 mb-2.5 w-24 h-2.5 text-[#111212]" />
        <h2 className="font-display text-[clamp(2.1rem,5vw,3.4rem)] font-normal uppercase leading-[0.94] tracking-[0.03em] text-[#111212]">
          {title}
        </h2>
      </div>
      {rightSlot}
    </div>
  );
}

function ToolBadgeIcon({ id }) {
  if (id === 'figma') {
    return (
      <svg viewBox="0 0 38 57" className="h-9 w-9 shrink-0" aria-hidden="true">
        <path d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19V0Z" fill="#F24E1E" />
        <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19V0Z" fill="#FF7262" />
        <path d="M19 19H9.5a9.5 9.5 0 0 0 0 19H19V19Z" fill="#A259FF" />
        <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE" />
        <path d="M19 38H9.5a9.5 9.5 0 1 0 9.5 9.5V38Z" fill="#0ACF83" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 36" className="h-9 w-9 shrink-0" aria-hidden="true">
      <path d="M0 0h24v12H12L0 0Z" fill="#36C5F0" />
      <path d="M0 12h12l12 12H0V12Z" fill="#0099FF" />
      <path d="M0 24h12v12L0 24Z" fill="#0055FF" />
    </svg>
  );
}

export default function AboutPage() {
  const pageRef = useRef(null);
  const expStageRef = useRef(null);
  const [activeDock, setActiveDock] = useState('bio');
  const [activeExpId, setActiveExpId] = useState(ABOUT_EXPERIENCE[0].id);
  const [mobileOpenExpId, setMobileOpenExpId] = useState(ABOUT_EXPERIENCE[0].id);

  const activeExp =
    ABOUT_EXPERIENCE.find((item) => item.id === activeExpId) || ABOUT_EXPERIENCE[0];

  const pulseTarget = (el) => {
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { scale: 1 },
      {
        scale: 1.045,
        rotation: 0,
        duration: 0.22,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        clearProps: 'scale',
      }
    );
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroTl = gsap.timeline();
        heroTl
          .fromTo(
            '.about-hero-note',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
          )
          .fromTo(
            '.about-hero-underline',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.5, ease: 'power2.out' },
            '-=0.28'
          )
          .fromTo(
            '.about-hero-title',
            { y: 34, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' },
            '-=0.28'
          );

        gsap.to('.about-clover-spin', {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.about-hourglass-rock', {
          rotation: 12,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });

        gsap.utils.toArray('.about-section-animate').forEach((section) => {
          gsap.fromTo(
            section,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

        gsap.fromTo(
          '.about-cert-card',
          { y: 26, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#section-certifications',
              start: 'top 84%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.about-tool-card',
          { y: 22, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.52,
            stagger: 0.14,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: '#section-tools',
              start: 'top 88%',
              once: true,
            },
          }
        );

        ['bio', 'education', 'experience', 'certifications', 'tools'].forEach((id) => {
          ScrollTrigger.create({
            trigger: `#section-${id}`,
            start: 'top 52%',
            end: 'bottom 52%',
            onEnter: () => setActiveDock(id),
            onEnterBack: () => setActiveDock(id),
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          '.about-hero-note, .about-hero-underline, .about-hero-title, .about-section-animate, .about-cert-card, .about-tool-card',
          { y: 0, opacity: 1, scale: 1, scaleX: 1 }
        );
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  // Smooth non-flickering Experience stage transition matching landing page (killTweensOf prevents hover glitch)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!expStageRef.current) return;
    gsap.killTweensOf(expStageRef.current);
    gsap.fromTo(
      expStageRef.current,
      { opacity: 0.72, y: 6 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [activeExpId]);

  const dockItems = [
    { id: 'bio', label: 'BIO', Icon: Gear },
    { id: 'education', label: 'EDU', Icon: GraduationCap },
    { id: 'experience', label: 'EXP', Icon: Briefcase },
    { id: 'certifications', label: 'CERTS', Icon: Certificate },
    { id: 'tools', label: 'TOOLS', Icon: Wrench },
  ];

  const jumpTo = (id) => {
    setActiveDock(id);
    const el = document.getElementById(`section-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SeoHead
        title="About Ronnie Rappai — UX/UI & Product Designer in Kerala, India"
        description="About Ronnie Rappai, 4th-year B.Tech CS student at GEC Palakkad and UX/UI & Product Designer in Kerala, India. Experience at Desh Keyboard, TinkerHub, µLearn, and Whitespace."
        path="/about"
        pageType="ProfilePage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas relative pt-10 sm:pt-14 pb-24">
        {/* Left Floating Section Nav — Same Sharp Boxy Cyan-Tab Design Pattern as SiteHeader */}
        <aside
          aria-label="About page sections"
          className="hidden xl:flex fixed left-10 top-36 z-30 flex-col border-2 border-[#111212] bg-white shadow-[4px_4px_0_0_#111212]"
        >
          <span className="inline-flex items-center justify-center border-b-2 border-[#111212] bg-[#111212] px-2.5 py-1.5 text-center font-mono text-[9px] font-medium uppercase leading-none tracking-wider text-white">
            INDEX
          </span>
          {dockItems.map(({ id, label, Icon }) => {
            const active = activeDock === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => jumpTo(id)}
                className={`flex flex-col items-center justify-center border-b border-[#111212]/15 last:border-b-0 px-3 py-2.5 text-center font-mono transition-colors ${
                  active
                    ? 'bg-[#36C5F0] text-[#111212]'
                    : 'bg-white text-[#454747] hover:bg-[#F1F2F3] hover:text-[#111212]'
                }`}
              >
                <Icon size={16} weight="fill" />
                <span className="mt-1 text-[9.5px] font-medium uppercase leading-none tracking-tight">
                  {label}
                </span>
              </button>
            );
          })}
        </aside>

        <div className="mx-auto max-w-[980px] px-4 md:px-8 space-y-16 sm:space-y-20">
          {/* STARTING HERO HEADING ("ABOUT ME" — no red dot) */}
          <header className="flex flex-col items-center text-center pt-2">
            <span className="about-hero-note font-hand text-[32px] md:text-[38px] leading-none text-[#111212]">
              who I am!
            </span>
            <HandUnderline className="about-hero-underline mt-1 mb-4 w-32 h-3 text-[#111212]" />
            <h1 className="about-hero-title font-display whitespace-nowrap text-[clamp(2.85rem,9vw,7.4rem)] font-normal uppercase leading-[0.88] tracking-[0.04em] text-[#111212]">
              ABOUT ME
              <span className="sr-only">
                {' '}
                — Ronnie Rappai, UX/UI Designer &amp; Product Designer in Kerala, India
              </span>
            </h1>
          </header>

          {/* 1. MAIN BIO FRAME (Image removed from first text · Grammatically clean · Landing Page RONNIE.JPG card) */}
          <section id="section-bio" className="about-section-animate scroll-mt-24">
            <SelectionBox
              color="#ECB22E"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#ECB22E"
              handleSize={10}
              tag="MAIN BIO"
              tagBg="#ECB22E"
              tagText="#111212"
              className="bg-white/95 p-6 sm:p-10 md:p-12"
            >
              <h2 className="font-editorial text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.22] tracking-[-0.03em] text-[#111212]">
                I&apos;m Ronnie, a UI/UX designer in Kerala who gets excited{' '}
                <AmberCloverIcon className="about-clover-spin inline-block h-8 w-8 align-middle mx-1" />{' '}
                about making complicated things simple{' '}
                <MagentaHourglassIcon className="about-hourglass-rock inline-block h-8 w-8 align-middle mx-1" />
                .
              </h2>

              <div className="mt-6 space-y-4 font-editorial text-[16px] md:text-[17px] leading-[1.55] text-[#454747] max-w-[720px]">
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

              {/* Sticky Notes + Landing-Page About Section Profile Container */}
              <div className="relative mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-5">
                  <div className="border-2 border-[#111212] bg-[#F5DDA1] p-5 font-editorial text-[15px] leading-[1.5] text-[#111212] shadow-[4px_4px_0_0_#111212] transition-transform duration-300 hover:-translate-y-0.5">
                    Currently, I lead the UI/UX Interest Group at µLearn GEC
                    Palakkad—mentoring aspiring designers, hosting design
                    sessions, and collaborating with engineering teams.
                  </div>

                  <div className="-rotate-1 border-2 border-[#111212] bg-[#F5DDA1] p-5 font-editorial text-[15px] leading-[1.5] text-[#111212] shadow-[4px_4px_0_0_#111212] transition-transform duration-300 hover:rotate-0">
                    Previously, I designed 40+ event creatives at TinkerHub
                    and audited Desh Keyboard as a freelance UX Designer.
                  </div>
                </div>

                <div className="md:col-span-5 flex items-center justify-center">
                  <div
                    onClick={(e) => pulseTarget(e.currentTarget)}
                    className="cursor-pointer"
                  >
                    <SelectionBox
                      color="#36C5F0"
                      strokeWidth={2}
                      handleFill="#36C5F0"
                      handleBorder="#111212"
                      handleSize={11}
                      tag="RONNIE.JPG"
                      tagBg="#36C5F0"
                      tagText="#111212"
                      className="w-[186px] bg-white p-2 border-2 border-[#111212] shadow-[6px_6px_0_0_#111212] -rotate-[4deg] md:-rotate-[6deg] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] active:scale-[0.98]"
                    >
                      <div className="h-[196px] w-full overflow-hidden bg-[#F1F2F3] border border-[#111212]/15">
                        <SkeletonImg
                          src={IMAGES.heroPortrait}
                          alt="Ronnie Rappai, UX/UI Designer and Product Designer in Kerala, India"
                          width={186}
                          height={196}
                          loading="eager"
                          decoding="sync"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between px-0.5 font-mono text-[10px] font-medium uppercase leading-none text-[#111212]">
                        <span>SINCE</span>
                        <span>2003</span>
                      </div>
                    </SelectionBox>
                  </div>
                </div>
              </div>
            </SelectionBox>
          </section>

          {/* 2. EDUCATION (Clean Portfolio Cards · No Small Tag Rectangles · 4th Year + Ruri CTA) */}
          <section id="section-education" className="about-section-animate scroll-mt-24">
            <SelectionBox
              color="#36C5F0"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#36C5F0"
              handleSize={10}
              tag="EDUCATION"
              tagBg="#36C5F0"
              tagText="#111212"
              className="bg-white/95 p-6 sm:p-10 md:p-12"
            >
              <SectionTitle
                label="academic foundation"
                title="EDUCATION"
                rightSlot={
                  <RuriPrimaryButton
                    href={LINKS.resume}
                    download={LINKS.resumeFilename}
                    label="DOWNLOAD RESUME"
                    className="w-full sm:w-auto"
                  />
                }
              />

              {ABOUT_EDUCATION.map((edu) => (
                <div
                  key={edu.school}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
                >
                  <div className="lg:col-span-5 flex flex-col justify-center border-2 border-[#111212] bg-[#A4E5F8] p-6 sm:p-8 shadow-[4px_4px_0_0_#111212]">
                    <h3 className="font-editorial text-[26px] sm:text-[28px] font-semibold leading-tight text-[#111212]">
                      {edu.school}
                    </h3>
                    <p className="mt-2 font-mono text-[12.5px] font-medium uppercase tracking-tight text-[#111212]/85">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-center border-2 border-[#111212] bg-[#F1F2F3]/80 p-6 sm:p-8">
                    <p className="font-editorial text-[16px] sm:text-[17px] leading-[1.6] text-[#111212]">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </SelectionBox>
          </section>

          {/* 3. EXPERIENCE (Glitch-Free Hover + No Redundant Top Nav + Landing Page Roles + Whitespace Community) */}
          <section id="section-experience" className="about-section-animate scroll-mt-24">
            <SelectionBox
              color="#2FBC81"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#2FBC81"
              handleSize={10}
              tag={`EXPERIENCE · ${ABOUT_EXPERIENCE.length} ROLES`}
              tagBg="#A1DFC5"
              tagText="#111212"
              className="bg-white/95 p-5 sm:p-8 md:p-10"
            >
              <SectionTitle label="where I've designed!" title="EXPERIENCE" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Role Stack (Locked Non-Shifting Desktop Hover · Mobile Click Drawer Directly Below Company) */}
                <div className="lg:col-span-5 flex flex-col gap-3">
                  {ABOUT_EXPERIENCE.map((item, idx) => {
                    const isActiveDesktop = item.id === activeExp.id;
                    const isOpenMobile = mobileOpenExpId === item.id;

                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => {
                          if (
                            window.innerWidth >= 1024 &&
                            window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
                            activeExpId !== item.id
                          ) {
                            setActiveExpId(item.id);
                          }
                        }}
                        className="flex flex-col"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpenMobile}
                          onClick={() => {
                            setActiveExpId(item.id);
                            setMobileOpenExpId((prev) => (prev === item.id ? null : item.id));
                          }}
                          style={{ backgroundColor: item.bg }}
                          className={`text-left p-4 border-2 transition-colors duration-200 lg:active:scale-100 active:scale-[0.99] ${
                            isActiveDesktop || isOpenMobile
                              ? 'border-[#111212] shadow-md opacity-100'
                              : 'border-transparent lg:opacity-80 lg:hover:opacity-100 lg:hover:border-[#111212]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-medium uppercase text-[#111212]/75">
                            <span>
                              0{idx + 1} · {item.period}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span>{item.location}</span>
                              <CaretDown
                                size={13}
                                weight="bold"
                                className={`lg:hidden transition-transform duration-200 ${
                                  isOpenMobile ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-editorial text-[18px] sm:text-[19px] font-semibold leading-tight text-[#111212]">
                            {item.org}
                          </h3>
                          <p className="mt-0.5 font-editorial text-[13.5px] font-medium text-[#111212]/80">
                            {item.role}
                          </p>
                        </button>

                        {isOpenMobile && (
                          <div className="lg:hidden border-x-2 border-b-2 border-[#111212] bg-[#F1F2F3] p-4 space-y-3">
                            <span
                              className="inline-flex items-center justify-center border border-[#111212] px-2.5 py-1.5 text-center font-mono text-[10px] font-medium uppercase leading-none text-[#111212]"
                              style={{ backgroundColor: item.bg }}
                            >
                              {item.tag}
                            </span>
                            <ul className="space-y-2.5">
                              {item.bullets.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 bg-white border border-[#E5E7EB] p-3 font-editorial text-[14px] leading-[1.45] text-[#111212]"
                                >
                                  <CheckCircle
                                    size={16}
                                    weight="fill"
                                    className="shrink-0 mt-0.5 text-[#111212]"
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="inline-flex items-center justify-center bg-white border border-[#111212]/25 px-2.5 py-1.5 text-center font-mono text-[10px] uppercase leading-none text-[#111212]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Right Active Role Detail Stage — generous min-h shows full content without scrollbars or shifting left cards */}
                <div
                  ref={expStageRef}
                  className="hidden lg:flex lg:col-span-7 lg:min-h-[560px] flex-col justify-between border-2 border-[#111212] bg-[#F1F2F3]/70 p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center justify-center border border-[#111212] px-3 py-1.5 text-center font-mono text-[11px] font-medium uppercase leading-none text-[#111212]"
                        style={{ backgroundColor: activeExp.bg }}
                      >
                        {activeExp.tag}
                      </span>
                      <span className="font-mono text-[11.5px] uppercase text-[#454747]">
                        {activeExp.location} · {activeExp.period}
                      </span>
                    </div>

                    <h3 className="mt-5 font-editorial text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#111212]">
                      {activeExp.org}
                    </h3>
                    <p className="mt-1 font-editorial text-[16px] font-medium text-[#454747]">
                      {activeExp.role}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {activeExp.bullets.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 border border-[#111212]/15 bg-white p-3.5 font-editorial text-[14.5px] leading-[1.48] text-[#111212]"
                        >
                          <CheckCircle
                            size={17}
                            weight="fill"
                            className="shrink-0 mt-0.5 text-[#111212]"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#111212]/15 flex flex-wrap gap-1.5">
                    {activeExp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center justify-center border border-[#111212]/25 bg-white px-2.5 py-1.5 text-center font-mono text-[10.5px] uppercase leading-none text-[#111212]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SelectionBox>
          </section>

          {/* 4. CERTIFICATIONS (Pastel Sticky Cards + Both-Axis Centered Badges) */}
          <section id="section-certifications" className="about-section-animate scroll-mt-24">
            <SelectionBox
              color="#E01E5A"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#E01E5A"
              handleSize={10}
              tag="CERTIFICATIONS"
              tagBg="#E01E5A"
              tagText="#FFFFFF"
              className="bg-white/95 p-6 sm:p-10 md:p-12"
            >
              <SectionTitle label="verified learning" title="CERTIFICATIONS" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ABOUT_CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.id}
                    className="about-cert-card flex flex-col justify-between border-2 border-[#111212] bg-white shadow-[5px_5px_0_0_#111212] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div
                      className="border-b-2 border-[#111212] p-5"
                      style={{ backgroundColor: cert.bg }}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-medium uppercase text-[#111212]/80">
                        <span>{cert.num} · CREDENTIAL</span>
                        <span className="inline-flex items-center justify-center border border-[#111212] bg-white px-2.5 py-1 text-center text-[10px] leading-none text-[#111212]">
                          {cert.issuer}
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-[18px] sm:text-[19px] font-semibold leading-snug text-[#111212]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
                      <p className="font-editorial text-[14.5px] sm:text-[15px] leading-[1.58] text-[#454747]">
                        {cert.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#111212]/15">
                        <RuriPrimaryButton
                          href={cert.url}
                          external
                          label="CERTIFICATE"
                          className="w-full sm:w-auto"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </SelectionBox>
          </section>

          {/* 5. TOOLS (Structured Tactile Cards + Both-Axis Centered Category Badges) */}
          <section id="section-tools" className="about-section-animate scroll-mt-24">
            <SelectionBox
              color="#111212"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#111212"
              handleSize={10}
              tag="TOOLS"
              tagBg="#111212"
              tagText="#FFFFFF"
              className="bg-white/95 p-6 sm:p-10 md:p-12"
            >
              <SectionTitle label="daily stack" title="TOOLS" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {ABOUT_TOOLS.map((tool) => (
                  <div
                    key={tool.id}
                    className="about-tool-card flex items-start gap-4 border-2 border-[#111212] bg-[#F1F2F3]/75 p-5 shadow-[4px_4px_0_0_#111212] transition-transform duration-300 hover:-translate-y-1 hover:bg-white"
                  >
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[#111212]"
                      style={{ backgroundColor: tool.bg }}
                    >
                      <ToolBadgeIcon id={tool.id} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-editorial text-[19px] font-semibold uppercase tracking-[0.02em] text-[#111212]">
                          {tool.name}
                        </h3>
                        <span className="inline-flex items-center justify-center border border-[#111212]/25 bg-white px-2.5 py-1 text-center font-mono text-[10px] uppercase leading-none text-[#454747]">
                          {tool.category}
                        </span>
                      </div>
                      <p className="mt-1.5 font-editorial text-[14px] leading-[1.5] text-[#454747]">
                        {tool.detail}
                      </p>
                    </div>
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
