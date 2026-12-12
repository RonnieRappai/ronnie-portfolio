import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, Laptop, UserCircle, SquaresFour, ArrowRight } from '@phosphor-icons/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LINKS, IMAGES, CLASSMATE_IMAGES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ClassmatePage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.case-hero-anim',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
        );

        gsap.utils.toArray('.case-img-anim').forEach((img) => {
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
        gsap.set('.case-hero-anim, .case-img-anim', { y: 0, scale: 1, opacity: 1 });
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
          {/* Header */}
          <section className="flex flex-col gap-6">
            <h1 className="case-hero-anim text-[clamp(2rem,4.5vw,4rem)] font-semibold uppercase leading-[1.06] tracking-[-0.025em] text-[#1a1a1a]">
              CLASSMATE <span className="text-[#84848a]">- PEER LEARNING APP</span>
              <span className="text-[#ff4400]">.</span>
            </h1>

            <p className="case-hero-anim max-w-[820px] text-[22px] sm:text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#1a1a1a]">
              30% Improvement in Academic Collaboration Between Students Across College
            </p>

            <a
              href={LINKS.classmatePrototype}
              target="_blank"
              rel="noopener noreferrer"
              className="case-hero-anim inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:text-[#ff4400] w-fit"
            >
              VIEW PROTOTYPE
              <ArrowRight size={15} weight="bold" />
            </a>

            {/* 4-Col Metadata */}
            <div className="case-hero-anim mt-6 grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-8 border-t border-black/10 pt-8">
              <div className="flex flex-col gap-2">
                <Clock size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">Duration</span>
                <span className="text-[15px] text-[#7c7f80]">3 Weeks</span>
              </div>
              <div className="flex flex-col gap-2">
                <Laptop size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">My Role</span>
                <span className="text-[15px] text-[#7c7f80]">
                  User Research
                  <br />
                  UI/UX Designing
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <UserCircle size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">Teammates</span>
                <span className="text-[15px] text-[#7c7f80]">Navami BR</span>
              </div>
              <div className="flex flex-col gap-2">
                <SquaresFour size={18} className="text-[#696970]" />
                <span className="text-[16px] font-medium text-[#1a1a1a]">Tools Used</span>
                <span className="text-[15px] text-[#7c7f80]">Figma</span>
              </div>
            </div>
          </section>

          {/* Problem Statement & Solution */}
          <section className="flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
                PROBLEM STATEMENT
              </h2>
              <p className="max-w-[900px] text-[17px] leading-7 text-[#696970]">
                Peer learning in colleges is{' '}
                <span className="text-[#ff4400]">unstructured and inconsistent</span>, often limited to informal study groups that lose momentum quickly.{' '}
                <span className="text-[#ff4400]">Students hesitate to ask doubts openly</span>, and there is no dedicated system that sustains engagement or rewards knowledge sharing.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
                SOLUTION
              </h2>
              <p className="max-w-[900px] text-[17px] leading-7 text-[#696970]">
                CLASSMATE is a campus-exclusive peer learning platform that connects students as both learners and mentors. By introducing a structured system with{' '}
                <span className="text-[#ff4400]">gamified rewards, league upgrades, and recognition</span>, the app ensures sustained engagement and makes teaching prestigious within the college ecosystem.
              </p>
            </div>
          </section>

          {/* User Research & Key Findings */}
          <section className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-12">
            <div className="flex flex-col gap-4 rounded-[20px] border border-black/10 bg-white/80 p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                USER RESEARCH
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-[16px] leading-7 text-[#696970]">
                <li>Informal interviews with 5 - 10 college students</li>
                <li>Google Form survey</li>
                <li>Observation of existing WhatsApp study groups</li>
              </ul>
            </div>

            <div className="flex flex-col gap-4 rounded-[20px] border border-black/10 bg-white/80 p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                KEY FINDINGS
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-[16px] leading-7 text-[#696970]">
                <li>70% students hesitate to ask doubts publicly.</li>
                <li>65% rely on friends before exams.</li>
                <li>Most peer study groups become inactive after 1–2 weeks.</li>
                <li>
                  Students feel motivated when recognized publicly, given rewards, or given leadership roles.
                </li>
                <li>Teaching increases confidence and understanding.</li>
              </ul>
            </div>
          </section>

          {/* Core Insight */}
          <section className="rounded-[24px] bg-[#121111] p-8 md:p-12 text-white">
            <h2 className="text-[24px] md:text-[32px] font-semibold uppercase tracking-[-0.03em]">
              CORE INSIGHT<span className="text-[#ff4400]">.</span>
            </h2>
            <p className="mt-4 max-w-[820px] text-[18px] leading-8 text-white/90">
              Students are willing to teach and learn — but they need{' '}
              <span className="text-[#ff4400]">motivation, recognition, and structured incentives</span>. This insight led to the reward-based peer learning model.
            </p>
          </section>

          {/* User Personas */}
          <section className="flex flex-col gap-8">
            <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
              USER PERSONA
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
              <div className="flex flex-col gap-5 rounded-[20px] border border-black/10 bg-white p-8">
                <div>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-[#ff4400]">
                    Persona 01
                  </span>
                  <h3 className="mt-1 text-[24px] font-semibold text-[#1a1a1a]">
                    Arjun, 21
                  </h3>
                  <p className="mt-1 text-[15px] text-[#696970]">
                    Goal: Share knowledge and build reputation.
                  </p>
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold uppercase text-[#1a1a1a]">
                    Pain Points
                  </h4>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-[15px] text-[#696970]">
                    <li>No recognition for helping others.</li>
                    <li>No structured platform to teach.</li>
                    <li>Teaching feels informal and unnoticed.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold uppercase text-[#1a1a1a]">
                    Needs
                  </h4>
                  <p className="mt-1 text-[15px] text-[#696970]">
                    Recognition, Rewards, Growth system.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 rounded-[20px] border border-black/10 bg-white p-8">
                <div>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-[#ff4400]">
                    Persona 02
                  </span>
                  <h3 className="mt-1 text-[24px] font-semibold text-[#1a1a1a]">
                    Anjali, 19
                  </h3>
                  <p className="mt-1 text-[15px] text-[#696970]">
                    Goal: Understand difficult subjects before exams.
                  </p>
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold uppercase text-[#1a1a1a]">
                    Pain Points
                  </h4>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-[15px] text-[#696970]">
                    <li>Doesn&apos;t understand textbook explanations.</li>
                    <li>Study groups become inactive.</li>
                    <li>Hesitates to ask doubts in class.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold uppercase text-[#1a1a1a]">
                    Needs
                  </h4>
                  <p className="mt-1 text-[15px] text-[#696970]">
                    Quick doubt resolution, Friendly explanation, Motivation to stay consistent.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Competitive Audit */}
          <section className="flex flex-col gap-6">
            <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
              COMPETITIVE AUDIT
            </h2>
            <div className="overflow-hidden rounded-[18px] border border-black/10 bg-white">
              <div className="grid grid-cols-3 border-b border-black/10 bg-[#fafafa] px-6 py-4 text-[14px] font-semibold uppercase text-[#1a1a1a]">
                <span>Platform</span>
                <span>Strength</span>
                <span>Weakness</span>
              </div>
              <div className="grid grid-cols-3 border-b border-black/10 px-6 py-4 text-[15px] text-[#696970]">
                <span className="font-medium text-[#1a1a1a]">WhatsApp Study Groups</span>
                <span>Easy access</span>
                <span>No structure</span>
              </div>
              <div className="grid grid-cols-3 border-b border-black/10 px-6 py-4 text-[15px] text-[#696970]">
                <span className="font-medium text-[#1a1a1a]">YouTube</span>
                <span>Wide knowledge</span>
                <span>Not personalized</span>
              </div>
              <div className="grid grid-cols-3 px-6 py-4 text-[15px] text-[#696970]">
                <span className="font-medium text-[#1a1a1a]">Unacademy</span>
                <span>Professional teaching</span>
                <span>Not peer-based</span>
              </div>
            </div>
          </section>

          {/* Solution Overview & Key Features */}
          <section className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
                SOLUTION OVERVIEW
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-[17px] text-[#696970]">
                <li>Rewards both learners &amp; mentors</li>
                <li>Creates a gamified academic ecosystem</li>
                <li>Sustains long-term engagement</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
              <div className="rounded-[20px] border border-black/10 bg-white p-8">
                <h3 className="text-[22px] font-semibold uppercase tracking-[-0.02em] text-[#1a1a1a]">
                  LEARNER
                </h3>
                <ul className="mt-4 list-disc pl-5 space-y-2 text-[15px] text-[#696970]">
                  <li>Ask doubts, book peer sessions, and rate mentors</li>
                  <li>Earn points for attending sessions and completing learning streaks</li>
                  <li>Redeem rewards: Canteen coupons and Tech fest discount coupons</li>
                </ul>
              </div>

              <div className="rounded-[20px] border border-black/10 bg-white p-8">
                <h3 className="text-[22px] font-semibold uppercase tracking-[-0.02em] text-[#1a1a1a]">
                  MENTOR
                </h3>
                <ul className="mt-4 list-disc pl-5 space-y-2 text-[15px] text-[#696970]">
                  <li>Upload topic-based sessions and earn teaching points</li>
                  <li className="list-none -ml-5 pt-2 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1 text-[13px] font-medium text-[#1a1a1a]">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      Green League
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1 text-[13px] font-medium text-[#1a1a1a]">
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                      Blue League
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1 text-[13px] font-medium text-[#1a1a1a]">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      Red League
                    </span>
                  </li>
                  <li className="pt-2">
                    Higher leagues unlock Netflix monthly subscription, premium campus recognition, and special badges
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Design System & User Flow */}
          <section className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
            <div className="rounded-[20px] border border-black/10 bg-white p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                DESIGN SYSTEM
              </h2>
              <div className="mt-6 flex flex-wrap gap-4">
                {[
                  { hex: '#F7E8A9', label: 'Warm Sand' },
                  { hex: '#FFFFFF', label: 'Surface White' },
                  { hex: '#000000', label: 'Core Black' },
                ].map((c) => (
                  <div key={c.hex} className="flex items-center gap-3 rounded-xl border border-black/10 px-4 py-2.5">
                    <span
                      className="h-7 w-7 rounded-lg border border-black/15"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-[14px] font-medium text-[#1a1a1a]">
                      {c.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-black/10 bg-white p-8">
              <h2 className="text-[24px] font-semibold uppercase tracking-[-0.03em]">
                USER FLOW
              </h2>
              <div className="mt-4 space-y-4 text-[14px] leading-6 text-[#696970]">
                <p>
                  <strong className="text-[#1a1a1a]">Learner Flow:</strong> Login → Choose a Subject → Find Session → Join Session → Attend → Assessment → Earn Points → Redeem Rewards.
                </p>
                <p>
                  <strong className="text-[#1a1a1a]">Mentor Flow:</strong> Login → Create Session → Conduct → Receive Rating → Earn Points → League Upgrade → Redeem Rewards.
                </p>
              </div>
            </div>
          </section>

          {/* High Fidelity Designs */}
          <section className="flex flex-col gap-8">
            <h2 className="text-[28px] md:text-[36px] font-semibold uppercase tracking-[-0.04em]">
              HIGH FIDELITY DESIGNS<span className="text-[#ff4400]">.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-8">
              {CLASSMATE_IMAGES.map((src, idx) => (
                <div
                  key={src}
                  className="case-img-anim group overflow-hidden rounded-[18px] border border-black/10 bg-white"
                >
                  <img
                    src={src}
                    alt={`Classmate high fidelity screen ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Next Project */}
          <section className="border-t border-black/10 pt-16">
            <h2 className="text-[20px] font-semibold uppercase tracking-[-0.02em] text-[#696970] mb-6">
              NEXT PROJECT
            </h2>
            <Link
              to="/enigma"
              className="group grid grid-cols-1 md:grid-cols-2 items-center gap-8 rounded-[20px] border border-black/10 bg-white p-6 transition-colors hover:border-[#121111]"
            >
              <div className="h-[260px] overflow-hidden rounded-[14px] bg-[#121111]">
                <img
                  src={IMAGES.enigmaCover}
                  alt="Enigma Online Treasure Hunt Game"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-[28px] font-semibold uppercase tracking-[-0.03em] text-[#1a1a1a]">
                  ENIGMA <span className="text-[#696970]">- ONLINE TREASURE HUNT GAME</span>
                  <span className="text-[#ff4400]">.</span>
                </h3>
                <p className="text-[16px] text-[#7c7f80]">
                  Estimated 35% Improvement in Engagement Based on Post-Event Feedback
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
