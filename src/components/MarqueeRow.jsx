import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function MarqueeRow({
  items,
  direction = 'left',
  duration = 32,
  cardClassName = 'w-[300px] h-[387px] md:w-[400px] md:h-[516px]',
}) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        if (!track) return;
        if (direction === 'right') {
          gsap.set(track, { xPercent: -50 });
          tweenRef.current = gsap.to(track, {
            xPercent: 0,
            duration,
            ease: 'none',
            repeat: -1,
          });
        } else {
          gsap.set(track, { xPercent: 0 });
          tweenRef.current = gsap.to(track, {
            xPercent: -50,
            duration,
            ease: 'none',
            repeat: -1,
          });
        }
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (trackRef.current) {
          gsap.set(trackRef.current, { xPercent: 0 });
        }
      });
      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  const handleMouseEnter = () => {
    tweenRef.current?.timeScale(0.25);
  };

  const handleMouseLeave = () => {
    tweenRef.current?.timeScale(1);
  };

  const renderSet = (suffix) =>
    items.map((item, idx) => (
      <div
        key={`${suffix}-${idx}`}
        className={`group relative shrink-0 overflow-hidden rounded-[20px] border border-[#121111]/15 bg-[#121111] ${cardClassName}`}
      >
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    ));

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-full overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex w-max gap-5 md:gap-6 will-change-transform motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center"
      >
        <div className="flex shrink-0 gap-5 md:gap-6">{renderSet('a')}</div>
        <div
          className="flex shrink-0 gap-5 md:gap-6 motion-reduce:hidden"
          aria-hidden="true"
        >
          {renderSet('b')}
        </div>
      </div>
    </div>
  );
}
