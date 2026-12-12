import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ScrubParagraph({ text, className = '' }) {
  const containerRef = useRef(null);
  const words = text.split(' ');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const wordEls = containerRef.current?.querySelectorAll('.scrub-word');
        if (!wordEls?.length) return;
        gsap.fromTo(
          wordEls,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 88%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        const wordEls = containerRef.current?.querySelectorAll('.scrub-word');
        if (wordEls?.length) {
          gsap.set(wordEls, { opacity: 1 });
        }
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span key={idx} className="scrub-word inline-block mr-[0.28em]">
          {word}
        </span>
      ))}
    </p>
  );
}
