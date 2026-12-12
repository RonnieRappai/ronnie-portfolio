import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function FourPointStar() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-6 md:mx-12 h-10 w-10 md:h-16 md:w-16 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M32 4C34.5 21 43 29.5 60 32C43 34.5 34.5 43 32 60C29.5 43 21 34.5 4 32C21 29.5 29.5 21 32 4Z"
        stroke="#e3e3e1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function NameMarquee() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        if (!track) return;
        gsap.to(track, {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (trackRef.current) {
          gsap.set(trackRef.current, { xPercent: 0 });
        }
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const items = Array.from({ length: 6 }, (_, idx) => (
    <div key={idx} className="flex items-center shrink-0">
      <span className="font-grotesk text-[64px] sm:text-[96px] md:text-[132px] font-semibold tracking-[-0.04em] leading-none text-[#e3e3e1] whitespace-nowrap">
        Ronnie Rappai
      </span>
      <FourPointStar />
    </div>
  ));

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden py-8 md:py-12 select-none"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        <div className="flex items-center">{items}</div>
        <div className="flex items-center" aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  );
}
