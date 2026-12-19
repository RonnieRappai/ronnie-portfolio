import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PaperPlaneTilt, PenNib, ChatsCircle } from '@phosphor-icons/react';
import { RRLogo } from './RRLogo';

const STICKERS = [
  { id: 'slot-0', x: '17%', y: '78%', baseRot: -12 },
  { id: 'slot-1', x: '31%', y: '20%', baseRot: -8 },
  { id: 'slot-2', x: '50%', y: '48%', baseRot: 4 },
  { id: 'slot-3', x: '68%', y: '78%', baseRot: -6 },
  { id: 'slot-4', x: '84%', y: '24%', baseRot: 0 },
];

/**
 * Interactive display wordmark + 5 ambient/magnetic floating stickers.
 * variant="footer" renders footer identity stickers; variant="contact" renders
 * distinct collaboration/booking elements around LET'S CONNECT.
 */
export default function InteractiveStickerStage({
  wordmark = 'RONNIE',
  dark = true,
  variant = 'footer',
  asHeading = false,
  srSubtitle = '',
  className = '',
}) {
  const stageRef = useRef(null);
  const pieceRefs = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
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

      const spinEl = stageRef.current?.querySelector('.stage-spin-badge');
      if (spinEl) {
        gsap.to(spinEl, {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }
    });

    return () => mm.revert();
  }, []);

  const nudgePiece = (el, dx, dy) => {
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
        nudgePiece(el, (distX / dist) * force, (distY / dist) * force);
      }
    });
  };

  const handlePieceTap = (idx) => {
    const el = pieceRefs.current[idx];
    if (!el) return;
    const angle = (idx * 72 * Math.PI) / 180;
    nudgePiece(el, Math.cos(angle) * 34, -28 + Math.sin(angle) * 20);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleStageMove}
      className={`relative flex w-full items-center justify-center py-14 sm:py-20 select-none overflow-visible ${className}`}
    >
      {/* Centerpiece Nekta Display Wordmark */}
      {asHeading ? (
        <h1
          className={`font-display pointer-events-none whitespace-nowrap text-center font-normal uppercase leading-[0.88] tracking-[0.04em] ${
            wordmark.length > 7
              ? 'text-[clamp(2.45rem,11.2vw,9.2rem)]'
              : 'text-[clamp(3.6rem,20vw,16.5rem)]'
          } ${dark ? 'text-white' : 'text-[#111212]'}`}
        >
          {wordmark}
          {srSubtitle && <span className="sr-only">{srSubtitle}</span>}
        </h1>
      ) : (
        <div
          aria-label={wordmark}
          className={`font-display pointer-events-none whitespace-nowrap text-center font-normal uppercase leading-[0.88] tracking-[0.04em] ${
            wordmark.length > 7
              ? 'text-[clamp(2.45rem,11.2vw,9.2rem)]'
              : 'text-[clamp(3.6rem,20vw,16.5rem)]'
          } ${dark ? 'text-white' : 'text-[#111212]'}`}
        >
          {wordmark}
        </div>
      )}

      {variant === 'contact' ? (
        <>
          {/* Contact 1: Amber Four-Leaf Clover Sticker */}
          <button
            ref={(el) => {
              pieceRefs.current[0] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(0)}
            aria-label="Amber design clover sticker"
            style={{
              left: STICKERS[0].x,
              top: STICKERS[0].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 w-[12%] min-w-[52px] max-w-[100px] cursor-pointer focus:outline-none"
          >
            <svg viewBox="0 0 80 80" className="w-full h-auto drop-shadow-md" aria-hidden="true">
              <path
                d="M12 14 C30 14, 40 24, 40 40 C24 40, 12 30, 12 14 Z"
                fill="#ECB22E"
                stroke="#111212"
                strokeWidth="3"
              />
              <path
                d="M68 14 C50 14, 40 24, 40 40 C56 40, 68 30, 68 14 Z"
                fill="#ECB22E"
                stroke="#111212"
                strokeWidth="3"
              />
              <path
                d="M12 66 C30 66, 40 56, 40 40 C24 40, 12 50, 12 66 Z"
                fill="#ECB22E"
                stroke="#111212"
                strokeWidth="3"
              />
              <path
                d="M68 66 C50 66, 40 56, 40 40 C56 40, 68 50, 68 66 Z"
                fill="#ECB22E"
                stroke="#111212"
                strokeWidth="3"
              />
            </svg>
          </button>

          {/* Contact 2: Coral Paper Plane Pill ("SEND") */}
          <button
            ref={(el) => {
              pieceRefs.current[1] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(1)}
            aria-label="Send message sticker"
            style={{
              left: STICKERS[1].x,
              top: STICKERS[1].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 inline-flex items-center gap-2 border-2 border-[#111212] bg-[#E01E5A] px-3 py-2 sm:px-4 sm:py-2.5 font-mono text-[11px] sm:text-[13px] font-bold uppercase text-white shadow-[4px_4px_0_0_#111212] cursor-pointer focus:outline-none"
          >
            <PaperPlaneTilt size={18} weight="fill" />
            <span>PING ME</span>
          </button>

          {/* Contact 3: Center Cyan 1:1 Session Chat Bubble Tag */}
          <button
            ref={(el) => {
              pieceRefs.current[2] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(2)}
            aria-label="1:1 conversation sticker"
            style={{
              left: STICKERS[2].x,
              top: STICKERS[2].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 inline-flex items-center gap-2 rounded-full border-2 border-[#111212] bg-[#36C5F0] px-4 py-2 sm:px-6 sm:py-3 font-mono text-[12px] sm:text-[15px] font-bold uppercase text-[#111212] shadow-[4px_4px_0_0_#111212] cursor-pointer focus:outline-none"
          >
            <ChatsCircle size={20} weight="fill" />
            <span>1:1 CHAT</span>
          </button>

          {/* Contact 4: Mint Vector Pen Nib Card */}
          <button
            ref={(el) => {
              pieceRefs.current[3] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(3)}
            aria-label="Design craft pen nib sticker"
            style={{
              left: STICKERS[3].x,
              top: STICKERS[3].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center border-2 border-[#111212] bg-[#2FBC81] text-[#111212] shadow-[4px_4px_0_0_#111212] cursor-pointer focus:outline-none"
          >
            <PenNib size={26} weight="fill" />
          </button>

          {/* Contact 5: Spinning Soft-Cyan Concentric Signal / Starburst */}
          <button
            ref={(el) => {
              pieceRefs.current[4] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(4)}
            aria-label="Spinning Figma starburst sticker"
            style={{
              left: STICKERS[4].x,
              top: STICKERS[4].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 w-[11%] min-w-[46px] max-w-[92px] cursor-pointer focus:outline-none"
          >
            <svg
              viewBox="0 0 64 64"
              className="stage-spin-badge w-full h-auto drop-shadow-md"
              aria-hidden="true"
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <rect
                  key={deg}
                  x="28"
                  y="3"
                  width="8"
                  height="16"
                  fill="#36C5F0"
                  stroke="#111212"
                  strokeWidth="1.8"
                  transform={`rotate(${deg} 32 32)`}
                />
              ))}
              <circle cx="32" cy="32" r="9" fill="#ECB22E" stroke="#111212" strokeWidth="2" />
            </svg>
          </button>
        </>
      ) : (
        <>
          {/* Footer 1: Mint Green Blob Character */}
          <button
            ref={(el) => {
              pieceRefs.current[0] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(0)}
            aria-label="Nudge mascot sticker"
            style={{
              left: STICKERS[0].x,
              top: STICKERS[0].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 w-[13%] min-w-[54px] max-w-[116px] cursor-pointer focus:outline-none"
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

          {/* Footer 2: Cyan Cursor + Square Selection Frame */}
          <button
            ref={(el) => {
              pieceRefs.current[1] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(1)}
            aria-label="Nudge selection tool sticker"
            style={{
              left: STICKERS[1].x,
              top: STICKERS[1].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 w-[11%] min-w-[48px] max-w-[102px] cursor-pointer focus:outline-none"
          >
            <svg viewBox="0 0 100 100" className="w-full h-auto drop-shadow-lg" aria-hidden="true">
              <rect
                x="14"
                y="14"
                width="58"
                height="58"
                fill="#36C5F0"
                stroke="#111212"
                strokeWidth="3"
              />
              <rect x="8" y="8" width="12" height="12" fill="#FFFFFF" stroke="#111212" strokeWidth="2.5" />
              <rect x="66" y="8" width="12" height="12" fill="#FFFFFF" stroke="#111212" strokeWidth="2.5" />
              <rect x="8" y="66" width="12" height="12" fill="#FFFFFF" stroke="#111212" strokeWidth="2.5" />
              <polygon
                points="56,52 92,66 72,74 64,94"
                fill="#FFFFFF"
                stroke="#111212"
                strokeWidth="3"
              />
            </svg>
          </button>

          {/* Footer 3: Amber Badge with RR. SVG Logo */}
          <button
            ref={(el) => {
              pieceRefs.current[2] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(2)}
            aria-label="RR. badge sticker"
            style={{
              left: STICKERS[2].x,
              top: STICKERS[2].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 inline-flex items-center justify-center border-2 border-[#111212] bg-[#ECB22E] px-4 py-2 sm:px-7 sm:py-3.5 shadow-lg cursor-pointer"
          >
            <RRLogo className="h-6 sm:h-10 md:h-12 w-auto" ink="#111212" dotColor="#ff4400" />
          </button>

          {/* Footer 4: Malayalam Desh Keycap Sticker */}
          <button
            ref={(el) => {
              pieceRefs.current[3] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(3)}
            aria-label="Desh keyboard keycap sticker"
            style={{
              left: STICKERS[3].x,
              top: STICKERS[3].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 flex h-12 w-12 sm:h-20 sm:w-20 items-center justify-center border-2 border-[#111212] bg-[#A4E5F8] text-[#111212] shadow-[4px_4px_0_0_#36C5F0] cursor-pointer"
          >
            <span className="font-editorial text-[20px] sm:text-[32px] font-bold leading-none">
              മ
            </span>
          </button>

          {/* Footer 5: Rotating Pink Blossom Sticker */}
          <button
            ref={(el) => {
              pieceRefs.current[4] = el;
            }}
            type="button"
            onClick={() => handlePieceTap(4)}
            aria-label="Pink blossom sticker"
            style={{
              left: STICKERS[4].x,
              top: STICKERS[4].y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-10 w-[10%] min-w-[44px] max-w-[94px] cursor-pointer focus:outline-none"
          >
            <svg
              viewBox="0 0 64 64"
              className="stage-spin-badge w-full h-auto drop-shadow-lg"
              aria-hidden="true"
            >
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
        </>
      )}
    </div>
  );
}
