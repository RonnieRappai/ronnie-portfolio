import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, Laptop, UserCircle, SquaresFour, ArrowRight } from '@phosphor-icons/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LINKS, IMAGES, ENIGMA_IMAGES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function EnigmaPage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.enigma-hero-anim',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
        );

        gsap.utils.toArray('.enigma-img-anim').forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 0.88, opacity: 0.4 },
            {
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: img,
                start: 'top 90%',
                end: 'top 45%',
                scrub: 0.5,
              },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.enigma-hero-anim, .enigma-img-anim', { y: 0, scale: 1, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="min-h-screen case-grid-bg text-[#1a1a1a]">
      <Navbar />

      <main className="overflow-x-hidden w-full max-w-full pt-[84px] md:pt-[104px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-20 px-6 md:px-16 py-12 md:py-20">
          {/* Hero */}
          <section className="flex flex-col gap-6">
            <h1 className="enigma-hero-anim text-[clamp(2rem,4.5vw,4rem)] font-semibold uppercase leading-[1.06] tracking-[-0.025em] text-[#1a1a1a]">
              ENIGMA <span className="text-[#84848a]">- ONLINE TREASURE HUNT GAME</span>
              <span className="text-[#ff4400]">.</span>{' '}
              <span className="block">(REDESIGN)</span>
            </h1>

            <p className="enigma-hero-anim max-w-[820px] text-[22px] sm:text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#1a1a1a]">
              Estimated 35% Improvement in Engagement Based on Post-Event Feedback
            </p>

            <a
              href={LINKS.enigmaLive}
              target="_blank"
              rel="noopener noreferrer"
              className="enigma-hero-anim inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:text-[#ff4400] w-fit"
            >
              VIEW WEBSITE
              <ArrowRight size={15} weight="bold" />
            </a>

            {/* 4-Col Metadata */}
            <div className="enigma-hero-anim mt-6 grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-8 border-t border-black/10 pt-8">
              <div className="flex flex-col gap-2">
                <Clock size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">Duration</span>
                <span className="text-[15px] text-[#7c7f80]">1 Weeks</span>
              </div>
              <div className="flex flex-col gap-2">
                <Laptop size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">My Role</span>
                <span className="text-[15px] text-[#7c7f80]">UI/UX Designing</span>
              </div>
              <div className="flex flex-col gap-2">
                <UserCircle size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">Teammates</span>
                <span className="text-[15px] text-[#7c7f80] leading-6">
                  Gayathri (dev)<br />
                  Sooryanath (dev)<br />
                  Sarfras (dev)<br />
                  Vignesh (dev)<br />
                  Fahad (dev)<br />
                  Muflih (dev)
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <SquaresFour size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">Tools Used</span>
                <span className="text-[15px] text-[#7c7f80]">Figma</span>
              </div>
            </div>
          </section>

          {/* Old Designs */}
          <section className="flex flex-col gap-8">
            <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
              OLD DESIGNS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-6">
              {ENIGMA_IMAGES.oldDesigns.map((src, idx) => (
                <div
                  key={src}
                  className="enigma-img-anim group overflow-hidden rounded-[18px] border border-black/10 bg-white"
                >
                  <img
                    src={src}
                    alt={`Enigma legacy screen ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Problem Statement & UX Audit */}
          <section className="flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
                PROBLEM STATEMENT
              </h2>
              <p className="max-w-[900px] text-[17px] leading-7 text-[#696970]">
                The initial website felt <span className="text-[#ff4400]">visually inconsistent and unstructured</span>. There was no strong hierarchy, the theme did not reflect the mystery-driven nature of a treasure hunt, and the overall interface lacked credibility. This created a disconnect between the excitement of the event and the digital experience representing it.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
              <div className="rounded-[20px] border border-black/10 bg-white p-8">
                <h3 className="text-[22px] font-semibold uppercase tracking-[-0.02em]">
                  UX AUDIT – KEY ISSUES IDENTIFIED
                </h3>
                <ul className="mt-4 list-disc pl-5 space-y-2 text-[15px] leading-7 text-[#696970]">
                  <li>Inconsistent typography and spacing</li>
                  <li>Weak call-to-action visibility</li>
                  <li>Poor alignment and layout balance</li>
                  <li>Lack of immersive game feel</li>
                  <li>No cohesive color system</li>
                  <li>No clear visual hierarchy</li>
                </ul>
              </div>

              <div className="rounded-[20px] border border-black/10 bg-white p-8">
                <h3 className="text-[22px] font-semibold uppercase tracking-[-0.02em]">
                  OBJECTIVE
                </h3>
                <ul className="mt-4 list-disc pl-5 space-y-2 text-[15px] leading-7 text-[#696970]">
                  <li>Improve usability and navigation clarity</li>
                  <li>Create an immersive treasure-hunt themed experience</li>
                  <li>Enhance credibility and professionalism</li>
                  <li>Increase participant engagement</li>
                  <li>Redesign the website with a strong visual identity</li>
                </ul>
              </div>
            </div>
          </section>

          {/* My Design Approach & Redesign Strategy */}
          <section className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
            <div className="rounded-[20px] bg-[#121111] p-8 text-white">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                MY DESIGN APPROACH<span className="text-[#ff4400]">.</span>
              </h2>
              <ol className="mt-5 space-y-2.5 text-[16px] text-white/80">
                <li>1. Audit the Existing Website</li>
                <li>2. Identify UX &amp; Visual Gaps</li>
                <li>3. Redefine Information Architecture</li>
                <li>4. Build a Strong Visual Theme</li>
                <li>5. Design High-Fidelity UI</li>
                <li>6. Prototype &amp; Refine</li>
              </ol>
            </div>

            <div className="rounded-[20px] border border-black/10 bg-white p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                REDESIGN STRATEGY
              </h2>
              <p className="mt-4 text-[15px] leading-6 text-[#696970]">
                Clear Information Architecture — Navigation was simplified to:{' '}
                <span className="font-medium text-[#1a1a1a]">
                  Home, Rules, Story, Leaderboard, Play
                </span>
                . The hierarchy ensures users move logically from understanding → registering → participating.
              </p>
              <p className="mt-4 text-[15px] leading-6 text-[#696970]">
                Visual System — Minimal beige background (`#FFF2E4`), bold black sections for contrast, strong grid-based layout, and clear button styling.
              </p>
            </div>
          </section>

          {/* Design System & Before/After */}
          <section className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
            <div className="rounded-[20px] border border-black/10 bg-white p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                DESIGN SYSTEM
              </h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {['#FFF2E4', '#FFFFFF', '#000000'].map((hex) => (
                  <div
                    key={hex}
                    className="flex items-center gap-2.5 rounded-xl border border-black/10 px-3.5 py-2"
                  >
                    <span
                      className="h-6 w-6 rounded-md border border-black/15"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-[14px] font-medium">{hex}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-1">
                <span className="text-[13px] uppercase text-[#7c7f80]">Typography</span>
                <span className="text-[18px] font-semibold uppercase">WHIRLY BIRDIE</span>
                <span className="font-poppins text-[18px] font-semibold uppercase">POPPINS</span>
              </div>
            </div>

            <div className="rounded-[20px] border border-black/10 bg-white p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                BEFORE &amp; AFTER
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-[14px] font-semibold uppercase text-[#7c7f80]">
                    Before
                  </h3>
                  <ul className="mt-2 list-disc pl-4 space-y-1.5 text-[14px] text-[#696970]">
                    <li>No immersive theme</li>
                    <li>Weak content hierarchy</li>
                    <li>Basic layout</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold uppercase text-[#ff4400]">
                    After
                  </h3>
                  <ul className="mt-2 list-disc pl-4 space-y-1.5 text-[14px] text-[#1a1a1a]">
                    <li>Clear mystery-driven aesthetic</li>
                    <li>Improved user flow</li>
                    <li>Strong visual identity</li>
                    <li>Structured editorial layout</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Redesign High Fidelity Screens */}
          <section className="flex flex-col gap-8">
            <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
              REDESIGN SCREENS<span className="text-[#ff4400]">.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-6">
              {[...ENIGMA_IMAGES.redesignScreens, ...ENIGMA_IMAGES.showcase].map((src, idx) => (
                <div
                  key={src}
                  className="enigma-img-anim group overflow-hidden rounded-[18px] border border-black/10 bg-white"
                >
                  <img
                    src={src}
                    alt={`Enigma redesigned UI ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Responses */}
          <section className="rounded-[24px] bg-[#121111] p-8 md:p-12 text-white">
            <h2 className="text-[24px] md:text-[32px] font-semibold uppercase tracking-[-0.03em]">
              RESPONSES<span className="text-[#ff4400]">.</span>
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 grid-flow-dense gap-8">
              <div>
                <p className="text-[36px] font-semibold text-[#ff4400]">+30%</p>
                <p className="mt-1 text-[16px] text-white/85">Higher Interaction Rate*</p>
              </div>
              <div>
                <p className="text-[36px] font-semibold text-[#ff4400]">+25%</p>
                <p className="mt-1 text-[16px] text-white/85">Increase in Gameplay Participation*</p>
              </div>
              <div>
                <p className="text-[36px] font-semibold text-[#ff4400]">+40%</p>
                <p className="mt-1 text-[16px] text-white/85">
                  Improved Navigation Clarity* (Based on User Feedback)
                </p>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section className="flex flex-col gap-8">
            <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
              REVIEWS<span className="text-[#ff4400]">.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
              <blockquote className="rounded-[20px] border border-[#121111] bg-white p-8">
                <p className="text-[16px] leading-7 text-[#696970]">
                  &ldquo;The redesigned ENIGMA website exceeded our expectations. The new design feels structured, modern, and much more professional compared to the previous version. It perfectly captured the spirit of our tech fest while making navigation clear and engaging for participants. The attention to detail and overall visual consistency significantly improved our event&apos;s digital presence.&rdquo;
                </p>
                <footer className="mt-6">
                  <p className="font-semibold uppercase text-[#1a1a1a]">NIRANJAN</p>
                  <p className="text-[14px] text-[#7c7f80]">(chief coordinator, invento)</p>
                </footer>
              </blockquote>

              <blockquote className="rounded-[20px] border border-[#121111] bg-white p-8 flex flex-col justify-between">
                <p className="text-[16px] leading-7 text-[#696970]">
                  &ldquo;The transformation was remarkable. What once felt basic now feels polished and event-ready. The redesign gave ENIGMA the digital presence it truly deserved.&rdquo;
                </p>
                <footer className="mt-6">
                  <p className="font-semibold uppercase text-[#1a1a1a]">NAVEEN</p>
                </footer>
              </blockquote>
            </div>
          </section>

          {/* Latest Designs */}
          <section className="border-t border-black/10 pt-16">
            <h2 className="text-[20px] font-semibold uppercase tracking-[-0.02em] text-[#696970] mb-6">
              LATEST DESIGNS
            </h2>
            <Link
              to="/classmate"
              className="group grid grid-cols-1 md:grid-cols-2 items-center gap-8 rounded-[20px] border border-black/10 bg-white p-6 transition-colors hover:border-[#121111]"
            >
              <div className="h-[260px] overflow-hidden rounded-[14px] bg-[#121111]">
                <img
                  src={IMAGES.classmateCover}
                  alt="Classmate Peer Learning App"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-[28px] font-semibold uppercase tracking-[-0.03em] text-[#1a1a1a]">
                  CLASSMATE <span className="text-[#696970]">- PEER LEARNING APP</span>
                  <span className="text-[#ff4400]">.</span>
                </h3>
                <p className="text-[16px] text-[#7c7f80]">
                  30% Improvement in Academic Collaboration Between Students Across College
                </p>
                <span className="inline-flex items-center gap-2 text-[15px] font-medium text-[#1a1a1a] group-hover:text-[#ff4400]">
                  Explore case study <ArrowRight size={16} weight="bold" />
                </span>
              </div>
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
