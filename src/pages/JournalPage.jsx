import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Quotes } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { SelectionBox } from '../components/NudgePrimitives';
import { MOTION_PRINCIPLES, TESTIMONIALS } from '../data/portfolioData';

export default function JournalPage() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.jrn-reveal',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.jrn-reveal', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas pt-12 pb-20">
        <div className="mx-auto max-w-[1220px] px-4 md:px-10 space-y-24">
          <header className="jrn-reveal">
            <h1 className="font-display text-[clamp(3rem,8vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
              JOURNAL
            </h1>
            <p className="mt-4 max-w-2xl font-editorial text-[18px] text-[#454747]">
              Notes on motion choreography, usability craft, and kind words from
              teammates, engineers, and design mentees.
            </p>
          </header>

          {/* Motion Principles in Pastel Sticky Notes */}
          <section className="jrn-reveal">
            <div className="mb-8">
              <span className="font-hand text-[32px] text-[#111212]">
                craft notes
              </span>
              <h2 className="font-editorial text-[34px] md:text-[42px] font-medium tracking-[-0.03em]">
                Motion &amp; Interaction Field Notes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-dense gap-5">
              {MOTION_PRINCIPLES.map((note, idx) => (
                <div
                  key={note.id}
                  className="p-6 border border-[#111212]/10 sticky-note-shadow"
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
                  <p className="font-mono text-[11px] uppercase text-[#111212]/70">
                    {note.meta}
                  </p>
                  <h3 className="mt-2 font-editorial text-[24px] font-medium tracking-[-0.02em]">
                    {note.title}
                  </h3>
                  <p className="mt-2 font-editorial text-[15px] font-semibold text-[#111212]">
                    {note.lead}
                  </p>
                  <p className="mt-2 font-editorial text-[14px] leading-[1.5] text-[#111212]/80">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Kind Words / Figma Comment Cards */}
          <section className="jrn-reveal">
            <SelectionBox
              color="#ECB22E"
              strokeWidth={1.5}
              handleFill="#FFFFFF"
              handleBorder="#ECB22E"
              handleSize={10}
              tag="KIND WORDS"
              tagBg="#ECB22E"
              tagText="#111212"
              className="bg-white/90 p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-dense gap-6">
                {TESTIMONIALS.map((t) => (
                  <div
                    key={t.author}
                    className="rounded-xl border border-[#111212]/10 bg-white comment-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#E5E7EB] px-4 py-2.5 font-mono text-[11px] uppercase text-[#767777]">
                        <span>COMMENT</span>
                        <span>{t.badge}</span>
                      </div>
                      <div className="p-5">
                        <Quotes size={18} weight="fill" className="text-[#36C5F0] mb-2" />
                        <p className="font-editorial text-[15px] leading-[1.5] text-[#111212]">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-[#E5E7EB] px-5 py-3.5 bg-[#F1F2F3]/50">
                      <p className="font-editorial text-[14px] font-semibold text-[#111212]">
                        {t.author}
                      </p>
                      <p className="font-mono text-[11px] text-[#767777]">
                        {t.role}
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
