import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Navbar({ dark = false }) {
  const [compact, setCompact] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.nav-item-anim',
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
          }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.nav-item-anim', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: navRef }
  );

  const bgClass = dark
    ? 'bg-[#121111]/95 text-white border-b border-white/5'
    : 'bg-white/95 text-[#1a1a1a] border-b border-transparent';

  const linkHover =
    'transition-colors duration-200 hover:text-[#ff4400] tracking-[-0.04em] font-medium text-[15px] md:text-[16px] leading-6 uppercase';

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-colors duration-300 ${bgClass}`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[84px] md:h-[104px] w-full max-w-[1200px] items-center justify-between px-6 md:px-16"
      >
        <Link
          to="/"
          className={`nav-item-anim ${linkHover} ${
            pathname === '/' ? 'text-[#ff4400]' : ''
          }`}
        >
          HOME
        </Link>

        {!compact && (
          <button
            type="button"
            onClick={() => setCompact(true)}
            className={`nav-item-anim hidden md:inline-block cursor-pointer ${linkHover}`}
          >
            RONNIE RAPPAI
          </button>
        )}

        <button
          type="button"
          onClick={() => setCompact((prev) => !prev)}
          aria-label="Toggle compact navigation"
          className="nav-item-anim cursor-pointer text-[20px] md:text-[22px] font-bold tracking-[-0.06em] transition-transform duration-300 hover:scale-105"
        >
          RR<span className="text-[#ff4400]">.</span>
        </button>

        {!compact && (
          <button
            type="button"
            onClick={() => setCompact(true)}
            className={`nav-item-anim hidden md:inline-block cursor-pointer ${linkHover}`}
          >
            UI/UX DESIGNER
          </button>
        )}

        <Link
          to="/contact"
          className={`nav-item-anim ${linkHover} ${
            pathname === '/contact' ? 'text-[#ff4400]' : ''
          }`}
        >
          CONTACT
        </Link>
      </nav>
    </header>
  );
}
