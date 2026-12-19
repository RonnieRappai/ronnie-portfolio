import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import InteractiveStickerStage from '../components/InteractiveStickerStage';
import SeoHead from '../components/SeoHead';
import { useTheme } from '../components/ThemeContext';
import { RuriPrimaryButton } from '../components/NudgePrimitives';
import { CONTACT_INFO, LINKS } from '../data/portfolioData';

export default function ContactPage() {
  const pageRef = useRef(null);
  const { openSessionModal } = useTheme();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.cnt-enter',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.cnt-enter', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SeoHead
        title="Contact Ronnie Rappai — Book a 1:1 UX/UI Design Session"
        description="Connect with Ronnie Rappai, UX/UI Designer and Product Designer in Kerala, India. Book a 1:1 UX session or reach out for product design roles and UX audits."
        path="/contact"
        pageType="ContactPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <SiteHeader />

      <main className="overflow-x-clip w-full max-w-full nudge-grid-canvas bg-white text-[#111212]">
        <section className="mx-auto flex min-h-[calc(100svh-120px)] max-w-[1360px] flex-col items-center justify-center px-4 py-12 md:px-10 md:py-16">
          {/* Interactive White-Background / Black-Text Wordmark Stage with Unique Contact Elements */}
          <div className="cnt-enter w-full">
            <InteractiveStickerStage
              wordmark="LETS CONNECT"
              dark={false}
              variant="contact"
              asHeading
              srSubtitle=" — Contact Ronnie Rappai, UX/UI Designer and Product Designer in Kerala, India"
              className="my-4 md:my-6"
            />
          </div>

          <p className="cnt-enter max-w-[540px] text-center font-editorial text-[18px] md:text-[21px] leading-[1.5] text-[#454747]">
            Have a product challenge, UX audit, or design conversation in mind? Let&apos;s jump on
            a call and explore it together.
          </p>

          {/* Primary Book 1:1 Session CTA -> Popup Form Forwarding to ronnierappai.in@gmail.com */}
          <div className="cnt-enter mt-8 flex justify-center">
            <RuriPrimaryButton
              type="button"
              onClick={openSessionModal}
              label="BOOK 1:1 SESSION"
            />
          </div>

          <div className="cnt-enter mt-6 flex flex-wrap items-center justify-center gap-4 font-mono text-[12px] uppercase text-[#767777]">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="hover:text-[#111212] hover:underline"
            >
              {CONTACT_INFO.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="hover:text-[#111212] hover:underline"
            >
              {CONTACT_INFO.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111212] hover:underline"
            >
              LINKEDIN
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
