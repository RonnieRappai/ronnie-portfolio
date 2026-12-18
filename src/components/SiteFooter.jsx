import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from '@phosphor-icons/react';
import { PixelRuler } from './NudgePrimitives';
import { RRLogo } from './RRLogo';
import { CONTACT_INFO, LINKS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const STICKERS = [
  { id: 'blob', x: '17%', y: '78%', baseRot: -12 },
  { id: 'cursor', x: '31%', y: '20%', baseRot: -8 },
  { id: 'badge', x: '50%', y: '48%', baseRot: 4 },
  { id: 'key', x: '68%', y: '78%', baseRot: -6 },
  { id: 'flower', x: '84%', y: '24%', baseRot: 0 },
];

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
  const stageRef = useRef(null);
  const pieceRefs = useRef([]);
  const [senderMail, setSenderMail] = useState('');
  const [sent, setSent] = useState(false);

  // Automatic ambient idle float + Scroll-linked horizontal color strip movement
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

      pieceRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.to(el, {
          yPercent: idx % 2 === 0 ? -6 : 6,
          rotation: STICKERS[idx].baseRot + (idx % 2 === 0 ? 4 : -4),
          duration: 2.6 + idx * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      gsap.to('.footer-flower-spin', {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    });

    return () => mm.revert();
  }, []);

  // Nudge-Footer cursor/touch spring impulse + overshoot return
  const nudgePiece = (el, dx, dy, rotDelta) => {
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(el, 'x,y');
    gsap.to(el, {
      x: dx,
      y: dy,
      scale: 1.08,
      duration: 0.28,
      ease: 'power2.out',
      overwrite: 'auto',
      onComplete: () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 1.15,
          ease: 'elastic.out(1.1, 0.42)',
        });
      },
    });
  };

  const handleStageMove = (e) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    pieceRefs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left - rect.left + r.width / 2;
      const cy = r.top - rect.top + r.height / 2;
      const distX = cx - px;
      const distY = cy - py;
      const dist = Math.hypot(distX, distY);

      if (dist < 130 && dist > 1) {
        const force = ((130 - dist) / 130) * 38;
        nudgePiece(el, (distX / dist) * force, (distY / dist) * force, (distX / dist) * 6);
      }
    });
  };

  const handlePieceTap = (idx) => {
    const el = pieceRefs.current[idx];
    if (!el) return;
    const angle = (idx * 72 * Math.PI) / 180;
    nudgePiece(el, Math.cos(angle) * 34, -28 + Math.sin(angle) * 20, 12);
  };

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
        {/* Top Row: 2 Navigation Columns (Studio Base removed) + Full-Size Mobile Email Box */}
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
                  <Link to="/graphicdesign" className="hover:text-[#36C5F0] hover:underline">
                    Playground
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
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ECB22E] hover:underline"
                  >
                    Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Direct Email Form — Normal Full Height/Width on Mobile */}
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

        {/* Centerpiece Interactive Wordmark "RONNIE" + 5 Nudge Illustrations */}
        <div
          ref={stageRef}
          onPointerMove={handleStageMove}
          className="relative mt-12 md:mt-16 mb-8 flex w-full items-center justify-center py-10 sm:py-16 select-none overflow-visible"
        >
          {/* Giant Centerpiece Nekta Display Wordmark */}
          <div
            aria-label="RONNIE"
            className="font-display pointer-events-none whitespace-nowrap text-center text-[clamp(3.6rem,20vw,16.5rem)] font-normal uppercase leading-[0.88] tracking-[0.045em] text-white"
          >
            RONNIE
          </div>

          {/* Illustration 1: Mint Green Blob Character */}
          <button
            ref={(el) => { pieceRefs.current[0] = el; }}
            type="button"
            onClick={() => handlePieceTap(0)}
            aria-label="Nudge mascot sticker"
            style={{ left: STICKERS[0].x, top: STICKERS[0].y, transform: 'translate(-50%, -50%)' }}
            className="absolute z-10 w-[13%] min-w-[54px] max-w-[120px] cursor-pointer focus:outline-none"
          >
            <svg viewBox="0 0 120 96" className="w-full h-auto drop-shadow-lg" aria-hidden="true">
              <path
                d="M14 88 C3 72, 8 52, 24 46 C10 32, 14 10, 34 8 C48 6, 56 16, 62 24 C68 12, 82 6, 98 14 C112 22, 114 44, 102 54 C114 62, 110 80, 96 88 Z"
                fill="#2FBC81"
                stroke="#111212"
                strokeWidth="3"
              />
              <rect x="58" y="30" width="7" height="15" rx="3.5" fill="#111212" />
              <rect x="70" y="30" width="7" height="15" rx="3.5" fill="#111212" />
            </svg>
          </button>

          {/* Illustration 2: Cyan Cursor + Square Selection Frame */}
          <button
            ref={(el) => { pieceRefs.current[1] = el; }}
            type="button"
            onClick={() => handlePieceTap(1)}
            aria-label="Nudge selection tool sticker"
            style={{ left: STICKERS[1].x, top: STICKERS[1].y, transform: 'translate(-50%, -50%)' }}
            className="absolute z-10 w-[11%] min-w-[48px] max-w-[105px] cursor-pointer focus:outline-none"
          >
            <svg viewBox="0 0 100 100" className="w-full h-auto drop-shadow-lg" aria-hidden="true">
              <rect x="14" y="14" width="58" height="58" fill="#36C5F0" stroke="#111212" strokeWidth="3" />
              <rect x="8" y="8" width="12" height="12" fill="#FFFFFF" stroke="#111212" strokeWidth="2.5" />
              <rect x="66" y="8" width="12" height="12" fill="#FFFFFF" stroke="#111212" strokeWidth="2.5" />
              <rect x="8" y="66" width="12" height="12" fill="#FFFFFF" stroke="#111212" strokeWidth="2.5" />
              <polygon points="56,52 92,66 72,74 64,94" fill="#FFFFFF" stroke="#111212" strokeWidth="3" />
            </svg>
          </button>

          {/* Illustration 3: Enlarged Amber Badge with RR. SVG Logo */}
          <button
            ref={(el) => { pieceRefs.current[2] = el; }}
            type="button"
            onClick={() => handlePieceTap(2)}
            aria-label="RR. badge sticker"
            style={{ left: STICKERS[2].x, top: STICKERS[2].y, transform: 'translate(-50%, -50%)' }}
            className="absolute z-10 inline-flex items-center justify-center border-2 border-[#111212] bg-[#ECB22E] px-4 py-2 sm:px-7 sm:py-3.5 shadow-lg cursor-pointer"
          >
            <RRLogo className="h-6 sm:h-10 md:h-12 w-auto" ink="#111212" dotColor="#ff4400" />
          </button>

          {/* Illustration 4: Malayalam Desh Keycap Sticker */}
          <button
            ref={(el) => { pieceRefs.current[3] = el; }}
            type="button"
            onClick={() => handlePieceTap(3)}
            aria-label="Desh keyboard keycap sticker"
            style={{ left: STICKERS[3].x, top: STICKERS[3].y, transform: 'translate(-50%, -50%)' }}
            className="absolute z-10 flex h-12 w-12 sm:h-20 sm:w-20 items-center justify-center border-2 border-[#111212] bg-[#A4E5F8] text-[#111212] shadow-[4px_4px_0_0_#36C5F0] cursor-pointer"
          >
            <span className="font-editorial text-[20px] sm:text-[32px] font-bold leading-none">
              മ
            </span>
          </button>

          {/* Illustration 5: Rotating Pink Blossom Sticker */}
          <button
            ref={(el) => { pieceRefs.current[4] = el; }}
            type="button"
            onClick={() => handlePieceTap(4)}
            aria-label="Pink blossom sticker"
            style={{ left: STICKERS[4].x, top: STICKERS[4].y, transform: 'translate(-50%, -50%)' }}
            className="absolute z-10 w-[10%] min-w-[44px] max-w-[96px] cursor-pointer focus:outline-none"
          >
            <svg viewBox="0 0 64 64" className="footer-flower-spin w-full h-auto drop-shadow-lg" aria-hidden="true">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <ellipse
                  key={deg}
                  cx="32"
                  cy="12"
                  rx="5"
                  ry="10"
                  fill="#E01E5A"
                  transform={`rotate(${deg} 32 32)`}
                />
              ))}
              <circle cx="32" cy="32" r="7" fill="#FFFFFF" />
            </svg>
          </button>
        </div>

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
