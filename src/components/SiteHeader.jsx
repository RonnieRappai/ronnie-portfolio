import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  House,
  Asterisk,
  Notebook,
  ChatCircleText,
  CalendarCheck,
  List,
  X,
} from '@phosphor-icons/react';
import { RRLogo } from './RRLogo';
import { PixelRuler } from './NudgePrimitives';
import { useTheme } from './ThemeContext';

const NAV_ITEMS = [
  { to: '/', label: 'HOME', Icon: House, exact: true },
  { to: '/about', label: 'ABOUT', Icon: Asterisk },
  { to: '/work', label: 'CASE STUDY', Icon: Notebook },
  { to: '/contact', label: 'CONTACT', Icon: ChatCircleText },
];

export default function SiteHeader() {
  const location = useLocation();
  const { skipIntro, openSessionModal } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleHomeNavClick = () => {
    skipIntro();
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between border-b border-[#E5E7EB] px-4 md:px-6">
        {/* Left Logo + Primary Nav */}
        <div className="flex items-center h-full">
          <Link
            to="/"
            onClick={handleHomeNavClick}
            className="flex items-center pr-5 border-r border-[#E5E7EB] h-8"
            aria-label="Ronnie Rappai Home"
          >
            <RRLogo className="h-[22px] w-auto" ink="#111212" dotColor="#ff4400" />
          </Link>

          <nav className="hidden lg:flex items-center h-full ml-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const Icon = item.Icon;
              const isCaseActive =
                item.to === '/work' && location.pathname.startsWith('/work');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.exact}
                  onClick={item.to === '/' ? handleHomeNavClick : undefined}
                  className={({ isActive }) => {
                    const active = isActive || isCaseActive;
                    return `flex h-full items-center gap-2 px-4 md:px-5 font-mono text-[13px] font-medium uppercase tracking-[-0.02em] transition-colors ${
                      active
                        ? 'bg-[#36C5F0] text-[#111212]'
                        : 'text-[#111212] hover:bg-[#F1F2F3]'
                    }`;
                  }}
                >
                  <Icon size={15} weight="fill" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Right Book 1:1 Session CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 md:gap-3">
          <button
            type="button"
            onClick={openSessionModal}
            data-cursor-invert="true"
            className="inline-flex h-9 items-center gap-1.5 border border-[#111212] bg-white px-3.5 sm:px-4 font-mono text-[11.5px] sm:text-[12px] font-medium uppercase tracking-[-0.02em] text-[#111212] whitespace-nowrap transition-colors hover:bg-[#111212] hover:text-white active:scale-95 cursor-pointer"
          >
            <CalendarCheck size={15} weight="bold" />
            <span>BOOK 1:1 SESSION</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center border border-[#111212] bg-white text-[#111212] active:scale-95"
          >
            {mobileOpen ? <X size={17} weight="bold" /> : <List size={17} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Horizontal Figma Pixel Ruler */}
      <PixelRuler position="top" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#E5E7EB] bg-white px-4 py-4">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.Icon;
              const isCaseActive =
                item.to === '/work' && location.pathname.startsWith('/work');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.exact}
                  onClick={item.to === '/' ? handleHomeNavClick : undefined}
                  className={({ isActive }) => {
                    const active = isActive || isCaseActive;
                    return `flex items-center gap-2 border border-[#E5E7EB] px-3 py-2.5 font-mono text-[12px] font-medium uppercase ${
                      active ? 'bg-[#36C5F0] text-[#111212] border-[#111212]' : 'text-[#111212]'
                    }`;
                  }}
                >
                  <Icon size={14} weight="fill" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
