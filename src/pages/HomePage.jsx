import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  FileImage,
  ArrowUpRight,
  ArrowRight,
  CheckCircle,
  Trophy,
  Certificate,
  CaretDown,
  X,
} from '@phosphor-icons/react';
import IntroSplash from '../components/IntroSplash';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import SeoHead from '../components/SeoHead';
import GraphicScrollStackSection from '../components/GraphicScrollStackSection';
import DailyUiVelocitySection from '../components/DailyUiVelocitySection';
import GuestbookSection from '../components/GuestbookSection';
import { HomeSectionSkeleton, SkeletonImg } from '../components/SkeletonUI';
import {
  YellowTopLeftHand,
  GreenTopRightHand,
  BlueBottomLeftHand,
  RedBottomRightHand,
} from '../components/WavyHands';
import { useTheme } from '../components/ThemeContext';
import {
  SelectionBox,
  FolderCard,
  FolderBadge,
  HandUnderline,
  ConcentricMintIcon,
  PinkBlossomIcon,
  AmberCloverIcon,
  MagentaHourglassIcon,
  ViewProjectLink,
  RuriPrimaryButton,
  QuoteIllustration,
} from '../components/NudgePrimitives';
import {
  RESUME_EXPERIENCES,
  IMAGES,
  LINKS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

// Per-character optical kerning for RONNIE in Nekta Demo:
// reduces O->N gap slightly and adds clear breathing room between N->I
const RONNIE_CHARS = [
  { ch: 'R', space: 'mr-[0.02em]' },
  { ch: 'O', space: '-mr-[0.035em]' },
  { ch: 'N', space: 'mr-[0.025em]' },
  { ch: 'N', space: 'mr-[0.09em]' },
  { ch: 'I', space: 'mr-[0.04em]' },
  { ch: 'E', space: '' },
];

const FEATURED_FOLDERS = [
  {
    tabLabel: 'PROJECT 01',
    bgColor: '#36C5F0',
    textColor: '#111212',
    badgeBg: '#111212',
    badgeText: '#FFFFFF',
    selectionColor: '#111212',
    handleFill: '#36C5F0',
    handleBorder: '#111212',
    date: 'FREELANCE · UX AUDIT',
    title: 'Desh Keyboard',
    hook: "Sometimes, the problem isn't the feature — it's finding it.",
    to: '/work/desh-keyboard',
    tags: ['ACCESSIBILITY', 'ONBOARDING'],
    darkCard: false,
    renderMedia: () => (
      <SkeletonImg
        src={IMAGES.deshProjectCover}
        alt="Desh Keyboard Malayalam onboarding screen on smartphone"
        loading="eager"
        decoding="sync"
        className="h-full w-full object-cover object-[45%_42%] scale-[1.14]"
      />
    ),
  },
  {
    tabLabel: 'PROJECT 02',
    bgColor: '#111212',
    textColor: '#FFFFFF',
    badgeBg: '#FFFFFF',
    badgeText: '#111212',
    selectionColor: '#FFFFFF',
    handleFill: '#111212',
    handleBorder: '#FFFFFF',
    date: 'PRODUCT UX · WEB APP',
    title: 'Samsgec',
    hook: "Results are published. But accessing them shouldn't be a struggle.",
    to: '/work/samsgec',
    tags: ['SYSTEMS UX', 'AUTOMATION'],
    darkCard: true,
    renderMedia: () => (
      <SkeletonImg
        src={IMAGES.samsgecProjectCover}
        alt="Samsgec KTU Result parser interface on laptop"
        loading="eager"
        decoding="sync"
        className="h-full w-full object-cover object-[48%_46%] scale-[1.14]"
      />
    ),
  },
];

// Cleanly balanced Achievements & Certifications without awkward wrapping
const HONOR_CARDS = [
  {
    badge: 'ACHIEVEMENT',
    title: 'ThinkNink Design Hackathon',
    subtitle: 'Runner-Up',
    desc: 'Designed and pitched a user-centered digital product inside a timed design sprint.',
    meta: 'Competitive Sprint',
    bg: '#FABED1',
    icon: Trophy,
  },
  {
    badge: 'CERTIFICATION',
    title: 'UI Interfaces & Experiences',
    subtitle: 'UI/UX Specialization',
    desc: 'Practical mastery of usability heuristics, accessibility, and interactive flows.',
    meta: 'IBM · Coursera',
    bg: '#A4E5F8',
    icon: Certificate,
  },
  {
    badge: 'HONOR · IBM',
    title: 'UI/UX Honors Distinction',
    subtitle: 'Top Track Honors',
    desc: 'Awarded honors distinction applying structured research and design systems.',
    meta: 'IBM · Coursera',
    bg: '#F5DDA1',
    icon: Certificate,
  },
];

export default function HomePage() {
  const { introDone, assetsLoaded, assetProgress } = useTheme();
  const pageRef = useRef(null);
  const expStageRef = useRef(null);
  const curvePathRef = useRef(null);
  const roleLabelRef = useRef(null);
  const heroAnimatedRef = useRef(false);
  const [roleIsProduct, setRoleIsProduct] = useState(false);
  const [activeExpId, setActiveExpId] = useState(RESUME_EXPERIENCES[0].id);
  const [mobileOpenExpId, setMobileOpenExpId] = useState(RESUME_EXPERIENCES[0].id);
  const [lightbox, setLightbox] = useState(null);
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
  );

  const activeExpIndex = Math.max(
    0,
    RESUME_EXPERIENCES.findIndex((e) => e.id === activeExpId)
  );
  const activeExp = RESUME_EXPERIENCES[activeExpIndex];

  useEffect(() => {
    const id = setInterval(() => {
      setClockText(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Swap Hero role badge smoothly between UX/UI Designer and Product Designer
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let swapTimeout;
    const interval = setInterval(() => {
      const el = roleLabelRef.current;
      if (!el || reduced) {
        setRoleIsProduct((prev) => !prev);
        return;
      }
      gsap.to(el, {
        y: -6,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          setRoleIsProduct((prev) => !prev);
          swapTimeout = setTimeout(() => {
            if (!roleLabelRef.current) return;
            gsap.fromTo(
              roleLabelRef.current,
              { y: 6, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }
            );
          }, 16);
        },
      });
    }, 2800);
    return () => {
      clearInterval(interval);
      if (swapTimeout) clearTimeout(swapTimeout);
    };
  }, []);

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

  const pulseTarget = (selector) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      selector,
      { scale: 0.9 },
      { scale: 1.06, duration: 0.3, ease: 'back.out(2)', yoyo: true, repeat: 1 }
    );
  };

  useEffect(() => {
    if (!assetsLoaded) return;
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 180);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [introDone, assetsLoaded]);

  const curveRestD = 'M0 86 C380 12, 1060 12, 1440 70';

  const pluckCurve = (e) => {
    const pathEl = curvePathRef.current;
    if (!pathEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches?.[0]?.clientX ?? e.clientX ?? rect.left + rect.width / 2;
    const relX = Math.max(0.15, Math.min(0.85, (clientX - rect.left) / Math.max(1, rect.width)));
    const cx1 = Math.round(relX * 1440 - 220);
    const cx2 = Math.round(relX * 1440 + 220);

    gsap.killTweensOf(pathEl);
    gsap.to(pathEl, {
      attr: { d: `M0 86 C${cx1} -10, ${cx2} 122, 1440 70` },
      duration: 0.24,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(pathEl, {
          attr: { d: curveRestD },
          duration: 1.05,
          ease: 'elastic.out(1.2, 0.36)',
        });
      },
    });
  };

  // Pre-hide hero entrance elements BEFORE paint when loader is active so nothing flashes or double-animates
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!introDone) {
      heroAnimatedRef.current = false;
      gsap.set('.hero-clock-in', { y: -12, opacity: 0 });
      gsap.set('.hero-hand-in', { y: 14, opacity: 0 });
      gsap.set('.hola-char', { opacity: 0 });
      gsap.set('.hola-underline', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.hero-box-in', { scale: 0.92, opacity: 0 });
      gsap.set('.hero-char', { y: 28, opacity: 0 });
      gsap.set('.hero-sticker-pop', { scale: 0.8, opacity: 0, y: 12 });
      gsap.set('.hero-float-in', { y: 18, opacity: 0 });
      gsap.set('.hero-hand-tl-wrap', { xPercent: -100, opacity: 0 });
      gsap.set('.hero-hand-tr-wrap', { xPercent: 100, opacity: 0 });
      gsap.set('.hero-hand-bl-wrap', { xPercent: -100, yPercent: 30, opacity: 0 });
      gsap.set('.hero-hand-br-wrap', { xPercent: 100, yPercent: 30, opacity: 0 });
    }
  }, [introDone]);

  // Dedicated single-play Hero entrance synced smoothly to IntroSplash exit
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!introDone || heroAnimatedRef.current) return;
        heroAnimatedRef.current = true;

        const openTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        openTl
          .to('.hero-clock-in', { y: 0, opacity: 1, duration: 0.45 })
          .to('.hero-hand-in', { y: 0, opacity: 1, duration: 0.15 }, '-=0.25')
          .to('.hola-char', { opacity: 1, duration: 0.035, stagger: 0.075, ease: 'none' }, '-=0.1')
          .to('.hola-underline', { scaleX: 1, duration: 0.45, ease: 'power2.out' }, '-=0.25')
          .to('.hero-box-in', { scale: 1, opacity: 1, duration: 0.52 }, '-=0.3')
          .to(
            '.hero-char',
            { y: 0, opacity: 1, duration: 0.48, stagger: 0.035 },
            '-=0.38'
          )
          .to(
            '.hero-sticker-pop',
            { scale: 1, opacity: 1, y: 0, duration: 0.52, stagger: 0.08, ease: 'back.out(1.6)' },
            '-=0.3'
          )
          .to(
            '.hero-float-in',
            { y: 0, opacity: 1, duration: 0.52, stagger: 0.06 },
            '-=0.3'
          )
          .to(
            '.hero-hand-tl-wrap',
            { xPercent: 0, opacity: 1, duration: 0.78, ease: 'back.out(1.15)' },
            '-=0.55'
          )
          .to(
            '.hero-hand-tr-wrap',
            { xPercent: 0, opacity: 1, duration: 0.78, ease: 'back.out(1.15)' },
            '<'
          )
          .to(
            '.hero-hand-bl-wrap',
            { xPercent: 0, yPercent: 0, opacity: 1, duration: 0.82, ease: 'back.out(1.15)' },
            '-=0.58'
          )
          .to(
            '.hero-hand-br-wrap',
            { xPercent: 0, yPercent: 0, opacity: 1, duration: 0.82, ease: 'back.out(1.15)' },
            '<'
          );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          '.hero-clock-in, .hero-hand-in, .hola-char, .hola-underline, .hero-box-in, .hero-char, .hero-sticker-pop, .hero-float-in, .hero-hand-tl-wrap, .hero-hand-tr-wrap, .hero-hand-bl-wrap, .hero-hand-br-wrap',
          { y: 0, xPercent: 0, yPercent: 0, scale: 1, scaleX: 1, opacity: 1 }
        );
      });

      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [introDone] }
  );

  // Page scroll animations (mount once — never reset by introDone changes)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-shake-green', {
          rotation: -9.5,
          y: -4,
          x: 2,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-shake-yellow', {
          rotation: 12.5,
          y: 4,
          x: -2,
          duration: 3.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-pink-flower', {
          rotation: 360,
          duration: 9,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        // Automatic slow gentle swing on all 4 Hero side hands
        gsap.to('.hero-hand-tl-swing', {
          rotation: 3.5,
          y: -5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-hand-tr-swing', {
          rotation: -3.5,
          y: 5,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-hand-bl-swing', {
          rotation: -3,
          y: 4,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-hand-br-swing', {
          rotation: 3,
          y: -4,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Subtle automatic swing / wiggle on the About Me curved divider
        gsap.to('.about-curve-svg', {
          y: 4,
          scaleY: 0.92,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });

        const bioWords = gsap.utils.toArray('.bio-scrub-word');
        if (bioWords.length) {
          gsap.fromTo(
            bioWords,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: '.bio-scrub-wrap',
                start: 'top 82%',
                end: 'bottom 58%',
                scrub: 0.5,
              },
            }
          );
        }

        gsap.to('.hero-mint-icon', {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.about-whats-up', {
          y: -4,
          rotation: 1.5,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.about-amber-clover', {
          rotation: 360,
          duration: 14,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.about-magenta-hourglass', {
          rotation: 16,
          y: -2,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });

        gsap.to('.polaroid-left', {
          y: -22,
          rotation: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.cap-square', {
          scale: 0.72,
          borderRadius: '50%',
          duration: 0.9,
          stagger: { each: 0.16, yoyo: true, repeat: -1 },
          ease: 'sine.inOut',
        });

        gsap.to('.cap-starburst', {
          rotation: 360,
          duration: 10,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.cap-starburst-core', {
          scale: 1.28,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });

        gsap.to('.cap-eye-lid', {
          scaleY: 0.14,
          duration: 0.14,
          repeat: -1,
          repeatDelay: 2.8,
          yoyo: true,
          ease: 'power2.inOut',
          transformOrigin: '50% 50%',
        });

        gsap.to('.cap-eye-star', {
          rotation: 180,
          duration: 6,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.cap-motion-dot', {
          scale: 1.35,
          y: -3,
          duration: 0.8,
          stagger: { each: 0.18, yoyo: true, repeat: -1 },
          ease: 'sine.inOut',
        });

        // Clean native sticky folder card depth transition (no GSAP pin-spacer)
        const folderCards = gsap.utils.toArray('.sticky-folder-inner');
        if (folderCards.length > 1) {
          gsap.to(folderCards[0], {
            scale: 0.97,
            opacity: 0.48,
            ease: 'none',
            scrollTrigger: {
              trigger: folderCards[1],
              start: 'top 85%',
              end: 'top 25%',
              scrub: true,
            },
          });
        }

        const featuredTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.featured-heading-reveal',
            start: 'top 84%',
            once: true,
          },
        });

        featuredTl
          .fromTo('.fw-explore', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' })
          .fromTo(
            '.fw-underline',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.55, ease: 'power2.out' },
            '-=0.3'
          )
          .fromTo(
            '.fw-title-line',
            { y: 38, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out' },
            '-=0.3'
          )
          .fromTo(
            '.fw-sticky-note',
            { scale: 0.85, opacity: 0, rotation: 2 },
            { scale: 1, opacity: 1, rotation: -2, duration: 0.6, ease: 'back.out(1.6)' },
            '-=0.3'
          );

        gsap.to('.fw-sticky-note', {
          rotation: 0.5,
          y: -3,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.utils.toArray('.section-fade-up').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 96%', once: true },
            }
          );
        });

        gsap.fromTo(
          '.exp-card-anim',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.exp-board', start: 'top 96%', once: true },
          }
        );

        gsap.fromTo(
          '.honor-card-anim',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.honor-grid', start: 'top 96%', once: true },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          '.bio-scrub-word, .fw-explore, .fw-underline, .fw-title-line, .fw-sticky-note, .section-fade-up, .exp-card-anim, .honor-card-anim, .sticky-folder-inner',
          { y: 0, scale: 1, scaleX: 1, opacity: 1 }
        );
      });

      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [assetsLoaded] }
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SeoHead
        title="Ronnie Rappai — UX/UI Designer & Product Designer | Kerala, India"
        description="UX Design Portfolio of Ronnie Rappai, UX/UI Designer and Product Designer in Kerala, India. Featuring Desh Keyboard UX audit, Samsgec product automation, and UI craft."
        path="/"
        pageType="ProfilePage"
      />
      <IntroSplash />
      <SiteHeader />

      <main className="overflow-x-clip w-full max-w-full nudge-grid-canvas">
        {/* ==================== 1. HERO (ZERO-COLLISION HANDS ACROSS ALL VIEWPORTS) ==================== */}
        <section className="relative w-full overflow-hidden">
          {/* Top Pair: Yellow (Left) & Green Shaka (Right) — anchored in clear upper corners on all devices */}
          <YellowTopLeftHand className="absolute -left-2 sm:left-0 top-[6%] sm:top-[2%] lg:top-[3%] z-30 w-[74px] sm:w-[128px] md:w-[175px] lg:w-[215px] xl:w-[265px]" />
          <GreenTopRightHand className="absolute -right-2 sm:right-0 top-[5%] sm:top-[2%] lg:top-[3%] z-30 w-[76px] sm:w-[132px] md:w-[180px] lg:w-[220px] xl:w-[270px]" />

          {/* Bottom Pair: Violet (Left) & Coral-Red Peace Sign (Right) — mid-gap on mobile, lower corners on sm+ */}
          <BlueBottomLeftHand className="absolute -left-2 sm:left-0 top-[57%] sm:top-auto sm:bottom-[4%] md:bottom-[6%] z-30 w-[82px] sm:w-[140px] md:w-[190px] lg:w-[235px] xl:w-[275px]" />
          <RedBottomRightHand className="absolute -right-2 sm:right-0 top-[56%] sm:top-auto sm:bottom-[4%] md:bottom-[6%] z-30 w-[84px] sm:w-[144px] md:w-[195px] lg:w-[245px] xl:w-[285px]" />

          <div className="relative z-10 mx-auto flex min-h-[calc(100svh-92px)] max-w-[1280px] flex-col items-center justify-between px-4 pt-3 pb-6 md:px-10 md:pt-5 md:pb-8">
            <div className="hero-clock-in font-mono text-[12px] md:text-[13px] font-medium tracking-tight text-[#111212]">
              {clockText}
            </div>

            <div className="relative my-3 sm:my-4 md:my-6 flex w-full flex-col items-center">
              <div className="hero-hand-in flex flex-col items-center mb-6 sm:mb-2">
                <span
                  aria-label="hola! I'm"
                  className="font-hand text-[32px] md:text-[38px] leading-none text-[#111212]"
                >
                  {"hola! I'm".split('').map((ch, idx) => (
                    <span key={idx} className="hola-char inline-block whitespace-pre">
                      {ch}
                    </span>
                  ))}
                </span>
                <HandUnderline className="hola-underline mt-1 w-24 md:w-28 h-2.5 text-[#111212]" />
              </div>

              <div className="relative flex justify-center w-full max-w-5xl px-2">
                <div className="hero-box-in relative inline-block">
                  <button
                    type="button"
                    onClick={(e) => {
                      pulseTarget(e.currentTarget);
                      setRoleIsProduct((prev) => !prev);
                    }}
                    className={`hero-sticker-pop hero-shake-green absolute -left-8 sm:-left-16 -top-8 sm:-top-7 z-20 -rotate-[10deg] sm:-rotate-[12deg] cursor-pointer px-3 sm:px-4 py-1 sm:py-1.5 font-editorial text-[11px] sm:text-[13px] font-medium text-[#111212] sticky-note-shadow whitespace-nowrap transition-all duration-300 hover:scale-110 hover:!rotate-0 hover:shadow-lg ${
                      roleIsProduct ? 'bg-[#A4E5F8]' : 'bg-[#A1DFC5]'
                    }`}
                  >
                    <span className="inline-grid place-items-center">
                      <span aria-hidden="true" className="col-start-1 row-start-1 invisible select-none">
                        Product Designer
                      </span>
                      <span ref={roleLabelRef} className="col-start-1 row-start-1 inline-block text-center">
                        {roleIsProduct ? 'Product Designer' : 'UX/UI Designer'}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => pulseTarget(e.currentTarget)}
                    className="hero-sticker-pop hero-shake-yellow absolute -right-8 sm:-right-16 -top-7 sm:-top-5 z-20 rotate-[9deg] sm:rotate-[10deg] cursor-pointer bg-[#F5DDA1] px-3 sm:px-4 py-1 sm:py-1.5 font-editorial text-[11px] sm:text-[13px] font-medium text-[#111212] sticky-note-shadow whitespace-nowrap transition-all duration-300 hover:scale-110 hover:!rotate-0 hover:shadow-lg"
                  >
                    Kerala, India
                  </button>

                  <SelectionBox
                    color="#36C5F0"
                    strokeWidth={2}
                    handleFill="#36C5F0"
                    handleBorder="#111212"
                    handleSize={12}
                    className="bg-white/65 px-5 sm:px-10 py-3 sm:py-4 transition-all duration-300 hover:bg-[#A4E5F8]/20 hover:scale-[1.015]"
                  >
                    <h1 className="font-display whitespace-nowrap text-center text-[clamp(3.15rem,10.8vw,8.4rem)] font-normal uppercase leading-[0.88] text-[#111212]">
                      <span aria-hidden="true">
                        {RONNIE_CHARS.map((item, idx) => (
                          <span
                            key={idx}
                            className={`hero-char inline-block transition-transform duration-200 hover:-translate-y-1.5 hover:text-[#ff4400] ${item.space}`}
                          >
                            {item.ch}
                          </span>
                        ))}
                      </span>
                      <span className="sr-only">
                        Ronnie Rappai — UX/UI Designer &amp; Product Designer in Kerala, India
                      </span>
                    </h1>
                  </SelectionBox>
                </div>
              </div>

              <div className="hero-float-in mt-4 sm:mt-5 mb-12 sm:mb-0 flex items-center gap-2 font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[-0.01em] text-[#111212] text-center">
                <span className="h-3 w-3 rounded-full bg-[#36C5F0] animate-pulse shrink-0" />
                <span>AVAILABLE FOR THOUGHTFUL PROJECTS</span>
              </div>
            </div>

            <div className="relative flex w-full flex-col items-center pb-1">
              <p className="hero-float-in max-w-2xl text-center font-editorial text-[clamp(1.4rem,2.85vw,2.35rem)] font-medium leading-[1.18] tracking-[-0.03em] text-[#111212]">
                I design{' '}
                <span className="inline-block align-middle mx-1 transition-transform duration-500 hover:scale-110">
                  <ConcentricMintIcon className="hero-mint-icon h-7 w-7" />
                </span>{' '}
                intuitive
                <br />
                digital products{' '}
                <span className="inline-block align-middle mx-1 transition-transform duration-300 hover:scale-125">
                  <PinkBlossomIcon className="hero-pink-flower h-7 w-7" />
                </span>
                .
              </p>

              <div className="hero-float-in mt-4 sm:mt-5">
                <RuriPrimaryButton
                  href={LINKS.resume}
                  label="DOWNLOAD RESUME"
                  download={LINKS.resumeFilename}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 2. ABOUT ME & CAPABILITIES (INTERACTIVE + AUTOMATIC FULL-BLEED CURVE) ==================== */}
        <section className="about-band relative w-full pt-4 pb-28 md:pt-6 md:pb-36">
          {/* Full-Bleed Zero-Padding Curved Pen Line Spanning Edge to Edge (Subtle Swing + Touch/Hover Pluck) */}
          <div
            onPointerEnter={pluckCurve}
            onPointerDown={pluckCurve}
            onTouchStart={pluckCurve}
            className="relative w-full overflow-hidden px-0 mb-12 cursor-pointer select-none touch-pan-y"
          >
            <svg
              viewBox="0 0 1440 120"
              fill="none"
              preserveAspectRatio="none"
              className="about-curve-svg block w-full h-16 md:h-24 text-[#9A9DA6]"
              aria-hidden="true"
            >
              <path
                ref={curvePathRef}
                d={curveRestD}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="inline-block ml-10 md:ml-40 -mt-1 -rotate-[12deg] font-hand text-[26px] md:text-[32px] leading-none text-[#111212]">
              about me!
            </span>
          </div>

          <div className="mx-auto max-w-[1320px] px-4 md:px-10">
            <div className="flex justify-center mb-12">
              <div
                onClick={(e) => pulseTarget(e.currentTarget)}
                className="about-whats-up cursor-pointer"
              >
                <SelectionBox
                  color="#111212"
                  strokeWidth={1}
                  handleFill="#FFFFFF"
                  handleBorder="#111212"
                  handleSize={9}
                  className="bg-white/85 px-5 py-1.5 transition-all duration-300 hover:bg-[#F5DDA1]/60 hover:scale-105"
                >
                  <span className="font-editorial text-[28px] md:text-[38px] font-medium leading-[1.1] tracking-[-0.03em] text-[#111212]">
                    what&apos;s up
                  </span>
                </SelectionBox>
              </div>
            </div>

            <div className="relative mx-auto flex max-w-[1180px] items-center justify-center">
              <div
                onClick={(e) => pulseTarget(e.currentTarget)}
                className="polaroid-left hidden lg:block absolute left-0 top-6 z-10 cursor-pointer"
              >
                <SelectionBox
                  color="#36C5F0"
                  strokeWidth={2}
                  handleFill="#36C5F0"
                  handleBorder="#111212"
                  handleSize={12}
                  tag="RONNIE.JPG"
                  tagBg="#36C5F0"
                  tagText="#111212"
                  className="w-[186px] bg-white p-2 border-2 border-[#111212] shadow-[6px_6px_0_0_#111212] -rotate-[9deg] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]"
                >
                  <div className="h-[196px] w-full overflow-hidden bg-[#F1F2F3] border border-[#111212]/15">
                    <SkeletonImg
                      src={IMAGES.heroPortrait}
                      alt="Ronnie Rappai, UX/UI Designer and Product Designer from Kerala, India"
                      width={186}
                      height={196}
                      fetchPriority="high"
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-0.5 font-mono text-[10px] font-medium uppercase text-[#111212]">
                    <span>SINCE</span>
                    <span>2003</span>
                  </div>
                </SelectionBox>
              </div>

              <div className="bio-scrub-wrap max-w-[740px] px-2 text-center font-editorial text-[clamp(1.65rem,3.3vw,2.75rem)] font-medium leading-[1.28] tracking-[-0.03em] text-[#111212]">
                {"I'm Ronnie, a UI/UX designer in Kerala who gets excited "
                  .split(' ')
                  .map((w, i) => (
                    <span key={`a-${i}`} className="bio-scrub-word">
                      {w}{' '}
                    </span>
                  ))}
                <span className="inline-block align-middle mx-1">
                  <AmberCloverIcon className="about-amber-clover h-8 w-8 md:h-9 md:w-9" />
                </span>
                {' about making complicated things simple '
                  .split(' ')
                  .map((w, i) => (
                    <span key={`b-${i}`} className="bio-scrub-word">
                      {w}{' '}
                    </span>
                  ))}
                <span className="inline-block align-middle mx-1">
                  <MagentaHourglassIcon className="about-magenta-hourglass h-8 w-8 md:h-9 md:w-9" />
                </span>
                <span className="bio-scrub-word">.</span>
              </div>
            </div>

            <div className="mt-12 flex justify-center lg:hidden">
              <div onClick={(e) => pulseTarget(e.currentTarget)} className="cursor-pointer">
                <SelectionBox
                  color="#36C5F0"
                  strokeWidth={2}
                  handleFill="#36C5F0"
                  handleBorder="#111212"
                  handleSize={11}
                  tag="RONNIE.JPG"
                  tagBg="#36C5F0"
                  tagText="#111212"
                  className="w-[172px] bg-white p-2 border-2 border-[#111212] shadow-[5px_5px_0_0_#111212] -rotate-[4deg] transition-transform duration-300 active:scale-[0.98]"
                >
                  <div className="h-[180px] w-full overflow-hidden bg-[#F1F2F3] border border-[#111212]/15">
                    <SkeletonImg
                      src={IMAGES.heroPortrait}
                      alt="Ronnie Rappai, UX/UI Designer and Product Designer from Kerala, India"
                      width={186}
                      height={196}
                      fetchPriority="high"
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between px-0.5 font-mono text-[10px] font-medium uppercase text-[#111212]">
                    <span>SINCE</span>
                    <span>2003</span>
                  </div>
                </SelectionBox>
              </div>
            </div>

            {/* Interactive & Automatic Capability Boxes */}
            <div className="mt-20 md:mt-28 flex flex-col items-center gap-3.5">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="group flex items-center gap-2.5 cursor-pointer select-none active:scale-[0.97] transition-transform duration-150">
                  <div className="flex items-center bg-[#ECB22E] px-6 py-3.5 text-[#111212] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md group-active:shadow-md">
                    <span className="font-editorial text-[20px] md:text-[28px] font-medium tracking-[-0.03em]">
                      User Experience
                    </span>
                  </div>
                  <div className="flex h-[56px] w-[56px] md:h-[66px] md:w-[66px] items-center justify-center bg-[#ECB22E] border border-dashed border-[#111212] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 group-active:scale-105 group-active:-rotate-6">
                    <div className="grid grid-cols-2 gap-1.5 transition-all duration-300 group-hover:gap-2.5 group-active:gap-2.5">
                      <span className="cap-square h-2.5 w-2.5 bg-[#111212] transition-colors group-hover:bg-white group-active:bg-white" />
                      <span className="cap-square h-2.5 w-2.5 bg-[#111212]" />
                      <span className="cap-square h-2.5 w-2.5 bg-[#111212]" />
                      <span className="cap-square h-2.5 w-2.5 bg-[#111212] transition-colors group-hover:bg-white group-active:bg-white" />
                    </div>
                  </div>
                </div>

                <div className="group flex items-center gap-2.5 cursor-pointer select-none active:scale-[0.97] transition-transform duration-150">
                  <div className="flex items-center bg-[#2FBC81] px-6 py-3.5 text-[#111212] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md group-active:shadow-md">
                    <span className="font-editorial text-[20px] md:text-[28px] font-medium tracking-[-0.03em]">
                      Prototyping
                    </span>
                  </div>
                  <div className="flex h-[56px] w-[56px] md:h-[66px] md:w-[66px] items-center justify-center transition-transform duration-300 group-hover:scale-115 group-hover:rotate-45 group-active:scale-110 group-active:rotate-45">
                    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                      <g className="cap-starburst">
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                          <rect
                            key={deg}
                            x="28"
                            y="2"
                            width="8"
                            height="18"
                            fill="#2FBC81"
                            transform={`rotate(${deg} 32 32)`}
                          />
                        ))}
                      </g>
                      <circle className="cap-starburst-core" cx="32" cy="32" r="9" fill="#E01E5A" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="group flex items-center gap-2.5 cursor-pointer select-none active:scale-[0.97] transition-transform duration-150">
                  <div className="flex items-center bg-[#E01E5A] px-6 py-3.5 text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md group-active:shadow-md">
                    <span className="font-editorial text-[20px] md:text-[28px] font-medium tracking-[-0.03em]">
                      User Research
                    </span>
                  </div>
                  <div className="flex h-[56px] w-[56px] md:h-[66px] md:w-[66px] items-center justify-center bg-[#E01E5A] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-active:scale-105 group-active:rotate-6">
                    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
                      <g className="cap-eye-lid">
                        <path d="M6 32 C16 14, 48 14, 58 32 C48 50, 16 50, 6 32 Z" fill="#FFFFFF" />
                        <circle
                          cx="32"
                          cy="32"
                          r="10"
                          fill="#E01E5A"
                          className="transition-transform duration-300 origin-center group-hover:scale-110 group-active:scale-110"
                        />
                        <polygon
                          className="cap-eye-star"
                          points="32,24 34,30 40,32 34,34 32,40 30,34 24,32 30,30"
                          fill="#ECB22E"
                        />
                      </g>
                    </svg>
                  </div>
                </div>

                <div className="group flex items-center gap-2.5 cursor-pointer select-none active:scale-[0.97] transition-transform duration-150">
                  <div className="flex items-center bg-[#36C5F0] px-6 py-3.5 text-[#111212] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md group-active:shadow-md">
                    <span className="font-editorial text-[20px] md:text-[28px] font-medium tracking-[-0.03em]">
                      Interaction Design
                    </span>
                  </div>
                  <div className="relative flex h-[56px] w-[56px] md:h-[66px] md:w-[66px] items-center justify-center bg-[#36C5F0] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 group-active:scale-105 group-active:rotate-12">
                    <div className="grid grid-cols-2 gap-2 transition-all duration-300 group-hover:gap-3 group-active:gap-3">
                      <span className="cap-motion-dot h-3 w-3 rounded-full bg-[#111212]" />
                      <span className="cap-motion-dot h-2.5 w-2.5 rounded-full bg-[#111212]" />
                      <span className="cap-motion-dot h-2 w-2 rounded-full bg-[#111212]" />
                      <span className="cap-motion-dot h-2.5 w-2.5 rounded-full bg-[#111212]" />
                    </div>
                    <span className="absolute right-2 bottom-2 h-2 w-2 rounded-full bg-[#E01E5A] transition-transform duration-300 group-hover:scale-150 group-active:scale-150" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. FEATURED WORKS (2 PROJECTS · BIGGER CORNER BOXES) ==================== */}
        <section className="relative mx-auto max-w-[1260px] px-4 pt-12 pb-6 md:px-8">
          <div className="featured-heading-reveal flex flex-col items-center text-center mb-16 md:mb-24">
            <span className="fw-explore font-hand text-[32px] md:text-[38px] leading-none text-[#111212]">
              explore my work!
            </span>
            <HandUnderline className="fw-underline mt-1 mb-5 w-32 h-3 text-[#111212]" />

            <h2 className="font-display text-[clamp(2.85rem,9.4vw,8.2rem)] font-normal uppercase leading-[0.88] tracking-[0.03em] text-[#111212]">
              <span className="fw-title-line inline-block whitespace-nowrap">FEATURED</span>
              <br />
              <span className="fw-title-line inline-block whitespace-nowrap">WORKS</span>
            </h2>

            <div className="fw-sticky-note mt-6 max-w-[290px] -rotate-2 bg-[#F5DDA1] px-5 py-3 text-left font-editorial text-[14px] leading-[1.35] text-[#111212] sticky-note-shadow transition-transform duration-300 hover:rotate-0 hover:scale-105">
              This is a showcase of what happens when curiosity drives the process.
            </div>
          </div>

          <div className="relative space-y-16 md:space-y-24 pb-14 md:pb-20">
            {FEATURED_FOLDERS.map((project, idx) => (
              <div
                key={project.tabLabel}
                className="sticky top-[74px] sm:top-[78px]"
                style={{ zIndex: 10 + idx }}
              >
                <div
                  className="sticky-folder-inner origin-top"
                  data-cursor-invert={project.darkCard ? 'true' : undefined}
                >
                  <Link
                    to={project.to}
                    aria-label={`Open ${project.title} case study`}
                    className="group block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#36C5F0] focus-visible:outline-offset-4"
                  >
                    <FolderCard
                      tabLabel={project.tabLabel}
                      tabOffsetIndex={idx}
                      bgColor={project.bgColor}
                      textColor={project.textColor}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 p-5 sm:p-6 md:p-7 lg:py-10 lg:px-9 md:min-h-[440px] lg:min-h-[520px] items-stretch">
                        <div className="md:col-span-6 h-full flex flex-col justify-between gap-5 min-h-0">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-[-0.02em] opacity-85">
                              <span
                                className="h-2.5 w-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: project.textColor }}
                              />
                              <span>{project.date}</span>
                            </div>

                            <h3 className="mt-2.5 sm:mt-3 font-editorial text-[clamp(1.6rem,2.65vw,2.65rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                              {project.title}
                            </h3>

                            <div className="mt-4 sm:mt-5 w-full max-w-[560px] flex items-start gap-2.5 sm:gap-3">
                              <QuoteIllustration
                                dark={project.darkCard}
                                className="mt-0.5 h-8 w-9 sm:h-9 sm:w-10 lg:h-10 lg:w-11 shrink-0"
                              />

                              <p className="font-editorial text-[22px] sm:text-[24px] md:text-[24px] lg:text-[30px] xl:text-[33px] font-semibold leading-[1.18] tracking-[-0.025em]">
                                {project.hook}
                                <QuoteIllustration
                                  dark={project.darkCard}
                                  closing
                                  className="inline-block ml-2 -mb-1 h-8 w-9 sm:h-9 sm:w-10 lg:h-10 lg:w-11 align-baseline"
                                />
                              </p>
                            </div>

                            <div className="mt-5 sm:mt-6">
                              <ViewProjectLink asLabel light={project.darkCard} />
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-2">
                            {project.tags.map((tag) => (
                              <FolderBadge
                                key={tag}
                                label={tag}
                                bg={project.badgeBg}
                                text={project.badgeText}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-6 h-full flex items-center justify-center p-1.5 sm:p-2 min-h-0">
                          <SelectionBox
                            color={project.selectionColor}
                            strokeWidth={2}
                            handleFill={project.handleFill}
                            handleBorder={project.handleBorder}
                            handleSize={16}
                            className="w-full aspect-square sm:aspect-[6/5] md:aspect-auto md:h-[clamp(330px,46vh,420px)] lg:h-[clamp(390px,54vh,500px)] overflow-visible transition-transform duration-300 group-hover:scale-[1.01]"
                          >
                            <div className="absolute inset-0 overflow-hidden">
                              <div
                                className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-tight"
                                style={{
                                  backgroundColor: project.badgeBg,
                                  color: project.badgeText,
                                }}
                              >
                                <FileImage size={13} weight="fill" />
                                <span>IMAGE.JPG</span>
                              </div>

                              {project.renderMedia()}
                            </div>
                          </SelectionBox>
                        </div>
                      </div>
                    </FolderCard>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 4. POST-PROJECTS CONTENT GATE (SKELETON UI UNTIL LOADED) ==================== */}
        {!assetsLoaded ? (
          <HomeSectionSkeleton progress={assetProgress} />
        ) : (
          <>
            {/* ==================== 4. INTERACTIVE EXPERIENCE SECTION (HOVER OPENS · 3 COMPANIES) ==================== */}
            <section className="relative mx-auto max-w-[1260px] px-4 pt-8 pb-16 md:px-8 md:pt-10 md:pb-20">
          <div className="section-fade-up flex flex-col items-center text-center mb-12 md:mb-14">
            <span className="font-hand text-[32px] md:text-[38px] leading-none text-[#111212]">
              where I&apos;ve designed!
            </span>
            <HandUnderline className="mt-1 mb-5 w-32 h-3 text-[#111212]" />

            <h2 className="font-display whitespace-nowrap text-[clamp(2.55rem,8.8vw,7.8rem)] font-normal uppercase leading-[0.88] tracking-[0.03em] text-[#111212]">
              EXPERIENCE
            </h2>
          </div>

          <SelectionBox
            color="#36C5F0"
            strokeWidth={2}
            handleFill="#36C5F0"
            handleBorder="#111212"
            handleSize={12}
            tag="EXPERIENCE · 3 ROLES"
            tagBg="#36C5F0"
            tagText="#111212"
            className="exp-board bg-white/95 p-4 sm:p-8 md:p-10"
          >
            {/* Desktop Top Role Tabs */}
            <div className="hidden lg:flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-5 mb-7">
              <div className="flex flex-wrap gap-2">
                {RESUME_EXPERIENCES.map((role) => {
                  const active = role.id === activeExp.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setActiveExpId(role.id)}
                      onMouseEnter={() => {
                        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                          setActiveExpId(role.id);
                        }
                      }}
                      style={{ backgroundColor: active ? role.bg : '#F1F2F3' }}
                      className={`border px-3.5 py-1.5 font-mono text-[12px] font-medium uppercase tracking-tight transition-colors duration-200 ${
                        active
                          ? 'border-[#111212] text-[#111212] shadow-sm'
                          : 'border-[#E5E7EB] text-[#454747] hover:border-[#111212] hover:text-[#111212]'
                      }`}
                    >
                      {role.org}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextId =
                    RESUME_EXPERIENCES[(activeExpIndex + 1) % RESUME_EXPERIENCES.length].id;
                  setActiveExpId(nextId);
                }}
                className="inline-flex items-center gap-1.5 border border-[#111212] bg-[#111212] px-3.5 py-1.5 font-mono text-[11px] uppercase text-white transition-colors hover:bg-[#36C5F0] hover:text-[#111212]"
              >
                <span>NEXT ROLE</span>
                <ArrowRight size={13} weight="bold" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Role Cards: Fixed non-shifting left stack on Desktop; Mobile strictly click-only toggles inline drawer */}
              <div className="lg:col-span-5 flex flex-col gap-3.5">
                {RESUME_EXPERIENCES.map((item, idx) => {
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
                      className="exp-card-anim flex flex-col"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpenMobile}
                        onClick={() => {
                          setActiveExpId(item.id);
                          setMobileOpenExpId((prev) => (prev === item.id ? null : item.id));
                        }}
                        style={{ backgroundColor: item.bg }}
                        className={`text-left p-4 sm:p-5 border-2 transition-colors duration-200 lg:active:scale-100 active:scale-[0.99] ${
                          isActiveDesktop || isOpenMobile
                            ? 'border-[#111212] shadow-md opacity-100'
                            : 'border-transparent lg:opacity-80 lg:hover:opacity-100 lg:hover:border-[#111212]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] font-medium uppercase text-[#111212]/75">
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
                        <h3 className="mt-1.5 font-editorial text-[19px] sm:text-[21px] font-semibold leading-tight text-[#111212]">
                          {item.org}
                        </h3>
                        <p className="mt-0.5 font-editorial text-[14px] font-medium text-[#111212]/80">
                          {item.role}
                        </p>
                      </button>

                      {/* Mobile / Tablet Inline Detail Box Directly Beneath Company */}
                      {isOpenMobile && (
                        <div className="lg:hidden border-x-2 border-b-2 border-[#111212] bg-[#F1F2F3] p-4 space-y-3">
                          <span
                            className="inline-block border border-[#111212] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#111212]"
                            style={{ backgroundColor: item.bg }}
                          >
                            {item.tag}
                          </span>
                          <ul className="space-y-2.5">
                            {item.bullets.map((pt) => (
                              <li
                                key={pt}
                                className="exp-detail-bullet flex items-start gap-2.5 bg-white border border-[#E5E7EB] p-3 font-editorial text-[14px] leading-[1.45] text-[#111212]"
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
                                className="bg-white border border-[#111212]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#111212]"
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
                className="hidden lg:flex lg:col-span-7 lg:min-h-[540px] flex-col justify-between border-2 border-[#111212] bg-[#F1F2F3]/60 p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 border border-[#111212] px-3 py-1 font-mono text-[11px] font-medium uppercase text-[#111212]"
                      style={{ backgroundColor: activeExp.bg }}
                    >
                      <span>{activeExp.tag}</span>
                    </span>

                    <span className="font-mono text-[12px] uppercase text-[#454747]">
                      {activeExp.location} · {activeExp.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-editorial text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111212]">
                    {activeExp.org}
                  </h3>
                  <p className="mt-1 font-editorial text-[17px] font-medium text-[#454747]">
                    {activeExp.role}
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {activeExp.bullets.map((pt) => (
                      <li
                        key={pt}
                        className="exp-detail-bullet flex items-start gap-3 bg-white border border-[#E5E7EB] p-4 font-editorial text-[15px] leading-[1.5] text-[#111212]"
                      >
                        <CheckCircle
                          size={18}
                          weight="fill"
                          className="shrink-0 mt-0.5 text-[#111212]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#D3D5D9] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {activeExp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-white border border-[#111212]/20 px-3 py-1 font-mono text-[11px] uppercase text-[#111212]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={LINKS.resume}
                    download={LINKS.resumeFilename}
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase text-[#111212] border-b border-[#111212] pb-0.5 hover:text-[#E01E5A] hover:border-[#E01E5A]"
                  >
                    <span>DOWNLOAD RESUME</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </a>
                </div>
              </div>
            </div>
          </SelectionBox>
        </section>

        {/* ==================== 5. SEPARATE ACHIEVEMENTS & CERTIFICATIONS SECTION (BALANCED LAYOUT) ==================== */}
        <section className="relative mx-auto max-w-[1260px] px-4 py-14 md:px-8 md:py-20">
          <div className="section-fade-up flex flex-col items-center text-center mb-12">
            <span className="font-hand text-[32px] md:text-[36px] leading-none text-[#111212]">
              milestones &amp; credentials!
            </span>
            <HandUnderline className="mt-1 mb-5 w-32 h-3 text-[#111212]" />

            <h2 className="font-display whitespace-nowrap text-[clamp(2.2rem,7.8vw,7.2rem)] font-normal uppercase leading-[0.88] tracking-[0.03em] text-[#111212]">
              ACHIEVEMENTS
            </h2>
          </div>

          <SelectionBox
            color="#E01E5A"
            strokeWidth={2}
            handleFill="#FFFFFF"
            handleBorder="#E01E5A"
            handleSize={12}
            tag="HONORS & CERTIFICATIONS"
            tagBg="#E01E5A"
            tagText="#FFFFFF"
            className="bg-white/95 p-5 sm:p-8 md:p-10"
          >
            <div className="honor-grid grid grid-cols-1 md:grid-cols-3 grid-flow-dense gap-5">
              {HONOR_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    style={{ backgroundColor: card.bg }}
                    className="honor-card-anim flex min-h-[216px] flex-col justify-between border border-[#111212]/15 p-6 sticky-note-shadow transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 border border-[#111212]/25 bg-white/70 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-tight text-[#111212] whitespace-nowrap">
                        <Icon size={13} weight="fill" />
                        <span>{card.badge}</span>
                      </span>

                      <h3 className="mt-4 font-editorial text-[20px] font-semibold leading-tight text-[#111212]">
                        {card.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-tight text-[#111212]/70">
                        {card.subtitle}
                      </p>

                      <p className="mt-3 font-editorial text-[14px] leading-[1.5] text-[#111212]/85">
                        {card.desc}
                      </p>
                    </div>

                    <p className="mt-5 pt-3 border-t border-[#111212]/15 font-mono text-[11px] font-medium uppercase text-[#111212]/75 whitespace-nowrap">
                      {card.meta}
                    </p>
                  </div>
                );
              })}
            </div>
          </SelectionBox>
        </section>

            {/* ==================== 6. GRAPHIC DESIGN (CARD STACK DECK · COLORED CORNER BOXES) ==================== */}
            <GraphicScrollStackSection />

            {/* ==================== 7. DAILY UI WORKS (VELOCITY GALLERY · FULL-BLEED · OUR GRID CANVAS) ==================== */}
            <DailyUiVelocitySection onOpenLightbox={setLightbox} />

            {/* ==================== 8. INTERACTIVE GUESTBOOK & DOODLE WALL ==================== */}
            <GuestbookSection />
          </>
        )}
      </main>

      {/* Lightbox Modal (Shared across Graphic Design & Daily UI Velocity Gallery) */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-white p-4 md:p-6 border-2 border-[#36C5F0]"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center bg-[#111212] text-white"
            >
              <X size={16} weight="bold" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[75vh] w-full object-contain bg-[#F1F2F3]"
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-editorial text-[19px] font-semibold text-[#111212]">
                {lightbox.title}
              </p>
              <span className="bg-[#A4E5F8] px-3 py-1 font-mono text-[11px] uppercase">
                {lightbox.category || 'Visual Work'}
              </span>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
