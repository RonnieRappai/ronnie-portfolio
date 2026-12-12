import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileImage, ArrowUpRight, Pause, Play } from '@phosphor-icons/react';
import { SelectionBox, HandUnderline } from './NudgePrimitives';
import { GRAPHIC_DESIGNS_GALLERY } from '../data/portfolioData';

const CARD_TILTS = [3.18, -4.3, 5.4, -3.52, 5.15, -4.16, 3.8, -3.2];

export default function GraphicFlipCarousel({ onOpenLightbox }) {
  const cards = GRAPHIC_DESIGNS_GALLERY;
  const total = cards.length;
  const [stepCount, setStepCount] = useState(0); // monotonically increases for smooth +180deg flip without snap-back
  const [paused, setPaused] = useState(false);

  const activeIdx = ((stepCount % total) + total) % total;
  const activeCard = cards[activeIdx];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      setStepCount((c) => c + 1);
    }, 2600);
    return () => clearInterval(timer);
  }, [paused]);

  const jumpToCard = (targetIdx) => {
    const diff = (targetIdx - activeIdx + total) % total;
    if (diff === 0) {
      onOpenLightbox?.(activeCard);
      return;
    }
    const shortestDiff = diff > total / 2 ? diff - total : diff;
    setStepCount((c) => c + shortestDiff);
  };

  return (
    <section className="relative mx-auto max-w-[1260px] px-4 py-20 md:px-8 md:py-28">
      {/* Section Header */}
      <div className="section-fade-up flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
        <div>
          <span className="font-hand text-[32px] md:text-[36px] leading-none text-[#111212]">
            visual posters &amp; event craft!
          </span>
          <HandUnderline className="mt-1 mb-3 w-32 h-3 text-[#111212]" />
          <h2 className="font-display whitespace-nowrap text-[clamp(1.3rem,5.6vw,5.0rem)] font-normal uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
            GRAPHIC DESIGN
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume auto-flip carousel' : 'Pause auto-flip carousel'}
            className="inline-flex items-center gap-1.5 border border-[#111212] bg-[#F1F2F3] px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase text-[#111212] transition-colors hover:bg-[#ECB22E]"
          >
            {paused ? <Play size={13} weight="fill" /> : <Pause size={13} weight="fill" />}
            <span>{paused ? 'RESUME' : 'AUTO · ON'}</span>
          </button>

          <Link
            to="/graphicdesign"
            className="group inline-flex items-center gap-2 border border-[#111212] bg-white px-4 py-2.5 font-mono text-[12px] font-medium uppercase tracking-tight text-[#111212] transition-colors hover:bg-[#36C5F0]"
          >
            <span>FULL PLAYGROUND</span>
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>

      {/* Boxy Nudge Selection Stage framing the Automatic Homely-Style 3D Flip Carousel */}
      <SelectionBox
        color="#111212"
        strokeWidth={2}
        handleFill="#ECB22E"
        handleBorder="#111212"
        handleSize={12}
        tag="AUTO CARD FLIP · POSTERS"
        tagBg="#ECB22E"
        tagText="#111212"
        className="bg-white/90"
      >
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative w-full h-[380px] sm:h-[480px] md:h-[580px] overflow-hidden select-none nudge-grid-canvas"
        >
          {cards.map((card, i) => {
            // Circular shortest delta in range [-total/2, total/2]
            let delta = (i - activeIdx) % total;
            if (delta > total / 2) delta -= total;
            if (delta < -total / 2) delta += total;

            const isActive = delta === 0;
            const zIndex = 100 - Math.abs(delta);
            const tilt = CARD_TILTS[i % CARD_TILTS.length];
            const rotateY = delta * 180;
            const visibleInStage = Math.abs(delta) <= 2;

            return (
              <div
                key={card.title}
                onClick={() => jumpToCard(i)}
                style={{
                  '--step-x': `${delta}`,
                  zIndex,
                  transform: `translate3d(calc(var(--step-x) * var(--card-gap, 225px)), 0px, 0px) rotate(${tilt}deg)`,
                  transition: 'transform 0.8s cubic-bezier(0.86, 0, 0.07, 1), opacity 0.35s ease',
                  perspective: '1000px',
                  opacity: visibleInStage ? 1 : 0,
                  pointerEvents: visibleInStage ? 'auto' : 'none',
                }}
                className="homely-card-slot absolute left-1/2 top-1/2 -ml-[102px] -mt-[138px] h-[276px] w-[204px] sm:-ml-[135px] sm:-mt-[180px] sm:h-[360px] sm:w-[270px] md:-ml-[165px] md:-mt-[222px] md:h-[444px] md:w-[330px] cursor-pointer [--card-gap:220px] sm:[--card-gap:305px] md:[--card-gap:390px]"
              >
                {/* 3D Flipper Inner */}
                <div
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${rotateY}deg)`,
                    transition: 'transform 0.8s cubic-bezier(0.86, 0, 0.07, 1)',
                  }}
                  className="relative h-full w-full motion-reduce:transition-none"
                >
                  {/* Front Face (Poster Boxy Frame) */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className={`absolute inset-0 border-2 border-[#111212] bg-white p-2 sm:p-2.5 shadow-[0_18px_36px_-14px_rgba(17,18,18,0.22)] ${
                      isActive ? 'ring-2 ring-[#36C5F0] ring-offset-2' : ''
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden bg-[#111212]">
                      <span className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 bg-[#111212] px-2 py-0.5 font-mono text-[9px] sm:text-[10px] uppercase text-white">
                        <FileImage size={11} weight="fill" />
                        <span>IMAGE.JPG</span>
                      </span>
                      <img
                        src={card.src}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Back Face (Boxy Nudge Gradient Back styled like Homely flip backs) */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      backgroundImage: 'linear-gradient(180deg, #F1F2F3 0%, #D3D5D9 100%)',
                    }}
                    className="absolute inset-0 flex flex-col justify-between border-2 border-[#111212] p-4 sm:p-5 shadow-[0_18px_36px_-14px_rgba(17,18,18,0.16)]"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#454747]">
                      <span>POSTER 0{i + 1}</span>
                      <span className="h-2.5 w-2.5 bg-[#111212]" />
                    </div>
                    <div className="border-y border-[#111212]/15 py-3 text-center">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#454747]">
                        {card.category}
                      </p>
                      <p className="mt-1 font-editorial text-[14px] sm:text-[16px] font-semibold text-[#111212]">
                        {card.title}
                      </p>
                    </div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#454747]">
                      <span>RONNIE RAPPAI</span>
                      <span>CLICK TO VIEW</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Boxy Caption Footer Below Flip Stage */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-[#111212] bg-white px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="border border-[#111212] bg-[#36C5F0] px-2.5 py-1 font-mono text-[11px] font-medium uppercase text-[#111212]">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-editorial text-[18px] sm:text-[20px] font-semibold uppercase tracking-tight text-[#111212]">
                {activeCard.title}
              </h3>
              <p className="font-mono text-[11px] uppercase text-[#767777]">
                {activeCard.category} · Click center poster to zoom
              </p>
            </div>
          </div>

          {/* Boxy Progress Dots */}
          <div className="flex items-center gap-1.5">
            {cards.map((c, idx) => (
              <button
                key={c.title}
                type="button"
                aria-label={`Show poster ${idx + 1}: ${c.title}`}
                onClick={() => jumpToCard(idx)}
                className={`h-2.5 transition-all duration-300 border border-[#111212] ${
                  idx === activeIdx ? 'w-7 bg-[#36C5F0]' : 'w-2.5 bg-[#F1F2F3] hover:bg-[#ECB22E]'
                }`}
              />
            ))}
          </div>
        </div>
      </SelectionBox>
    </section>
  );
}
