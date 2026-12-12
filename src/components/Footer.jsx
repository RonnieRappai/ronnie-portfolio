import { LINKS } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="w-full bg-[#121111] border-t border-white/15 text-white">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 md:px-16">
        <p className="text-[15px] md:text-[16px] font-medium tracking-[-0.04em] text-[#e3e3e1]">
          Developed by{' '}
          <a
            href={LINKS.framerCredit}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-colors duration-200 hover:text-[#ff4400]"
          >
            Ronnie Rappai
          </a>
        </p>

        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ronnie Rappai on LinkedIn"
          className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-white text-[#121111] transition-colors duration-200 hover:bg-[#ff4400] hover:text-white"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
