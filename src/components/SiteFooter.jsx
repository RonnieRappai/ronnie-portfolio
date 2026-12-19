import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PixelRuler } from './NudgePrimitives';
import InteractiveStickerStage from './InteractiveStickerStage';
import { CONTACT_INFO, LINKS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_COLOR_BLOCKS = [
  '#36C5F0',
  '#ECB22E',
  '#2FBC81',
  '#E01E5A',
  '#36C5F0',
  '#ECB22E',
  '#2FBC81',
  '#E01E5A',
  '#36C5F0',
  '#ECB22E',
  '#2FBC81',
  '#E01E5A',
];

export default function SiteFooter() {
  const footerRef = useRef(null);
  const colorBarRef = useRef(null);
  const [senderMail, setSenderMail] = useState('');
  const [sent, setSent] = useState(false);

  // Scroll-linked horizontal color strip movement
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (colorBarRef.current && footerRef.current) {
        gsap.fromTo(
          colorBarRef.current,
          { xPercent: -40 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const handleSendMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Portfolio Project Inquiry — Ronnie Rappai');
    const body = encodeURIComponent(
      senderMail
        ? `Hi Ronnie,\n\nI visited your portfolio and would love to connect.\n\nReply to: ${senderMail}`
        : 'Hi Ronnie,\n\nI visited your portfolio and would love to connect.'
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <footer
      ref={footerRef}
      data-cursor-invert="true"
      className="relative mt-20 w-full bg-[#111212] text-white"
    >
      {/* Top Stepped Figma Color Strip — Shifts Sideways on Up/Down Scroll */}
      <div
        aria-hidden="true"
        className="w-full h-3.5 overflow-hidden border-t-2 border-[#111212]"
      >
        <div
          ref={colorBarRef}
          className="flex h-full w-[180%] will-change-transform"
        >
          {FOOTER_COLOR_BLOCKS.map((hex, i) => (
            <span
              key={i}
              className="flex-1 h-full border-r-2 border-[#111212]"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 pt-14 pb-10 md:px-10 md:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 2 Nav Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-8 max-w-[440px]">
            <div>
              <h3 className="font-editorial text-[22px] font-semibold tracking-[-0.02em] text-white mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 font-editorial text-[16px] text-white/80">
                <li>
                  <Link to="/" className="hover:text-[#36C5F0] hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#36C5F0] hover:underline">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="hover:text-[#36C5F0] hover:underline">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#36C5F0] hover:underline">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/#guestbook" className="hover:text-[#36C5F0] hover:underline">
                    Guestbook
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-editorial text-[22px] font-semibold tracking-[-0.02em] text-white mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 font-editorial text-[16px] text-white/80">
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-[#ECB22E] hover:underline"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#ECB22E] hover:underline"
                  >
                    Phone
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ECB22E] hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.resume}
                    download={LINKS.resumeFilename}
                    className="hover:text-[#ECB22E] hover:underline"
                  >
                    Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Direct Email Form */}
          <div className="lg:col-span-6 lg:max-w-[460px] lg:ml-auto w-full">
            <p className="font-editorial text-[17px] font-medium text-white mb-3">
              Send a message straight to my inbox.
            </p>
            <form onSubmit={handleSendMail} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={senderMail}
                onChange={(e) => setSenderMail(e.target.value)}
                placeholder="type here"
                aria-label="Your email address"
                className="w-full h-[50px] min-h-[50px] sm:w-auto sm:flex-1 border border-white/30 bg-[#1C1C1C] px-4 font-editorial text-[16px] text-white placeholder:text-white/45 focus:border-[#36C5F0] focus:outline-none"
              />
              <button
                type="submit"
                className={`w-full sm:w-auto h-[50px] min-h-[50px] px-6 font-mono text-[12px] font-medium uppercase tracking-tight transition-colors shrink-0 cursor-pointer ${
                  sent
                    ? 'bg-[#2FBC81] text-[#111212]'
                    : 'bg-[#36C5F0] text-[#111212] hover:bg-[#ECB22E]'
                }`}
              >
                {sent ? 'MAIL OPENED' : 'SEND MAIL'}
              </button>
            </form>
          </div>
        </div>

        {/* Centerpiece Interactive Wordmark "RONNIE" + 5 Moving Nudge Stickers */}
        <InteractiveStickerStage wordmark="RONNIE" dark className="mt-12 md:mt-16 mb-8" />

        {/* Bottom Legal Row */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6 font-mono text-[11px] uppercase text-white/60">
          <span>© 2026 RONNIE RAPPAI · UI/UX DESIGNER</span>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="hover:text-[#36C5F0]"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
      </div>

      <PixelRuler position="bottom" />
    </footer>
  );
}
