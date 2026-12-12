import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { FileImage, X } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { SelectionBox } from '../components/NudgePrimitives';
import { GRAPHIC_DESIGNS_GALLERY, DAILY_UI_WORKS } from '../data/portfolioData';

export default function GraphicDesignPage() {
  const pageRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const items = [
    ...GRAPHIC_DESIGNS_GALLERY.map((g) => ({ ...g, kind: 'posters' })),
    ...DAILY_UI_WORKS.map((d) => ({
      ...d,
      category: 'Daily UI Study',
      kind: 'ui',
    })),
  ].filter((item) => (filter === 'all' ? true : item.kind === filter));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.pg-card',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.pg-card', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [filter] }
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas pt-12 pb-20">
        <div className="mx-auto max-w-[1260px] px-4 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-hand text-[32px] text-[#111212]">
                posters, UI studies &amp; experiments
              </span>
              <h1 className="font-display text-[clamp(3rem,8vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
                PLAYGROUND
              </h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'ALL WORK', bg: '#36C5F0', text: '#111212' },
                { key: 'posters', label: 'POSTERS', bg: '#ECB22E', text: '#111212' },
                { key: 'ui', label: 'DAILY UI', bg: '#E01E5A', text: '#FFFFFF' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  style={{
                    backgroundColor: filter === tab.key ? tab.bg : '#FFFFFF',
                    color: filter === tab.key ? tab.text : '#111212',
                  }}
                  className="border border-[#111212] px-4 py-2 font-mono text-[12px] font-medium uppercase transition-colors"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gapless Figma Selection Box Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-flow-dense gap-7">
            {items.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightbox(item)}
                className="pg-card group text-left block"
              >
                <SelectionBox
                  color="#111212"
                  strokeWidth={1.5}
                  handleFill="#FFFFFF"
                  handleBorder="#111212"
                  handleSize={8}
                  className="bg-white p-3"
                >
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#F1F2F3]">
                    <span className="absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1 bg-[#111212] px-2 py-0.5 font-mono text-[10px] uppercase text-white">
                      <FileImage size={12} weight="fill" />
                      <span>IMAGE.JPG</span>
                    </span>
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-2">
                    <h2 className="font-editorial text-[17px] font-medium text-[#111212]">
                      {item.title}
                    </h2>
                    <span className="font-mono text-[11px] uppercase text-[#767777] shrink-0">
                      {item.category}
                    </span>
                  </div>
                </SelectionBox>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white p-4 md:p-6 border-2 border-[#36C5F0]"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center bg-[#111212] text-white"
            >
              <X size={16} weight="bold" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[75vh] w-full object-contain bg-[#F1F2F3]"
            />
            <div className="mt-4 flex items-center justify-between">
              <p className="font-editorial text-[20px] font-semibold text-[#111212]">
                {lightbox.title}
              </p>
              <span className="bg-[#A4E5F8] px-3 py-1 font-mono text-[11px] uppercase">
                {lightbox.category}
              </span>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
