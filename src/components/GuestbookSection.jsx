import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowCounterClockwise,
  Eraser,
  PencilSimple,
  Trash,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import { SelectionBox, HandUnderline, RuriPrimaryButton } from './NudgePrimitives';
import { SkeletonImg } from './SkeletonUI';
import { RRLogo } from './RRLogo';

gsap.registerPlugin(ScrollTrigger);

const PEN_COLORS = [
  { hex: '#111212', label: 'Charcoal Ink' },
  { hex: '#E01E5A', label: 'Crimson Marker' },
  { hex: '#0284C7', label: 'Cobalt Sketch' },
  { hex: '#1C6B43', label: 'Forest Ink' },
  { hex: '#D97706', label: 'Ochre Ink' },
];

const BRUSH_SIZES = [
  { value: 2.5, label: 'Fine', dot: 4 },
  { value: 5.5, label: 'Medium', dot: 7 },
  { value: 10, label: 'Bold', dot: 11 },
];

const CANVAS_SIZE = 440;
const MAX_MAIN_CARDS = 10;
const OWNER_STORAGE_KEY = 'rr_guestbook_owner_v1';

function getOrCreateOwnerToken() {
  if (typeof window === 'undefined') return '';
  try {
    let token = window.localStorage.getItem(OWNER_STORAGE_KEY);
    if (!token || !/^[A-Za-z0-9_-]{12,96}$/.test(token)) {
      token =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
      window.localStorage.setItem(OWNER_STORAGE_KEY, token);
    }
    return token;
  } catch {
    return '';
  }
}

// Golden-angle Fibonacci lattice distributing cards cleanly across 3D sphere latitudes
function getSpherePoint(idx, total) {
  const safeTotal = Math.max(total, 1);
  const y = 1 - ((idx + 0.5) / safeTotal) * 1.66 - 0.17; // -0.83 .. +0.83
  const r = Math.sqrt(Math.max(0.05, 1 - y * y));
  const phi = idx * 2.399963229728653; // golden angle
  return {
    vx: Math.cos(phi) * r,
    vy: y,
    vz: Math.sin(phi) * r,
  };
}

function formatShortDate(isoString) {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return 'Now';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch {
    return 'Now';
  }
}

function formatFullDate(isoString) {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return 'Recently';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Recently';
  }
}

function drawStrokeOnCtx(ctx, stroke, scaleX = 1, scaleY = 1) {
  const { points, color, size, isEraser } = stroke;
  if (!points || points.length === 0) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = size * ((scaleX + scaleY) / 2);

  if (isEraser) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
  }

  if (points.length === 1) {
    ctx.beginPath();
    ctx.arc(
      points[0].x * scaleX,
      points[0].y * scaleY,
      (size * ((scaleX + scaleY) / 2)) / 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(points[0].x * scaleX, points[0].y * scaleY);
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = ((points[i].x + points[i + 1].x) / 2) * scaleX;
    const midY = ((points[i].y + points[i + 1].y) / 2) * scaleY;
    ctx.quadraticCurveTo(points[i].x * scaleX, points[i].y * scaleY, midX, midY);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last.x * scaleX, last.y * scaleY);
  ctx.stroke();
  ctx.restore();
}

/**
 * Clean white center square Polaroid: large centered RR. logo + "Thank you" below (non-interactive)
 */
function CenterThankYouRRCard() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 sm:gap-4 bg-white p-4 sm:p-6 select-none">
      <RRLogo
        className="h-[34px] sm:h-[46px] lg:h-[58px] w-auto"
        ink="#111212"
        dotColor="#ff4400"
      />
      <p className="font-hand text-[22px] sm:text-[28px] lg:text-[32px] leading-none text-[#454747]">
        Thank you!
      </p>
    </div>
  );
}

/**
 * Portfolio-Style Doodle Composer (matches DOWNLOAD RESUME button animation & crisp white inputs)
 */
function DoodleComposerForm({
  canvasRef,
  hasDrawn,
  strokeCount,
  penColor,
  setPenColor,
  brushSize,
  setBrushSize,
  isEraser,
  setIsEraser,
  cursorInfo,
  setCursorInfo,
  handlePointerDown,
  handlePointerMove,
  finishStroke,
  handleUndo,
  handleClear,
  visitorName,
  setVisitorName,
  message,
  setMessage,
  honeypot,
  setHoneypot,
  handleSubmit,
  submitting,
  errorMsg,
}) {
  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      {/* Square Drawing Canvas */}
      <div className="relative mx-auto w-full aspect-square max-w-[360px] border-2 border-[#111212] bg-white overflow-hidden">
        {!hasDrawn && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center select-none">
            <span className="font-hand text-[26px] text-[#9A9DA6]">
              doodle here...
            </span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          onPointerLeave={() =>
            setCursorInfo((prev) => ({ ...prev, visible: false }))
          }
          style={{ touchAction: 'none' }}
          aria-label="Interactive doodle drawing canvas"
          className="relative z-10 block h-full w-full cursor-crosshair select-none"
        />

        {cursorInfo.visible && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-20 rounded-full border transition-transform duration-75"
            style={{
              left: cursorInfo.x,
              top: cursorInfo.y,
              width: `${Math.max(brushSize * 1.4, 8)}px`,
              height: `${Math.max(brushSize * 1.4, 8)}px`,
              transform: 'translate(-50%, -50%)',
              borderColor: isEraser ? '#111212' : penColor,
              backgroundColor: isEraser ? 'rgba(255,255,255,0.7)' : 'transparent',
            }}
          />
        )}
      </div>

      {/* Tool Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#111212]/20 bg-white px-2.5 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={strokeCount === 0}
            aria-label="Undo"
            title="Undo"
            className="inline-flex h-7 w-7 items-center justify-center border border-[#111212]/20 bg-white text-[#111212] hover:bg-[#F1F2F3] disabled:opacity-35"
          >
            <ArrowCounterClockwise size={13} weight="bold" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={strokeCount === 0}
            aria-label="Clear"
            title="Clear"
            className="inline-flex h-7 w-7 items-center justify-center border border-[#111212]/20 bg-white text-[#111212] hover:bg-[#FABED1] disabled:opacity-35"
          >
            <Trash size={13} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => setIsEraser(false)}
            aria-label="Pen"
            title="Pen"
            className={`inline-flex h-7 w-7 items-center justify-center border ${
              !isEraser
                ? 'border-[#111212] bg-[#36C5F0] text-[#111212]'
                : 'border-[#111212]/20 bg-white text-[#111212]'
            }`}
          >
            <PencilSimple size={13} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => setIsEraser(true)}
            aria-label="Eraser"
            title="Eraser"
            className={`inline-flex h-7 w-7 items-center justify-center border ${
              isEraser
                ? 'border-[#111212] bg-[#ECB22E] text-[#111212]'
                : 'border-[#111212]/20 bg-white text-[#111212]'
            }`}
          >
            <Eraser size={13} weight="bold" />
          </button>
        </div>

        {/* Thickness + Ink Colors */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1" role="group" aria-label="Brush thickness">
            {BRUSH_SIZES.map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setBrushSize(b.value)}
                aria-label={`${b.label} brush`}
                className={`inline-flex h-7 w-7 items-center justify-center border ${
                  brushSize === b.value
                    ? 'border-[#111212] bg-[#111212] text-white'
                    : 'border-[#111212]/20 bg-white text-[#111212]'
                }`}
              >
                <span
                  className="rounded-full bg-current block"
                  style={{ width: b.dot, height: b.dot }}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1" role="group" aria-label="Ink colors">
            {PEN_COLORS.map((c) => {
              const active = !isEraser && penColor === c.hex;
              return (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => {
                    setPenColor(c.hex);
                    setIsEraser(false);
                  }}
                  aria-label={c.label}
                  className={`h-5 w-5 rounded-full border-2 transition-transform ${
                    active ? 'scale-110 border-[#111212] ring-1 ring-[#36C5F0]' : 'border-white shadow-xs'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Honeypot invisible anti-spam field */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="text"
          maxLength={32}
          value={visitorName}
          onChange={(e) => setVisitorName(e.target.value)}
          aria-label="Name (optional)"
          placeholder="Name (optional)"
          className="h-[46px] w-full border border-[#111212]/30 bg-white px-3.5 font-editorial text-[14px] text-[#111212] placeholder:text-[#767777] focus:border-[#111212] focus:outline-none"
        />
        <input
          type="text"
          maxLength={200}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Short message"
          placeholder="Short note (optional)"
          className="h-[46px] w-full border border-[#111212]/30 bg-white px-3.5 font-editorial text-[14px] text-[#111212] placeholder:text-[#767777] focus:border-[#111212] focus:outline-none"
        />
      </div>

      <RuriPrimaryButton
        type="submit"
        disabled={submitting}
        loading={submitting}
        label={submitting ? 'PINNING TO WALL' : 'PIN IT TO THE WALL'}
        className="w-full"
      />

      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2 border border-[#E01E5A] bg-[#FABED1]/40 px-3 py-2 font-editorial text-[13px] text-[#111212]"
        >
          <WarningCircle size={15} weight="fill" className="shrink-0 text-[#E01E5A]" />
          <span>{errorMsg}</span>
        </div>
      )}
    </form>
  );
}

export default function GuestbookSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const centerCardRef = useRef(null);
  const orbitCardRefs = useRef([]);

  const canvasRef = useRef(null);
  const strokesRef = useRef([]);
  const activeStrokeRef = useRef(null);

  const [composerOpen, setComposerOpen] = useState(false);
  const [submittedThanks, setSubmittedThanks] = useState(false);

  const [strokeCount, setStrokeCount] = useState(0);
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].value);
  const [isEraser, setIsEraser] = useState(false);
  const [cursorInfo, setCursorInfo] = useState({ visible: false, x: 0, y: 0 });

  const [visitorName, setVisitorName] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [entries, setEntries] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedNote, setSelectedNote] = useState(null);

  const [loadingWall, setLoadingWall] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  /**
   * Trackball 3D Spherical Orbit State matching cmsspatialgallery.framer.website:
   * - Idle: +0.00133 rad/frame (~4.6 deg/s) counter-clockwise from above (front moves +X, back moves -X)
   * - Dragging horizontal & vertical pitches and rotates the 3D sphere smoothly
   * - On release: coasts with momentum friction in dragged direction (~1.8s), then constant idle Y-spin resumes smoothly
   * - Pitched X-angle persists after release (no snap-back)
   */
  const orbitStateRef = useRef({
    rotY: 0,
    rotX: 0.14,
    velY: 0.00133,
    velX: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    tiltX: 0,
    tiltY: 0,
    dragging: false,
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    lastMoveAt: 0,
  });

  useEffect(() => {
    if (!composerOpen && !selectedNote) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setComposerOpen(false);
        setSubmittedThanks(false);
        setSelectedNote(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [composerOpen, selectedNote]);

  // Featured-Works / Daily-UI / Graphic-Design matching GSAP heading + sticky note reveal
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const headingTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.gw-heading-reveal',
          start: 'top 95%',
          once: true,
        },
      });

      headingTl
        .fromTo(
          '.gw-explore',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
        )
        .fromTo(
          '.gw-underline',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.55, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '.gw-title-line',
          { y: 38, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.gw-sticky-note',
          { scale: 0.85, opacity: 0, rotation: 2 },
          { scale: 1, opacity: 1, rotation: -2, duration: 0.6, ease: 'back.out(1.6)' },
          '-=0.3'
        );

      gsap.to('.gw-sticky-note', {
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
      gsap.set('.gw-explore, .gw-underline, .gw-title-line, .gw-sticky-note', {
        y: 0,
        scale: 1,
        scaleX: 1,
        opacity: 1,
      });
    });

    return () => mm.revert();
  }, []);

  const loadEntries = useCallback(async () => {
    try {
      setLoadingWall(true);
      const ownerToken = getOrCreateOwnerToken();
      const query = ownerToken
        ? `/api/guestbook?limit=${MAX_MAIN_CARDS}&owner=${encodeURIComponent(ownerToken)}`
        : `/api/guestbook?limit=${MAX_MAIN_CARDS}`;
      const res = await fetch(query, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load guestbook.');
      const nextMain = Array.isArray(data.mainEntries)
        ? data.mainEntries.slice(0, MAX_MAIN_CARDS)
        : (data.entries || []).filter((e) => !e.isOwn).slice(0, MAX_MAIN_CARDS);
      const nextOwn = Array.isArray(data.personalEntries)
        ? data.personalEntries
        : (data.entries || []).filter((e) => e.isOwn);
      const combined = [...nextOwn, ...nextMain];
      setEntries(combined);
      const serverTotal = Number(data.totalCount);
      setTotalCount(Number.isFinite(serverTotal) ? serverTotal : combined.length);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to load guestbook wall.');
    } finally {
      setLoadingWall(false);
    }
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const orbitEntries = useMemo(() => entries, [entries]);

  // 2-Axis 3D Spherical Trackball Orbit Loop (exact cmsspatialgallery inertia & depth projection)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let lastTime = performance.now();
    const idleVelY = 0.00133; // ~4.6 deg/sec at 60fps

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 3);
      lastTime = now;

      const rect = stage.getBoundingClientRect();
      const st = orbitStateRef.current;
      const count = orbitEntries.length;

      if (!reduced && !st.dragging) {
        // Exponential coasting decay from post-drag flick velocity back to steady idle spin
        st.velY += (idleVelY - st.velY) * (1 - Math.pow(0.968, dt));
        st.velX *= Math.pow(0.925, dt);
        st.rotY += st.velY * dt;
        st.rotX = Math.max(-1.05, Math.min(1.05, st.rotX + st.velX * dt));
      }

      st.tiltX += (st.targetTiltX - st.tiltX) * 0.08 * dt;
      st.tiltY += (st.targetTiltY - st.tiltY) * 0.08 * dt;

      const mobileView = rect.width < 640;
      const tabletView = rect.width >= 640 && rect.width < 960;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const centerSize = mobileView ? 124 : tabletView ? 176 : 226;

      // Center anchor card: calm ambient sway only, zero hover/click actions
      if (centerCardRef.current) {
        const floatY = reduced ? 0 : Math.sin(now * 0.0012) * 3.5;
        const idleTiltY = reduced ? 0 : Math.sin(now * 0.0009) * 3.2;
        const idleTiltX = reduced ? 0 : Math.cos(now * 0.0011) * 2.2;
        const rx = st.tiltX + idleTiltX;
        const ry = st.tiltY + idleTiltY;

        centerCardRef.current.style.width = `${centerSize}px`;
        centerCardRef.current.style.height = `${centerSize}px`;
        centerCardRef.current.style.left = `${cx - centerSize / 2}px`;
        centerCardRef.current.style.top = `${cy - centerSize / 2}px`;
        centerCardRef.current.style.zIndex = '1000';
        centerCardRef.current.style.transform = `translate3d(0px, ${floatY.toFixed(
          2
        )}px, 0px) perspective(760px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      const rxSphere = mobileView
        ? Math.min(rect.width * 0.34, 130)
        : tabletView
        ? Math.min(rect.width * 0.36, 260)
        : Math.min(rect.width * 0.36, 395);
      const rySphere = mobileView
        ? rect.height * 0.29
        : tabletView
        ? rect.height * 0.31
        : rect.height * 0.34;

      const cosY = Math.cos(st.rotY);
      const sinY = Math.sin(st.rotY);
      const cosX = Math.cos(st.rotX);
      const sinX = Math.sin(st.rotX);

      orbitEntries.forEach((_, idx) => {
        const el = orbitCardRefs.current[idx];
        if (!el) return;

        const pt = getSpherePoint(idx, count);

        const baseSize = mobileView
          ? idx % 2 === 0
            ? 86
            : 78
          : tabletView
          ? idx % 3 === 0
            ? 142
            : 130
          : idx % 3 === 0
          ? 182
          : idx % 2 === 0
          ? 168
          : 156;

        // Rotate unit sphere point around Y axis (rotY: front z>0 moves +X when rotY increases)
        const x1 = pt.vx * cosY + pt.vz * sinY;
        const z1 = -pt.vx * sinY + pt.vz * cosY;
        const y1 = pt.vy;

        // Pitch rotated point around X axis (rotX: vertical drag rolls front cards downward +Y)
        const y2 = y1 * cosX - z1 * sinX;
        const z2 = y1 * sinX + z1 * cosX; // -1 (back) to +1 (front)

        const depthT = (z2 + 1) / 2; // 0 .. 1
        const ox = cx + x1 * rxSphere - baseSize / 2;
        const oy = cy + y2 * rySphere - baseSize / 2;

        // cmsspatialgallery depth scale (0.86..1.10), opacity (0.58..0.98), z-sort (760..1240), rotateZ=0
        const scale = 0.86 + depthT * 0.24;
        const opacity = 0.58 + depthT * 0.4;
        const zIndex = Math.round(1000 + z2 * 240);
        const tiltX = y2 * 5.2 + st.tiltX * 0.45;
        const tiltY = -x1 * 8.8 + st.tiltY * 0.45;

        el.style.width = `${baseSize}px`;
        el.style.height = `${baseSize}px`;
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.zIndex = String(zIndex);
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(
          1
        )}px, 0px) perspective(760px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(
          2
        )}deg) rotateZ(0deg) scale(${scale.toFixed(3)})`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [orbitEntries]);

  const handleStagePointerMove = (e) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    const st = orbitStateRef.current;
    st.targetTiltY = nx * 8;
    st.targetTiltX = -ny * 7;

    if (st.dragging) {
      const dx = e.clientX - st.lastX;
      const dy = e.clientY - st.lastY;
      const now = performance.now();
      const elapsedFrames = Math.max((now - st.lastMoveAt) / 16.667, 0.5);

      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        st.dragMoved = true;
      }

      st.lastX = e.clientX;
      st.lastY = e.clientY;
      st.lastMoveAt = now;

      // Trackball sensitivity: dragging right spins front cards right (+rotY); dragging down pitches down (+rotX)
      const dRotY = dx * 0.0046;
      const dRotX = dy * 0.0042;
      st.rotY += dRotY;
      st.rotX = Math.max(-1.05, Math.min(1.05, st.rotX + dRotX));

      // Capture momentum velocity for post-release inertia coasting
      st.velY = Math.max(-0.11, Math.min(0.11, dRotY / elapsedFrames));
      st.velX = Math.max(-0.08, Math.min(0.08, dRotX / elapsedFrames));
    }
  };

  const handleStagePointerDown = (e) => {
    if (e.target.closest('button[data-launcher="true"]')) return;
    const st = orbitStateRef.current;
    st.dragging = true;
    st.dragMoved = false;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.lastMoveAt = performance.now();
  };

  const handleStagePointerUp = () => {
    const st = orbitStateRef.current;
    if (st.dragging && performance.now() - st.lastMoveAt > 90) {
      // Stopped moving pointer before release -> no sudden flick burst
      st.velY = 0.00133;
      st.velX = 0;
    }
    st.dragging = false;
    setTimeout(() => {
      st.dragMoved = false;
    }, 60);
  };

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetPx = Math.round(CANVAS_SIZE * dpr);

    if (canvas.width !== targetPx || canvas.height !== targetPx) {
      canvas.width = targetPx;
      canvas.height = targetPx;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of strokesRef.current) {
      drawStrokeOnCtx(ctx, s, dpr, dpr);
    }
    if (activeStrokeRef.current) {
      drawStrokeOnCtx(ctx, activeStrokeRef.current, dpr, dpr);
    }
  }, []);

  useEffect(() => {
    if (composerOpen && !submittedThanks) {
      renderCanvas();
    }
  }, [renderCanvas, composerOpen, submittedThanks]);

  const getLogicalPoint = (event, canvasEl) => {
    const rect = canvasEl.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((event.clientY - rect.top) / rect.height) * CANVAS_SIZE,
    };
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const canvasEl = event.currentTarget;
    canvasEl.setPointerCapture?.(event.pointerId);
    const pt = getLogicalPoint(event, canvasEl);
    const pressureBoost =
      event.pointerType === 'pen' && event.pressure > 0
        ? 0.65 + event.pressure * 0.7
        : 1;

    activeStrokeRef.current = {
      color: penColor,
      size: brushSize * pressureBoost,
      isEraser,
      points: [pt],
    };
    setErrorMsg('');
    renderCanvas();
  };

  const handlePointerMove = (event) => {
    const canvasEl = event.currentTarget;
    const rect = canvasEl.getBoundingClientRect();
    setCursorInfo({
      visible: event.pointerType === 'mouse',
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });

    if (!activeStrokeRef.current) return;
    const pt = getLogicalPoint(event, canvasEl);
    const pts = activeStrokeRef.current.points;
    const last = pts[pts.length - 1];
    if (Math.hypot(pt.x - last.x, pt.y - last.y) < 1.2) return;

    pts.push(pt);
    renderCanvas();
  };

  const finishStroke = (event) => {
    if (!activeStrokeRef.current) return;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;

    if (!finished.isEraser || strokesRef.current.length > 0) {
      strokesRef.current = [...strokesRef.current, finished];
      setStrokeCount(strokesRef.current.length);
    }
    renderCanvas();
  };

  const handleUndo = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    renderCanvas();
  }, [renderCanvas]);

  const handleClear = () => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    renderCanvas();
  };

  const exportDoodlePng = () => {
    const hasInkStroke = strokesRef.current.some((s) => !s.isEraser && s.points.length > 0);
    if (!hasInkStroke) return null;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = 440;
    exportCanvas.height = 440;
    const ctx = exportCanvas.getContext('2d');

    for (const s of strokesRef.current) {
      drawStrokeOnCtx(ctx, s, 1, 1);
    }

    const pixels = ctx.getImageData(0, 0, exportCanvas.width, exportCanvas.height).data;
    let nonEmpty = false;
    for (let i = 3; i < pixels.length; i += 16) {
      if (pixels[i] > 10) {
        nonEmpty = true;
        break;
      }
    }
    if (!nonEmpty) return null;

    return exportCanvas.toDataURL('image/png');
  };

  const openComposer = () => {
    setSubmittedThanks(false);
    setErrorMsg('');
    setComposerOpen(true);
  };

  const closeComposer = () => {
    setComposerOpen(false);
    setSubmittedThanks(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMsg('');

    const cleanName = visitorName.trim();
    const cleanMsg = message.trim();
    const doodleDataUrl = exportDoodlePng();

    if (!cleanMsg && !doodleDataUrl) {
      setErrorMsg('Draw a doodle or add a short note first.');
      return;
    }

    if (cleanMsg && cleanMsg.length < 2 && !doodleDataUrl) {
      setErrorMsg('Note must be at least 2 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const ownerToken = getOrCreateOwnerToken();
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerToken,
          name: cleanName,
          message: cleanMsg,
          includeDoodle: Boolean(doodleDataUrl),
          doodleDataUrl,
          paperColor: '#FFFFFF',
          website: honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not pin your doodle right now.');
      }

      if (data.entry) {
        setEntries((prev) => {
          const ownList = prev.filter((x) => x.isOwn && x.id !== data.entry.id);
          const mainList = prev.filter((x) => !x.isOwn && x.id !== data.entry.id).slice(0, MAX_MAIN_CARDS);
          return [{ ...data.entry, isOwn: true }, ...ownList, ...mainList];
        });
        const serverTotal = Number(data.totalCount);
        setTotalCount((prevTotal) =>
          Number.isFinite(serverTotal) ? serverTotal : prevTotal + 1
        );
      }

      setVisitorName('');
      setMessage('');
      strokesRef.current = [];
      setStrokeCount(0);
      setSubmittedThanks(true);
    } catch (err) {
      setErrorMsg(err.message || 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="guestbook"
      ref={sectionRef}
      className="relative mx-auto max-w-[1260px] px-4 py-16 md:px-8 md:py-24 scroll-mt-24"
    >
      {/* ==================== 1. HEADING & SUBTEXT WITH SAME PORTFOLIO REVEAL ANIMATION ==================== */}
      <div className="gw-heading-reveal flex flex-col items-center text-center mb-12 md:mb-16">
        <span className="gw-explore font-hand text-[32px] md:text-[38px] leading-none text-[#111212]">
          leave your mark!
        </span>
        <HandUnderline className="gw-underline mt-1 mb-5 w-32 h-3 text-[#111212]" />

        <h2 className="font-display whitespace-nowrap text-[clamp(2.8rem,9.5vw,8.0rem)] font-normal uppercase leading-[0.88] tracking-[0.04em] text-[#111212]">
          <span className="gw-title-line inline-block whitespace-nowrap">THE WALL</span>
        </h2>

        <div className="gw-sticky-note mt-6 max-w-[320px] -rotate-2 bg-[#A4E5F8] px-5 py-3 text-left font-editorial text-[14px] leading-[1.35] text-[#111212] sticky-note-shadow transition-transform duration-300 hover:rotate-0 hover:scale-105">
          You&apos;ve made it this far — explore spatial doodles from visitors or pin your own sketch.
        </div>
      </div>

      {/* ==================== 2. PURE WHITE CONTAINER + 3D SPHERICAL TRACKBALL ORBIT ==================== */}
      <SelectionBox
        color="#111212"
        strokeWidth={2}
        handleFill="#FFFFFF"
        handleBorder="#111212"
        handleSize={12}
        tag={
          loadingWall
            ? 'GUESTBOOK'
            : `GUESTBOOK · ${totalCount} ${totalCount === 1 ? 'DOODLE' : 'DOODLES'}`
        }
        tagBg="#FFFFFF"
        tagText="#111212"
        className="bg-white"
      >
        <div
          ref={stageRef}
          role="region"
          aria-label="Orbit gallery"
          onPointerMove={handleStagePointerMove}
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          onPointerLeave={() => {
            handleStagePointerUp();
            orbitStateRef.current.targetTiltX = 0;
            orbitStateRef.current.targetTiltY = 0;
          }}
          style={{ touchAction: 'pan-y' }}
          className="relative isolate z-[1] h-[440px] sm:h-[540px] lg:h-[640px] w-full overflow-hidden bg-white cursor-grab active:cursor-grabbing select-none"
        >
          {/* Center Anchor Square Card (Larger RR. + Thank you! below · passive on hover/touch) */}
          <div
            ref={centerCardRef}
            aria-label="RR. Thank you"
            style={{ transformOrigin: '50% 50%', willChange: 'transform' }}
            className="pointer-events-none absolute aspect-square rounded-[3px] border border-[#111212]/15 bg-white shadow-[0_18px_36px_-18px_rgba(17,18,18,0.34)]"
          >
            <CenterThankYouRRCard />
          </div>

          {/* Orbiting Square White Polaroid Skeletons while loading */}
          {loadingWall && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-around px-8 opacity-70"
            >
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`h-24 w-24 sm:h-32 sm:w-32 rounded-[3px] border border-[#111212]/15 bg-[#F1F2F3] p-2 animate-pulse shadow-sm ${
                    idx === 1 || idx === 2 ? 'hidden md:block' : ''
                  }`}
                >
                  <div className="h-3/4 w-full bg-[#E5E7EB]" />
                  <div className="mt-2 h-2.5 w-2/3 bg-[#D3D5D9]" />
                </div>
              ))}
            </div>
          )}

          {/* Orbiting Square White Polaroid Cards (Capped at 10 · Click ONLY opens modal) */}
          {!loadingWall &&
            orbitEntries.map((note, idx) => (
              <button
                key={note.id}
                ref={(el) => {
                  orbitCardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => {
                  if (!orbitStateRef.current.dragMoved) {
                    setSelectedNote(note);
                  }
                }}
                aria-label={`Open doodle by ${note.name}`}
                style={{ transformOrigin: '50% 50%', willChange: 'transform, opacity' }}
                className="absolute aspect-square flex flex-col justify-between rounded-[3px] border border-[#111212]/12 bg-white p-2 sm:p-2.5 shadow-[0_18px_36px_-18px_rgba(17,18,18,0.30)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#36C5F0]"
              >
                <div className="flex-1 w-full overflow-hidden bg-white flex items-center justify-center">
                  {note.doodleUrl ? (
                    <SkeletonImg
                      src={note.doodleUrl}
                      alt={`Doodle by ${note.name}`}
                      draggable={false}
                      className="h-full w-full object-contain pointer-events-none"
                    />
                  ) : (
                    <span className="font-hand text-[16px] text-[#111212] px-1 line-clamp-3">
                      {note.message}
                    </span>
                  )}
                </div>
                <div className="pt-1 border-t border-[#111212]/10 flex items-center justify-between gap-1.5 w-full text-left font-mono uppercase">
                  <span className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.02em] text-[#111212] truncate">
                    {note.name}
                  </span>
                  <span className="text-[8.5px] sm:text-[9px] tracking-[0.02em] text-[#767777] shrink-0">
                    {formatShortDate(note.createdAt)}
                  </span>
                </div>
              </button>
            ))}

          {/* Bottom-Left Trigger on ALL Devices (Desktop, Tablet & Mobile) */}
          <div className="absolute left-3 bottom-3 sm:left-5 sm:bottom-5 z-[1500]">
            <RuriPrimaryButton
              launcher
              label="LEAVE A DOODLE"
              onClick={openComposer}
            />
          </div>
        </div>
      </SelectionBox>

      {/* Doodle Composer Modal (Desktop, Tablet & Mobile) with Post-Submit Thanks Screen */}
      {composerOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={closeComposer}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] border-2 border-[#111212] bg-white p-5 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111212]/15">
                <span className="font-mono text-[12px] font-semibold uppercase text-[#111212]">
                  {submittedThanks ? 'PINNED TO THE WALL' : 'SKETCH A MARK'}
                </span>
                <button
                  type="button"
                  onClick={closeComposer}
                  aria-label="Close doodle creator"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#111212] bg-white text-[#111212] hover:bg-[#111212] hover:text-white"
                >
                  <X size={15} weight="bold" />
                </button>
              </div>

              {submittedThanks ? (
                <div className="py-6 text-center flex flex-col items-center">
                  <p className="font-hand text-[40px] leading-none text-[#111212]">
                    Thank you!
                  </p>
                  <p className="mt-3 max-w-[300px] font-editorial text-[16px] leading-[1.5] text-[#454747]">
                    Thanks for leaving your doodle on The Wall — your Polaroid is now orbiting live.
                  </p>
                  <div className="mt-7 w-full">
                    <RuriPrimaryButton
                      type="button"
                      label="BACK TO THE WALL"
                      onClick={closeComposer}
                      className="w-full"
                    />
                  </div>
                </div>
              ) : (
                <DoodleComposerForm
                  canvasRef={canvasRef}
                  hasDrawn={strokeCount > 0}
                  strokeCount={strokeCount}
                  penColor={penColor}
                  setPenColor={setPenColor}
                  brushSize={brushSize}
                  setBrushSize={setBrushSize}
                  isEraser={isEraser}
                  setIsEraser={setIsEraser}
                  cursorInfo={cursorInfo}
                  setCursorInfo={setCursorInfo}
                  handlePointerDown={handlePointerDown}
                  handlePointerMove={handlePointerMove}
                  finishStroke={finishStroke}
                  handleUndo={handleUndo}
                  handleClear={handleClear}
                  visitorName={visitorName}
                  setVisitorName={setVisitorName}
                  message={message}
                  setMessage={setMessage}
                  honeypot={honeypot}
                  setHoneypot={setHoneypot}
                  handleSubmit={handleSubmit}
                  submitting={submitting}
                  errorMsg={errorMsg}
                />
              )}
            </div>
          </div>,
          document.body
        )}

      {/* Square Polaroid Inspection Modal Portaled at Root Stacking Context */}
      {selectedNote &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedNote(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[380px] border-2 border-[#111212] bg-white p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedNote(null)}
                aria-label="Close note preview"
                className="absolute right-3.5 top-3.5 z-10 inline-flex h-8 w-8 items-center justify-center border border-[#111212] bg-[#111212] text-white hover:bg-[#36C5F0] hover:text-[#111212]"
              >
                <X size={15} weight="bold" />
              </button>

              <span className="font-mono text-[10px] uppercase text-[#767777]">
                {formatFullDate(selectedNote.createdAt)}
              </span>

              {selectedNote.doodleUrl && (
                <div className="mt-3 aspect-square w-full border border-[#111212]/15 bg-white flex items-center justify-center overflow-hidden">
                  <SkeletonImg
                    src={selectedNote.doodleUrl}
                    alt={`Doodle by ${selectedNote.name}`}
                    className="h-full w-full object-contain p-3"
                  />
                </div>
              )}

              {selectedNote.message && (
                <p className="mt-4 font-editorial text-[16px] leading-[1.5] text-[#111212]">
                  {selectedNote.message}
                </p>
              )}

              <p className="mt-3 pt-3 border-t border-[#111212]/15 font-mono text-[11px] font-semibold uppercase text-[#111212]">
                — {selectedNote.name}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
