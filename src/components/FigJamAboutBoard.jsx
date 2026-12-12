import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Cursor,
  NoteBlank,
  TextT,
  Square,
  PencilSimple,
  ChatCircle,
  Minus,
  Plus,
  CornersOut,
  PaperPlaneRight,
} from '@phosphor-icons/react';
import { EXPERIENCE_NOTES, LINKS, IMAGES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Strictly Red, White, Black spectrum sticky note styles
const NOTE_STYLES = [
  { bg: '#ffffff', text: '#121111', badgeBg: '#121111', badgeText: '#ffffff' },
  { bg: '#ff4400', text: '#ffffff', badgeBg: '#121111', badgeText: '#ffffff' },
  { bg: '#ffe4db', text: '#121111', badgeBg: '#ff4400', badgeText: '#ffffff' },
  { bg: '#1b1a1a', text: '#ffffff', badgeBg: '#ff4400', badgeText: '#ffffff' },
  { bg: '#f5f5f5', text: '#121111', badgeBg: '#121111', badgeText: '#ffffff' },
];

export default function FigJamAboutBoard() {
  const [selectedNote, setSelectedNote] = useState(EXPERIENCE_NOTES[0].id);
  const [zoom, setZoom] = useState(100);
  const [promptInput, setPromptInput] = useState('');
  const [customReply, setCustomReply] = useState(null);
  const boardRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.cursor-ronnie', {
          x: 28,
          y: -18,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.cursor-collab', {
          x: -24,
          y: 20,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.fromTo(
          '.figjam-note',
          { scale: 0.88, opacity: 0, y: 18 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: boardRef.current,
              start: 'top 76%',
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.figjam-note', { scale: 1, opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: boardRef }
  );

  const activeObj =
    EXPERIENCE_NOTES.find((n) => n.id === selectedNote) || EXPERIENCE_NOTES[0];

  const handleAsk = (e) => {
    e.preventDefault();
    const q = promptInput.trim().toLowerCase();
    if (!q) return;
    if (q.includes('desh') || q.includes('keyboard')) {
      setSelectedNote('desh');
      setCustomReply(
        'Desh Keyboard focused on older adults—shifting from written instructions to Malayalam optional paths and audio-assisted onboarding.'
      );
    } else if (q.includes('sams') || q.includes('ktu')) {
      setSelectedNote('samsgec');
      setCustomReply(
        'Samsgec solved university result portal bottlenecks with automated PDF parsing and email-ID batch creation for 1,253 students.'
      );
    } else if (q.includes('cert') || q.includes('ibm') || q.includes('coursera')) {
      setSelectedNote('certs');
      setCustomReply(
        'Ronnie completed IBM Introduction to HTML, CSS, JavaScript and Designing User Interfaces & Experiences (Honor) on Coursera.'
      );
    } else {
      setSelectedNote('mulearn');
      setCustomReply(
        'Ronnie leads UI/UX design initiatives at µLearn GEC Palakkad and designs with Whitespace Community—mentoring peers and shipping real student products.'
      );
    }
    setPromptInput('');
  };

  return (
    <section
      ref={boardRef}
      id="experience"
      className="w-full border-y-2 border-[var(--line-strong)] bg-[var(--section-soft)] py-20 md:py-28 px-4 md:px-10 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
              Curious by nature, careful by{' '}
              <span className="inline-block rounded-lg border-2 border-[#121111] bg-[#ff4400] px-2.5 py-0.5 text-white">
                habit
              </span>
              .
            </h2>
            <p className="text-[16px] text-[var(--text-muted)]">
              Experience, community leadership, and certifications—pinned like a live FigJam sprint board.
            </p>
          </div>

          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border-2 border-[var(--line-strong)] bg-[var(--bg)] px-5 text-[14px] font-semibold text-[var(--text)] transition-transform duration-200 hover:-translate-y-0.5 sticker-red"
          >
            <span>Resume (PDF)</span>
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>

        {/* Split Interactive Chat + FigJam Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[24px] border-2 border-[var(--line-strong)] bg-[#121111] text-white sticker-md">
          {/* Left Panel: Simulated AI Chat */}
          <div className="lg:col-span-4 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-white/15 bg-[#191818]">
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
              <div className="flex items-center gap-2 text-[14px] font-semibold">
                <ArrowLeft size={16} />
                <span>About Ronnie</span>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#ff4400]">RR.</span>
            </div>

            <div className="flex flex-col gap-4 p-5 text-[14px] leading-relaxed">
              <div className="rounded-2xl border border-white/15 bg-[#121111] p-4 text-white/90">
                UI/UX Design Lead at µLearn GEC Palakkad and designer at Whitespace Community. I build clear digital experiences backed by user observation.
              </div>

              <div className="flex items-end justify-end gap-2">
                <div className="rounded-2xl border-2 border-white bg-[#ff4400] px-4 py-2 font-medium text-white">
                  What has he worked on?
                </div>
                <img
                  src={IMAGES.heroPortrait}
                  alt="Ronnie avatar"
                  className="h-7 w-7 rounded-md border border-white/30 object-cover grayscale"
                />
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#121111] p-4">
                <p className="text-white/90">
                  {customReply ||
                    `${activeObj.title} (${activeObj.org}) — ${activeObj.summary}`}
                </p>
                <div className="mt-3 rounded-xl border border-white/15 bg-[#191818] p-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#ff4400]">
                    <NoteBlank size={14} weight="fill" />
                    <span>Experience Board · 5 sticky notes</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {EXPERIENCE_NOTES.map((note) => (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => {
                          setSelectedNote(note.id);
                          setCustomReply(null);
                        }}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                          selectedNote === note.id
                            ? 'border-white bg-[#ff4400] text-white'
                            : 'border-white/20 text-white/75 hover:border-white'
                        }`}
                      >
                        {note.title.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleAsk}
              className="flex items-center gap-2 border-t border-white/15 px-4 py-3"
            >
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Ask about µLearn, Desh, Samsgec..."
                className="w-full bg-transparent text-[13px] text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send prompt"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#121111] transition-colors hover:bg-[#ff4400] hover:text-white"
              >
                <PaperPlaneRight size={14} weight="bold" />
              </button>
            </form>
          </div>

          {/* Right Panel: FigJam Dot Grid Board */}
          <div className="lg:col-span-8 relative figjam-dots min-h-[540px] md:min-h-[600px] p-5 md:p-8 overflow-hidden">
            <div className="absolute top-4 right-4 z-10 rounded-full border border-white/25 bg-[#121111]/95 px-3.5 py-1 font-mono text-[11px] text-white">
              Experience (2024 – Present)
            </div>

            <div className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 flex-col gap-2 rounded-2xl border border-white/20 bg-[#121111]/95 p-2 text-white/75">
              <span className="rounded-lg p-1.5"><Cursor size={16} /></span>
              <span className="rounded-lg bg-[#ff4400] p-1.5 text-white"><NoteBlank size={16} weight="fill" /></span>
              <span className="rounded-lg p-1.5"><TextT size={16} /></span>
              <span className="rounded-lg p-1.5"><Square size={16} /></span>
              <span className="rounded-lg p-1.5"><PencilSimple size={16} /></span>
              <span className="rounded-lg p-1.5"><ChatCircle size={16} /></span>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:pl-14 pt-10 pb-14 transition-transform duration-300"
              style={{ transform: `scale(${zoom / 100})` }}
            >
              {EXPERIENCE_NOTES.map((note, idx) => {
                const isSelected = selectedNote === note.id;
                const style = NOTE_STYLES[idx % NOTE_STYLES.length];
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => {
                      setSelectedNote(note.id);
                      setCustomReply(null);
                    }}
                    style={{
                      backgroundColor: style.bg,
                      color: style.text,
                      transform: `rotate(${note.rotate})`,
                    }}
                    className={`figjam-note text-left rounded-2xl border-2 border-[#121111] p-5 transition-all duration-300 hover:rotate-0 hover:scale-[1.03] sticker-sm ${
                      isSelected ? 'ring-4 ring-[#ff4400]/60' : ''
                    }`}
                  >
                    <span
                      style={{ backgroundColor: style.badgeBg, color: style.badgeText }}
                      className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase"
                    >
                      {note.period}
                    </span>
                    <h3 className="mt-3 text-[18px] font-bold leading-snug">
                      {note.title}
                    </h3>
                    <p className="text-[12px] font-semibold opacity-75">
                      {note.org}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed opacity-90">
                      {note.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              aria-hidden="true"
              className="cursor-ronnie pointer-events-none hidden md:flex items-center gap-1 absolute top-20 right-24 z-20 rounded-full border-2 border-[#121111] bg-[#ff4400] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white"
            >
              Ronnie
            </div>
            <div
              aria-hidden="true"
              className="cursor-collab pointer-events-none hidden md:flex items-center gap-1 absolute bottom-20 left-32 z-20 rounded-full border-2 border-[#121111] bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#121111]"
            >
              Team
            </div>

            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full border border-white/25 bg-[#121111]/95 px-3 py-1.5 font-mono text-[11px] text-white">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(85, z - 5))}
                aria-label="Zoom out"
                className="hover:text-[#ff4400]"
              >
                <Minus size={13} />
              </button>
              <span className="w-10 text-center">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(110, z + 5))}
                aria-label="Zoom in"
                className="hover:text-[#ff4400]"
              >
                <Plus size={13} />
              </button>
              <span className="text-white/25">|</span>
              <button
                type="button"
                onClick={() => setZoom(100)}
                className="inline-flex items-center gap-1 hover:text-[#ff4400]"
              >
                <CornersOut size={12} />
                Fit view
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
