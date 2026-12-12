import { useRef } from 'react';
import gsap from 'gsap';

function runSlowHoverWave(el, targetRot) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.killTweensOf(el, 'rotation,scale');
  gsap.fromTo(
    el,
    { rotation: -targetRot * 0.45, scale: 1.01 },
    {
      rotation: targetRot,
      scale: 1.03,
      duration: 0.65,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut',
      onComplete: () => {
        gsap.to(el, {
          rotation: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
        });
      },
    }
  );
}

/**
 * Shared smooth cartoon open 5-finger palm built from soft rounded pill capsules (no jagged vertices)
 */
function OpenCartoonHandSvg({ color, flipX = false, className = '' }) {
  return (
    <g transform={flipX ? 'scale(-1, 1)' : undefined} className={className}>
      {/* Rounded palm base joining smoothly with arm */}
      <ellipse cx="14" cy="0" rx="22" ry="18" fill={color} />
      {/* 5 thick rounded pill-capsule fingers radiating cleanly */}
      {/* Thumb (upper-inner) */}
      <line x1="6" y1="-10" x2="-4" y2="-32" stroke={color} strokeWidth="12" strokeLinecap="round" />
      {/* Index */}
      <line x1="16" y1="-11" x2="28" y2="-36" stroke={color} strokeWidth="11.5" strokeLinecap="round" />
      {/* Middle */}
      <line x1="25" y1="-4" x2="46" y2="-22" stroke={color} strokeWidth="11.5" strokeLinecap="round" />
      {/* Ring */}
      <line x1="27" y1="5" x2="50" y2="-1" stroke={color} strokeWidth="11" strokeLinecap="round" />
      {/* Pinky */}
      <line x1="23" y1="12" x2="43" y2="17" stroke={color} strokeWidth="10" strokeLinecap="round" />

      {/* Subtle clean white inner palm & finger crease lines */}
      <path
        d="M 10 -6 Q 17 -1 14 7"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 12 -15 L 15 -22 M 23 -9 L 28 -14 M 27 0 L 33 0 M 24 8 L 30 11"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * 1. TOP-LEFT: Yellow (#FFBB02) bold thick arm inclined slightly downward with smooth open palm
 */
export function YellowTopLeftHand({ className = '' }) {
  const wrapRef = useRef(null);

  return (
    <div
      className={`hero-hand-tl-wrap pointer-events-auto cursor-pointer select-none ${className}`}
      onPointerEnter={() => runSlowHoverWave(wrapRef.current, 6)}
      onClick={() => runSlowHoverWave(wrapRef.current, 6)}
      role="button"
      tabIndex={0}
      aria-label="Interactive yellow waving hand"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          runSlowHoverWave(wrapRef.current, 6);
        }
      }}
    >
      <div ref={wrapRef} className="hero-hand-tl-swing origin-left will-change-transform">
        <svg
          viewBox="0 0 380 205"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {/* Chunky sweeping arm angled slightly downward */}
          <path
            d="M -32 82 C 42 74, 86 138, 158 122 C 218 108, 242 138, 286 146"
            stroke="#FFBB02"
            strokeWidth="56"
            strokeLinecap="round"
            fill="none"
          />
          <g transform="translate(292, 146) rotate(14) scale(1.12)">
            <OpenCartoonHandSvg color="#FFBB02" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * 2. TOP-RIGHT: Mint-Green (#7AE5C9) bold wavy arm inclined slightly downward + Shaka hand + #7270F5 rays
 */
export function GreenTopRightHand({ className = '' }) {
  const wrapRef = useRef(null);

  return (
    <div
      className={`hero-hand-tr-wrap pointer-events-auto cursor-pointer select-none ${className}`}
      onPointerEnter={() => runSlowHoverWave(wrapRef.current, -6)}
      onClick={() => runSlowHoverWave(wrapRef.current, -6)}
      role="button"
      tabIndex={0}
      aria-label="Interactive green shaka hand"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          runSlowHoverWave(wrapRef.current, -6);
        }
      }}
    >
      <div ref={wrapRef} className="hero-hand-tr-swing origin-right will-change-transform">
        <svg
          viewBox="0 0 380 215"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {/* Thick wavy green thread angled slightly downward into center */}
          <path
            d="M 412 88 C 336 78, 304 146, 226 128 C 154 112, 134 166, 86 142 C 68 132, 70 112, 78 96"
            stroke="#7AE5C9"
            strokeWidth="56"
            strokeLinecap="round"
            fill="none"
          />
          {/* Shaka hand inclined slightly downward toward center + sparkle rays */}
          <g transform="translate(26, 22) rotate(-10) scale(1.18)">
            <path
              d="M 22 16 L 15 3 M 41 13 L 41 -1 M 60 18 L 70 5"
              stroke="#7270F5"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <path
              d="M 23 45 C 10 42, -1 35, 4 28 C 9 22, 21 28, 31 32 C 36 29, 47 29, 53 35 C 60 25, 67 13, 74 17 C 81 21, 74 40, 65 54 C 58 65, 49 72, 33 67 C 24 64, 22 54, 23 45 Z"
              fill="#7AE5C9"
            />
            <path
              d="M 32 39 C 38 35, 45 36, 49 41 M 30 47 C 37 43, 44 44, 48 49 M 31 55 C 37 52, 43 53, 46 57"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * 3. BOTTOM-LEFT: Violet (#7270F5) thick smooth wave with rounded 5-finger open hand reaching cleanly forward
 */
export function BlueBottomLeftHand({ className = '' }) {
  const wrapRef = useRef(null);

  return (
    <div
      className={`hero-hand-bl-wrap pointer-events-auto cursor-pointer select-none ${className}`}
      onPointerEnter={() => runSlowHoverWave(wrapRef.current, 5.5)}
      onClick={() => runSlowHoverWave(wrapRef.current, 5.5)}
      role="button"
      tabIndex={0}
      aria-label="Interactive violet waving hand"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          runSlowHoverWave(wrapRef.current, 5.5);
        }
      }}
    >
      <div ref={wrapRef} className="hero-hand-bl-swing origin-bottom-left will-change-transform">
        <svg
          viewBox="0 0 380 215"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {/* Smooth sweeping violet wave reaching gently up-right */}
          <path
            d="M -32 162 C 42 182, 98 92, 174 114 C 232 132, 254 98, 286 78"
            stroke="#7270F5"
            strokeWidth="56"
            strokeLinecap="round"
            fill="none"
          />
          <g transform="translate(292, 74) rotate(-22) scale(1.12)">
            <OpenCartoonHandSvg color="#7270F5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * 4. BOTTOM-RIGHT: Coral-Red (#F76E45) thick undulating wave with upright rounded Peace Sign ("V")
 */
export function RedBottomRightHand({ className = '' }) {
  const wrapRef = useRef(null);

  return (
    <div
      className={`hero-hand-br-wrap pointer-events-auto cursor-pointer select-none ${className}`}
      onPointerEnter={() => runSlowHoverWave(wrapRef.current, -5.5)}
      onClick={() => runSlowHoverWave(wrapRef.current, -5.5)}
      role="button"
      tabIndex={0}
      aria-label="Interactive red peace sign hand"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          runSlowHoverWave(wrapRef.current, -5.5);
        }
      }}
    >
      <div ref={wrapRef} className="hero-hand-br-swing origin-bottom-right will-change-transform">
        <svg
          viewBox="0 0 380 215"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {/* Thick coral-red undulating thread coming from right */}
          <path
            d="M 412 138 C 350 116, 326 184, 266 178 C 206 172, 198 106, 144 134 C 98 158, 76 138, 68 96"
            stroke="#F76E45"
            strokeWidth="56"
            strokeLinecap="round"
            fill="none"
          />
          {/* Smooth rounded Peace Sign hand leaning subtly inward */}
          <g transform="translate(18, 2) rotate(-18) scale(1.2)">
            <ellipse cx="42" cy="70" rx="22" ry="21" fill="#F76E45" />
            {/* Index & middle V fingers */}
            <line x1="30" y1="62" x2="18" y2="18" stroke="#F76E45" strokeWidth="13" strokeLinecap="round" />
            <line x1="44" y1="60" x2="48" y2="14" stroke="#F76E45" strokeWidth="13" strokeLinecap="round" />
            {/* Crisp white thumb fold + curled knuckles */}
            <path
              d="M 27 66 C 35 60, 46 62, 51 70 C 46 77, 35 77, 28 73"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 52 59 C 57 57, 62 61, 60 67 M 54 69 C 60 69, 64 75, 60 80"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
