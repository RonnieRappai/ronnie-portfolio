import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileImage } from '@phosphor-icons/react';
import { GRAPHIC_DESIGNS_GALLERY } from '../data/portfolioData';
import { HandUnderline } from './NudgePrimitives';
import { SkeletonImg } from './SkeletonUI';

gsap.registerPlugin(ScrollTrigger);

const CARD_COLORS = ['#E01E5A', '#36C5F0', '#ECB22E', '#2FBC81'];
const STACK_ANGLES = [0, 3.2, -3.6, 2.4, -2.2, 4.0, -1.8, 2.8];

export default function GraphicScrollStackSection() {
  const sectionRef = useRef(null);
  const cards = GRAPHIC_DESIGNS_GALLERY;
  const total = cards.length;

  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [swipingOut, setSwipingOut] = useState(null); // { cardIdx, dir }
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    dx: 0,
    dy: 0,
  });
  const timerRef = useRef(null);

  // Featured-Works matching GSAP heading + sticky note reveal
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const headingTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.gd-heading-reveal',
          start: 'top 95%',
          once: true,
        },
      });

      headingTl
        .fromTo(
          '.gd-explore',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
        )
        .fromTo(
          '.gd-underline',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.55, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '.gd-title-line',
          { y: 38, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.gd-sticky-note',
          { scale: 0.85, opacity: 0, rotation: 2 },
          { scale: 1, opacity: 1, rotation: -2, duration: 0.6, ease: 'back.out(1.6)' },
          '-=0.3'
        );

      gsap.to('.gd-sticky-note', {
        rotation: 0.5,
        y: -3,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      return () => {
        headingTl.scrollTrigger?.kill();
        headingTl.kill();
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.gd-explore, .gd-underline, .gd-title-line, .gd-sticky-note', {
        y: 0,
        scale: 1,
        scaleX: 1,
        opacity: 1,
      });
    });

    return () => {
      mm.revert();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const cycleTopToBack = (direction = 1) => {
    if (swipingOut || total <= 1) return;
    const topCardIdx = order[0];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDragOffset({ x: 0, y: 0 });
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      return;
    }

    // Phase 1: swing top card smoothly outward from the front of the deck
    setDragOffset({ x: 0, y: 0 });
    setSwipingOut({ cardIdx: topCardIdx, dir: direction });

    // Phase 2: reorder to back stack slot cleanly on the exact same DOM node so it glides behind smoothly
    timerRef.current = setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setSwipingOut(null);
    }, 220);
  };

  const handlePointerDown = (e) => {
    if (swipingOut) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
      dy: 0,
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current.dx = dx;
    dragRef.current.dy = dy;
    setDragOffset({ x: dx, y: dy * 0.3 });
  };

  const finishDrag = () => {
    if (!dragRef.current.active) return;
    const { dx, dy } = dragRef.current;
    dragRef.current.active = false;
    setIsDragging(false);

    const moved = Math.hypot(dx, dy);
    if (moved < 10) {
      cycleTopToBack(1);
    } else if (Math.abs(dx) > 48 || Math.abs(dy) > 70) {
      cycleTopToBack(dx >= 0 ? 1 : -1);
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full pt-14 pb-20 md:pt-20 md:pb-24">
      {/* Supporting Text + Featured Works-style Reveal Heading */}
      <div className="gd-heading-reveal mx-auto max-w-[1260px] px-4 md:px-8 mb-12 md:mb-16 flex flex-col items-center text-center">
        <span className="gd-explore font-hand text-[32px] md:text-[38px] leading-none text-[#111212]">
          visual experiments!
        </span>
        <HandUnderline className="gd-underline mt-1 mb-5 w-32 h-3 text-[#111212]" />

        <h2 className="font-display whitespace-nowrap text-[clamp(2.1rem,7.6vw,6.8rem)] font-normal uppercase leading-[0.88] tracking-[0.03em] text-[#111212]">
          <span className="gd-title-line inline-block whitespace-nowrap">GRAPHIC DESIGN</span>
        </h2>

        <div className="gd-sticky-note mt-6 max-w-[310px] -rotate-2 bg-[#A1DFC5] px-5 py-3 text-left font-editorial text-[14px] leading-[1.35] text-[#111212] sticky-note-shadow transition-transform duration-300 hover:rotate-0 hover:scale-105">
          Click or drag the top poster card to flip through event campaigns, branding &amp; print studies.
        </div>
      </div>

      {/* Pure Centered Card Deck (Fixed DOM Order -> Zero Flicker When Moving Front to Back, Side Lines Removed) */}
      <div className="relative mx-auto flex h-[450px] sm:h-[540px] md:h-[600px] w-full max-w-[1260px] items-center justify-center overflow-visible px-4">
        <div className="relative flex h-full w-full items-center justify-center touch-pan-y select-none">
          {cards.map((poster, cardIdx) => {
            const stackPos = order.indexOf(cardIdx);
            const accent = CARD_COLORS[cardIdx % CARD_COLORS.length];
            const isTop = stackPos === 0;
            const isExiting = swipingOut?.cardIdx === cardIdx;

            const visibleDepth = Math.min(stackPos, 4);
            const baseScale = 1 - visibleDepth * 0.045;
            const baseTranslateY = visibleDepth * 12;
            const baseTranslateX = (stackPos % 2 === 0 ? 1 : -1) * visibleDepth * 9;
            const restingRot = STACK_ANGLES[stackPos % STACK_ANGLES.length];

            let transform;
            let zIndex = total - stackPos;
            let opacity = stackPos > 4 ? 0 : 1 - visibleDepth * 0.08;
            let transition =
              'transform 0.46s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease';

            if (isExiting) {
              const dir = swipingOut.dir;
              transform = `translate3d(${dir * 230}px, -16px, 0px) rotate(${dir * 13}deg) scale(0.9)`;
              zIndex = total + 5;
              opacity = 0.85;
              transition = 'transform 0.22s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.22s ease';
            } else if (isTop) {
              transform = `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0px) rotate(${dragOffset.x * 0.045}deg) scale(1)`;
              if (isDragging) {
                transition = 'none';
              }
            } else {
              transform = `translate3d(${baseTranslateX}px, ${baseTranslateY}px, 0px) rotate(${restingRot}deg) scale(${baseScale})`;
            }

            return (
              <div
                key={poster.title}
                role={isTop ? 'button' : undefined}
                tabIndex={isTop ? 0 : -1}
                aria-label={isTop ? `${poster.title} — click or drag to move backward` : undefined}
                onPointerDown={isTop ? handlePointerDown : undefined}
                onPointerMove={isTop ? handlePointerMove : undefined}
                onPointerUp={isTop ? finishDrag : undefined}
                onPointerCancel={isTop ? finishDrag : undefined}
                onKeyDown={
                  isTop
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          cycleTopToBack(1);
                        }
                      }
                    : undefined
                }
                style={{
                  zIndex,
                  transform,
                  border: `2px solid ${accent}`,
                  opacity,
                  transition,
                  willChange: 'transform, opacity',
                }}
                className={`group absolute left-1/2 top-1/2 -ml-[132px] -mt-[170px] h-[340px] w-[264px] sm:-ml-[165px] sm:-mt-[210px] sm:h-[420px] sm:w-[330px] md:-ml-[185px] md:-mt-[235px] md:h-[470px] md:w-[370px] bg-white p-2 shadow-[0_18px_40px_-14px_rgba(17,18,18,0.26)] ${
                  isTop
                    ? 'cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#36C5F0]'
                    : 'pointer-events-none'
                }`}
              >
                {/* Per-Card Colored Figma Corner Handles */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
                  className="absolute -left-2 -top-2 z-20 h-4 w-4 pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
                  className="absolute -right-2 -top-2 z-20 h-4 w-4 pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
                  className="absolute -left-2 -bottom-2 z-20 h-4 w-4 pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: accent, border: '1.5px solid #111212' }}
                  className="absolute -right-2 -bottom-2 z-20 h-4 w-4 pointer-events-none"
                />

                <div className="relative h-full w-full overflow-hidden bg-[#F1F2F3] pointer-events-none">
                  <span
                    className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] uppercase font-medium"
                    style={{
                      backgroundColor: accent,
                      color: accent === '#E01E5A' ? '#FFFFFF' : '#111212',
                    }}
                  >
                    <FileImage size={11} weight="fill" />
                    <span>{String(cardIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
                  </span>
                  <SkeletonImg
                    src={poster.src}
                    alt={poster.title}
                    draggable={false}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
