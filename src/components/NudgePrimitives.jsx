import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import { SkeletonImg } from './SkeletonUI';

/**
 * Horizontal Figma-style pixel tick ruler (0, 100, 200 ... 2800)
 */
export function PixelRuler({ position = 'top' }) {
  const ticks = Array.from({ length: 29 }, (_, i) => i * 100);
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden border-[#E5E7EB] bg-white/90 select-none ${
        position === 'top' ? 'border-b h-[26px]' : 'border-t h-[28px]'
      }`}
    >
      <div className="flex items-start h-full font-mono text-[10px] leading-none text-[#9A9DA6]">
        {ticks.map((val) => (
          <div
            key={val}
            className="relative shrink-0 w-[100px] h-full border-l border-[#D3D5D9]"
          >
            {/* Half-step 50px minor tick */}
            <span className="absolute left-[50px] top-0 h-[5px] w-px bg-[#E1E3E6]" />
            {/* Quarter-step ticks */}
            <span className="absolute left-[25px] top-0 h-[3px] w-px bg-[#ECEEEF]" />
            <span className="absolute left-[75px] top-0 h-[3px] w-px bg-[#ECEEEF]" />
            <span className="block pl-1.5 pt-1 tracking-tight">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Figma Selection Bounding Box with 4 square corner handles
 */
export function SelectionBox({
  children,
  color = '#36C5F0',
  strokeWidth = 2,
  handleFill = '#36C5F0',
  handleBorder = '#111212',
  handleSize = 9,
  tag,
  tagBg = '#ECB22E',
  tagText = '#111212',
  className = '',
}) {
  const offset = -(handleSize / 2 + 1);
  const cornerStyle = {
    width: `${handleSize}px`,
    height: `${handleSize}px`,
    backgroundColor: handleFill,
    border: `1.5px solid ${handleBorder}`,
  };

  return (
    <div
      className={`relative ${className}`}
      style={{ border: `${strokeWidth}px solid ${color}` }}
    >
      {tag && (
        <span
          className="absolute -top-7 left-0 inline-flex items-center justify-center px-2.5 py-1 text-center font-mono text-[11px] font-medium uppercase leading-none tracking-tight"
          style={{ backgroundColor: tagBg, color: tagText }}
        >
          {tag}
        </span>
      )}
      <span style={{ ...cornerStyle, top: offset, left: offset }} className="absolute z-10 pointer-events-none" />
      <span style={{ ...cornerStyle, top: offset, right: offset }} className="absolute z-10 pointer-events-none" />
      <span style={{ ...cornerStyle, bottom: offset, left: offset }} className="absolute z-10 pointer-events-none" />
      <span style={{ ...cornerStyle, bottom: offset, right: offset }} className="absolute z-10 pointer-events-none" />
      {children}
    </div>
  );
}

/**
 * Folder-tab shaped card header matching Nudge Folio's slanted tab geometry
 */
export function FolderCard({
  tabLabel = 'PROJECT 01',
  tabOffsetIndex = 0,
  bgColor = '#36C5F0',
  textColor = '#111212',
  borderColor = '#111212',
  dark = false,
  className = '',
  children,
}) {
  // Stagger tabs left to right across 4 stacked folder cards on md+ screens
  const leftOffsetPct = [0, 19, 38, 57][tabOffsetIndex % 4];

  return (
    <div className={`relative w-full ${className}`} style={{ color: textColor }}>
      {/* Staggered Folder Tab Row */}
      <div className="relative h-[54px] md:h-[68px] w-full flex items-end pointer-events-none">
        <div
          className="relative h-full flex items-center pointer-events-auto"
          style={{
            marginLeft: `calc(${leftOffsetPct}% )`,
          }}
        >
          {/* Main Tab Block with Slanted Right Shoulder */}
          <div
            className="relative h-full flex items-center gap-2.5 pl-6 pr-10 md:pl-8 md:pr-12"
            style={{
              backgroundColor: bgColor,
              clipPath: 'polygon(0 0, calc(100% - 34px) 0, 100% 100%, 0 100%)',
            }}
          >
            <FolderTabStairIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="font-mono text-[12px] md:text-[14px] font-medium uppercase tracking-[-0.02em] whitespace-nowrap">
              {tabLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Main Card Body */}
      <div
        className="relative w-full overflow-visible"
        style={{ backgroundColor: bgColor }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Mini folder-tab category pill at bottom-left of project cards and case study hero
 */
export function FolderBadge({ label, bg = '#111212', text = '#FFFFFF' }) {
  return (
    <span
      className="relative inline-flex items-center px-3.5 pt-2 pb-1.5 font-mono text-[11px] font-medium uppercase tracking-[-0.02em]"
      style={{
        backgroundColor: bg,
        color: text,
        clipPath: 'polygon(0 0, 58% 0, 68% 18%, 100% 18%, 100% 100%, 0 100%)',
      }}
    >
      {label}
    </span>
  );
}

/**
 * Pixel-step / stair icon used inside PROJECT tabs and PLAYGROUND nav item
 */
export function FolderTabStairIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2 14V10H6V6H10V2H14V14H2Z" />
    </svg>
  );
}

/**
 * Playful chunky quotation mark illustration shared across Featured Works & Case Studies
 */
export function QuoteIllustration({ dark = false, closing = false, className = '' }) {
  const fill = dark ? '#ECB22E' : '#FFFFFF';
  const stroke = dark ? '#ECB22E' : '#111212';
  return (
    <svg
      viewBox="0 0 36 30"
      fill="none"
      aria-hidden="true"
      className={`${closing ? 'rotate-180' : ''} ${className}`}
    >
      <path
        d="M14 4 C7 6, 3 12, 3 20 C3 25, 6 28, 10 28 C13.5 28, 16 25.5, 16 22 C16 18.5, 13.5 16, 10.5 16 C9 16, 8 16.5, 7.5 17 C8 12.5, 10.5 9.5, 15 8 L14 4 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 4 C25 6, 21 12, 21 20 C21 25, 24 28, 28 28 C31.5 28, 34 25.5, 34 22 C34 18.5, 31.5 16, 28.5 16 C27 16, 26 16.5, 25.5 17 C26 12.5, 28.5 9.5, 33 8 L32 4 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const CASE_STUDY_BOX_HOVER =
  'transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111212]';
export const CASE_STUDY_BOX_HOVER_SOFT =
  'transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#111212]';

/**
 * Shared Case Study section heading (no blue underline)
 */
export function CaseStudyEditorialHeading({ num, eyebrow, title, subtitle }) {
  return (
    <div className="cs-reveal-heading mb-10 md:mb-12">
      <div className="inline-flex items-center gap-2 font-mono text-[12px] md:text-[13px] font-semibold uppercase tracking-wider text-[#111212]">
        <span className="inline-flex items-center justify-center border border-[#111212] bg-[#111212] px-2.5 py-1 leading-none text-[#36C5F0]">
          {num}
        </span>
        <span>{eyebrow}</span>
      </div>

      <h2 className="cs-heading-line mt-4 font-editorial text-[32px] sm:text-[42px] lg:text-[52px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111212]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-[780px] font-editorial text-[17px] md:text-[20px] leading-[1.55] text-[#454747]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * Shared Case Study framed visual / 1:1 image container with fixed-size 16px corner handles
 * (no corner-box scaling animation and no hover zoom on images) and black/white caption box
 */
export function CaseStudyShotFrame({
  src,
  alt,
  children,
  tag,
  tagBg = '#111212',
  tagText = '#FFFFFF',
  borderColor = '#111212',
  handleFill = '#FFFFFF',
  caption,
}) {
  return (
    <div className="min-w-0">
      <div className="p-[10px]">
        <SelectionBox
          color={borderColor}
          strokeWidth={2}
          handleFill={handleFill}
          handleBorder="#111212"
          handleSize={16}
          className="w-full aspect-square bg-white overflow-visible"
        >
          <div className="absolute inset-0 overflow-hidden bg-white">
            {tag && (
              <span
                className="absolute right-3 top-3 z-20 inline-flex items-center justify-center border border-[#111212] px-2.5 py-1.5 text-center font-mono text-[10.5px] lg:text-[11px] font-semibold uppercase leading-none tracking-tight"
                style={{ backgroundColor: tagBg, color: tagText }}
              >
                {tag}
              </span>
            )}
            <div className="cs-shot-media h-full w-full">
              {children || (
                <SkeletonImg
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="h-full w-full object-contain scale-[1.22]"
                />
              )}
            </div>
          </div>
        </SelectionBox>
      </div>
      {caption && (
        <div
          className={`mt-2 mx-[10px] border-2 border-[#111212] bg-[#111212] px-4 py-3 text-white shadow-[4px_4px_0_0_#36C5F0] ${CASE_STUDY_BOX_HOVER}`}
        >
          <p className="font-editorial text-[14.5px] md:text-[16px] leading-[1.45] text-white">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Hand-drawn curly underline for handwritten annotations ("my name is", "explore my work!")
 */
export function HandUnderline({ className = 'w-28 h-3 text-[#111212]' }) {
  return (
    <svg viewBox="0 0 140 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 7 C38 3, 98 3, 134 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 12 C50 8, 96 9, 126 11"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Inline Concentric Green Target Icon (Hero: "I design [icon] ...")
 */
export function ConcentricMintIcon({ className = 'inline-block h-8 w-8 align-middle mx-1.5' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="15" stroke="#2FBC81" strokeWidth="2.4" />
      <circle cx="18" cy="18" r="10" stroke="#2FBC81" strokeWidth="2.4" />
      <circle cx="18" cy="18" r="5" stroke="#2FBC81" strokeWidth="2.4" />
    </svg>
  );
}

/**
 * Inline Pink Asterisk Blossom Icon (Hero: "... digital products [icon].")
 */
export function PinkBlossomIcon({ className = 'inline-block h-8 w-8 align-middle mx-1.5' }) {
  return (
    <svg viewBox="0 0 36 36" fill="#E01E5A" className={className} aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="18"
          cy="7"
          rx="2.6"
          ry="5.2"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="3.4" />
    </svg>
  );
}

/**
 * Inline Amber 4-Leaf Clover Icon (About: "who gets excited [icon]")
 */
export function AmberCloverIcon({ className = 'inline-block h-8 w-8 align-middle mx-1.5' }) {
  return (
    <svg viewBox="0 0 36 36" fill="#ECB22E" className={className} aria-hidden="true">
      <path d="M5 6 C14 6, 18 11, 18 18 C11 18, 5 14, 5 6 Z" />
      <path d="M31 6 C22 6, 18 11, 18 18 C25 18, 31 14, 31 6 Z" />
      <path d="M5 30 C14 30, 18 25, 18 18 C11 18, 5 22, 5 30 Z" />
      <path d="M31 30 C22 30, 18 25, 18 18 C25 18, 31 22, 31 30 Z" />
    </svg>
  );
}

/**
 * Inline Magenta Hourglass Ribbon Icon (About: "complicated things simple [icon].")
 */
export function MagentaHourglassIcon({ className = 'inline-block h-8 w-8 align-middle mx-1.5' }) {
  return (
    <svg viewBox="0 0 36 36" fill="#E01E5A" className={className} aria-hidden="true">
      <rect x="6" y="4" width="24" height="5" rx="2.5" />
      <rect x="6" y="27" width="24" height="5" rx="2.5" />
      <path d="M9 9 H27 L21 18 L27 27 H9 L15 18 Z" />
    </svg>
  );
}

/**
 * Geometric Diamond Chevron Icon (Used in Hero CTA and Giant Footer CONTACT button)
 */
export function DiamondChevronBadge({ size = 'sm' }) {
  if (size === 'lg') {
    return (
      <span className="inline-flex items-center justify-center h-[88px] w-[88px] md:h-[96px] md:w-[96px] bg-[#E01E5A] border-2 border-[#111212] shrink-0 overflow-hidden">
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <polygon points="40,4 76,40 40,76 4,40" fill="#111212" />
          <polygon points="24,28 42,40 24,52" fill="#ECB22E" />
          <polygon points="40,28 58,40 40,52" fill="#ECB22E" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#36C5F0] border-2 border-[#E01E5A] shrink-0">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#111212]" fill="currentColor" aria-hidden="true">
        <path d="M6 7l5 5-5 5M12 7l5 5-5 5" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/**
 * Floating Figma Cursor Tag Pill + Vector Pointer Arrow
 */
export function CursorTag({
  label,
  bg = '#ECB22E',
  text = '#111212',
  rotate = '-2deg',
  pointerSide = 'right',
  compact = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 sm:gap-2 select-none cursor-pointer transition-all duration-300 hover:scale-110 hover:!rotate-0 active:scale-95 ${className}`}
      style={{ transform: `rotate(${rotate})` }}
    >
      {pointerSide === 'left' && (
        <svg
          viewBox="0 0 22 22"
          className={`${compact ? 'h-3.5 w-3.5 -mt-4' : 'h-4 w-4 sm:h-5 sm:w-5 -mt-5 sm:-mt-6'} shrink-0`}
          fill={bg}
          stroke="#111212"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <polygon points="2,2 20,9 11,12 8,20" />
        </svg>
      )}
      <span
        className={`inline-flex items-center rounded-[28px] rounded-tl-[8px] border-[1.5px] border-[#111212] font-mono font-medium uppercase tracking-[-0.02em] shadow-sm transition-shadow duration-300 hover:shadow-lg whitespace-nowrap ${
          compact
            ? 'px-3 py-1.5 text-[10px]'
            : 'px-4 py-2 sm:px-5 sm:py-2.5 text-[12px] md:text-[14px]'
        }`}
        style={{ backgroundColor: bg, color: text }}
      >
        {label}
      </span>
      {pointerSide === 'right' && (
        <svg
          viewBox="0 0 22 22"
          className={`${compact ? 'h-3.5 w-3.5 -mt-4' : 'h-4 w-4 sm:h-5 sm:w-5 -mt-5 sm:-mt-7'} shrink-0`}
          fill={bg}
          stroke="#111212"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <polygon points="20,2 2,9 11,12 14,20" />
        </svg>
      )}
    </button>
  );
}

/**
 * Playful Green Blob Mascot from Nudge Folio Footer
 */
export function GreenBlobMascot({ className = 'w-52 md:w-72 h-auto' }) {
  return (
    <svg viewBox="0 0 260 210" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 195 C6 165, 16 122, 48 110 C22 80, 28 24, 72 18 C102 14, 122 36, 134 54 C146 28, 178 12, 212 28 C244 44, 248 92, 220 116 C246 134, 242 178, 214 195 Z"
        fill="#2FBC81"
        stroke="#111212"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="128" y="64" width="12" height="28" rx="6" fill="#111212" />
      <rect x="148" y="64" width="12" height="28" rx="6" fill="#111212" />
    </svg>
  );
}

/**
 * Circular Avatar Pin with cyan tail (Hero left & right)
 */
export function AvatarCommentPin({ src, alt, className = '' }) {
  return (
    <div
      className={`h-12 w-12 rounded-full rounded-bl-sm bg-[#36C5F0] p-1 shadow-sm ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full rounded-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

/**
 * Polaroid Photo Card with handwritten caption
 */
export function PolaroidCard({ src, caption, rotate = '-8deg', className = '' }) {
  return (
    <div
      className={`inline-block bg-white p-2.5 pb-4 polaroid-shadow border border-[#111212]/10 transition-transform duration-500 hover:rotate-0 hover:scale-105 ${className}`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <div className="h-32 w-32 md:h-36 md:w-36 overflow-hidden bg-[#F1F2F3]">
        <img src={src} alt={caption} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <p className="mt-2.5 text-center font-hand text-[22px] leading-none text-[#111212]">
        {caption}
      </p>
    </div>
  );
}

/**
 * Project Link CTA matching Nudge's underlined uppercase `VIEW PROJECT ↗`
 */
export function ViewProjectLink({ to, light = false, asLabel = false }) {
  const classes = `group inline-flex items-center gap-2 border-b pb-1 font-mono text-[13px] font-medium uppercase tracking-[-0.02em] transition-all group-hover:gap-3 ${
    light
      ? 'border-white/70 text-white group-hover:border-white'
      : 'border-[#111212]/70 text-[#111212] group-hover:border-[#111212]'
  }`;

  const content = (
    <>
      <span>VIEW PROJECT</span>
      <ArrowUpRight
        size={14}
        weight="bold"
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </>
  );

  if (asLabel) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}

/**
 * Ruri-engineered clip-wipe primary CTA themed cleanly in Nudge Folio Ink (#111212) + Cyan (#36C5F0):
 * 60px square border frame, #111212 dark base with #FFFFFF label + #36C5F0 60x60 arrow tile,
 * right-to-left #36C5F0 curtain sweep on hover with pixel-locked #111212 ink text + (4px, -4px) arrow nudge.
 */
export function RuriPrimaryButton({
  href,
  to,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  launcher = false,
  label = 'DOWNLOAD RESUME',
  download = false,
  external = false,
  className = '',
}) {
  const labelContent = (
    <span className="inline-flex items-baseline">
      <span>{label}</span>
      {loading && (
        <span aria-hidden="true" className="rr-loading-dots ml-0.5 inline-flex items-center">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      )}
    </span>
  );

  const inner = (
    <>
      {/* Layer 1: Crisp White Label on Ink Base */}
      <span className="relative flex h-full flex-1 items-center justify-start px-3.5 sm:px-4 lg:px-5 pointer-events-none">
        <span className="font-mono text-[12px] sm:text-[13px] lg:text-[14px] font-medium uppercase tracking-[-0.01em] leading-none text-white whitespace-nowrap">
          {labelContent}
        </span>
      </span>

      {/* Layer 2: Fixed Nudge Cyan Arrow Tile (z-index: 2) */}
      <span
        aria-hidden="true"
        className="relative z-[2] flex h-full w-[44px] sm:w-[48px] lg:w-[54px] shrink-0 items-center justify-center border-l-2 border-[#111212] bg-[#36C5F0] pointer-events-none"
      >
        <ArrowUpRight
          size={20}
          weight="bold"
          className="text-[#111212] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
        />
      </span>

      {/* Layer 3: Clipping Wipe Bounds (left region before square arrow tile, z-index: 1) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 right-[44px] sm:right-[48px] lg:right-[54px] z-[1] overflow-hidden"
      >
        {/* Cyan Curtain Sweeping Right -> Left */}
        <span className="absolute inset-0 overflow-hidden bg-[#36C5F0] translate-x-full transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 motion-reduce:transition-none">
          {/* Opposing-Translated Ink Label so text stays pixel-locked while curtain sweeps */}
          <span className="flex h-full w-full items-center justify-start px-3.5 sm:px-4 lg:px-5 -translate-x-full transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 motion-reduce:transition-none">
            <span className="font-mono text-[12px] sm:text-[13px] lg:text-[14px] font-medium uppercase tracking-[-0.01em] leading-none text-[#111212] whitespace-nowrap">
              {labelContent}
            </span>
          </span>
        </span>
      </span>
    </>
  );

  const sharedClasses = `group relative inline-flex h-[46px] min-w-[194px] sm:h-[50px] sm:min-w-[214px] lg:h-[54px] lg:min-w-[236px] items-center justify-between border-2 border-[#111212] bg-[#111212] overflow-hidden select-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#36C5F0] focus-visible:outline-offset-4 disabled:opacity-60 ${className}`;

  if (to) {
    return (
      <Link to={to} data-cursor-invert="true" className={sharedClasses}>
        {inner}
      </Link>
    );
  }

  if (onClick || type === 'submit') {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-busy={loading || undefined}
        data-launcher={launcher ? 'true' : undefined}
        data-cursor-invert="true"
        className={sharedClasses}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={download ? undefined : external ? '_blank' : undefined}
      rel={external && !download ? 'noopener noreferrer' : undefined}
      download={download === true ? 'Ronnie Rappai Resume.pdf' : download || undefined}
      data-cursor-invert="true"
      className={sharedClasses}
    >
      {inner}
    </a>
  );
}
