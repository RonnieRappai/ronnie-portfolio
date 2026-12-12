import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, ArrowRight } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/portfolioData';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      className="w-full border-y-2 border-[var(--line-strong)] bg-[var(--surface)] py-20 md:py-28 px-4 md:px-10 lg:px-20"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
            Frequently{' '}
            <span className="inline-block rounded-lg border-2 border-[var(--line-strong)] bg-[#ff4400] px-2.5 py-0.5 text-white">
              asked
            </span>
            .
          </h2>
          <p className="max-w-[380px] text-[16px] leading-relaxed text-[var(--text-muted)]">
            Straight answers on how I audit products, design accessible flows, and collaborate with engineering teams.
          </p>
          <Link
            to="/contact"
            className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--text)] underline underline-offset-4 hover:text-[#ff4400] w-fit"
          >
            <span>Still curious? Go to Contact</span>
            <ArrowRight size={15} weight="bold" />
          </Link>
        </div>

        <div className="lg:col-span-7 flex flex-col border-t-2 border-[var(--line-strong)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="border-b border-[var(--line)] py-6"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-[18px] sm:text-[20px] font-bold text-[var(--text)]">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[var(--line-strong)] transition-colors ${
                      isOpen
                        ? 'bg-[#ff4400] text-white'
                        : 'bg-[var(--bg)] text-[var(--text)]'
                    }`}
                  >
                    {isOpen ? <X size={16} weight="bold" /> : <Plus size={16} weight="bold" />}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[15px] sm:text-[16px] leading-relaxed text-[var(--text-muted)]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
