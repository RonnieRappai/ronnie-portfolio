import { useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';

export default function HorizontalAccordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col md:flex-row w-full gap-3 md:h-[420px]">
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.title}
            type="button"
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            aria-expanded={isActive}
            className={`group relative overflow-hidden rounded-[18px] border border-[#121111]/15 bg-[#121111] text-left transition-all duration-700 ease-out ${
              isActive
                ? 'h-[300px] md:h-full md:flex-[3.2]'
                : 'h-[96px] md:h-full md:flex-1'
            }`}
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121111]/90 via-[#121111]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
              <div className="min-w-0">
                <p className="text-[12px] uppercase tracking-[0.06em] text-white/70">
                  {item.category}
                </p>
                <h3
                  className={`mt-1 font-semibold uppercase tracking-[-0.02em] transition-opacity duration-300 ${
                    isActive
                      ? 'text-[18px] md:text-[22px] opacity-100'
                      : 'text-[14px] md:opacity-0 md:group-hover:opacity-100'
                  }`}
                >
                  {item.title}
                </h3>
              </div>
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white/40 transition-all duration-300 ${
                  isActive ? 'bg-[#ff4400] border-[#ff4400] text-white' : 'bg-white/10 text-white'
                }`}
              >
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
