import { useEffect, useRef, useState } from 'react';
import { ImageBroken } from '@phosphor-icons/react';

/**
 * Boxy wireframe shimmer block styled for the portfolio grid system
 */
export function SkeletonBlock({ className = '', bordered = true }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-[#E5E7EB]/75 ${
        bordered ? 'border-2 border-[#111212]/15' : ''
      } ${className}`}
    />
  );
}

/**
 * Drop-in progressive <img> with a crisp boxy Skeleton UI while loading
 * and a structured fallback placeholder if the network request fails.
 */
export function SkeletonImg({
  src,
  alt,
  className = '',
  wrapperClassName = 'relative h-full w-full',
  skeletonClassName = '',
  onLoad,
  onError,
  ...rest
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <span className={`block overflow-hidden ${wrapperClassName}`}>
      {!loaded && !errored && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 z-10 flex flex-col justify-between bg-[#F1F2F3] p-4 animate-pulse ${skeletonClassName}`}
        >
          <span className="flex items-center justify-between gap-2">
            <span className="h-3 w-20 bg-[#D3D5D9]" />
            <span className="h-4 w-4 bg-[#D3D5D9]" />
          </span>
          <span className="mx-auto my-auto h-1/2 w-2/3 border-2 border-dashed border-[#111212]/15 bg-white/70" />
          <span className="h-3 w-1/2 bg-[#D3D5D9]" />
        </span>
      )}

      {errored ? (
        <span
          role="img"
          aria-label={alt || 'Image failed to load'}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#F1F2F3] p-4 text-center text-[#767777]"
        >
          <ImageBroken size={26} weight="duotone" />
          <span className="font-mono text-[10px] uppercase tracking-tight">
            VISUAL UNAVAILABLE
          </span>
        </span>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={(e) => {
            setLoaded(true);
            onLoad?.(e);
          }}
          onError={(e) => {
            setErrored(true);
            onError?.(e);
          }}
          className={`${className} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          {...rest}
        />
      )}
    </span>
  );
}

/**
 * Full-page boxy Skeleton UI rendered by React Suspense / route fallback during slow screen loads
 */
export function PageSkeletonFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading screen content"
      className="min-h-screen bg-white text-[#111212] nudge-grid-canvas"
    >
      {/* Top Header Skeleton */}
      <div className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <SkeletonBlock className="h-6 w-14" bordered={false} />
            <div className="hidden lg:flex gap-2">
              <SkeletonBlock className="h-7 w-20" bordered={false} />
              <SkeletonBlock className="h-7 w-20" bordered={false} />
              <SkeletonBlock className="h-7 w-28" bordered={false} />
              <SkeletonBlock className="h-7 w-24" bordered={false} />
            </div>
          </div>
          <SkeletonBlock className="h-9 w-36 border-2 border-[#111212]/20" bordered={false} />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 md:px-10 pt-14 pb-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <SkeletonBlock className="h-4 w-48" bordered={false} />
            <SkeletonBlock className="h-20 w-4/5" />
            <SkeletonBlock className="h-8 w-3/4" bordered={false} />
            <div className="space-y-2.5 pt-2">
              <SkeletonBlock className="h-4 w-full" bordered={false} />
              <SkeletonBlock className="h-4 w-5/6" bordered={false} />
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-28 border-2 border-[#111212]/20 bg-[#F1F2F3] p-4 animate-pulse shadow-[4px_4px_0_0_rgba(17,18,18,0.12)]"
              >
                <div className="h-3 w-14 bg-[#D3D5D9]" />
                <div className="mt-4 h-5 w-4/5 bg-[#D3D5D9]" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#111212]/10">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 border-2 border-[#111212]/20 bg-white p-6 animate-pulse shadow-[4px_4px_0_0_rgba(17,18,18,0.12)] space-y-3"
            >
              <div className="h-5 w-28 bg-[#E5E7EB]" />
              <div className="h-4 w-full bg-[#F1F2F3]" />
              <div className="h-4 w-4/5 bg-[#F1F2F3]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Post-projects Landing Page Skeleton UI shown while below-the-fold images preload
 */
export function HomeSectionSkeleton({ progress = 0 }) {
  return (
    <section
      aria-busy="true"
      aria-label="Loading experience and visual galleries"
      className="mx-auto max-w-[1260px] px-4 py-14 md:px-8 space-y-12"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="inline-flex items-center gap-2.5 border-2 border-[#111212] bg-[#A4E5F8] px-4 py-2 font-mono text-[12px] font-semibold uppercase tracking-tight text-[#111212] shadow-[3px_3px_0_0_#111212]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#111212] animate-pulse" />
          <span>LOADING EXPERIENCE &amp; GALLERIES · {progress}%</span>
        </div>
        <SkeletonBlock className="mt-3 h-16 w-72 sm:w-96" />
      </div>

      {/* Experience Board Skeleton */}
      <div className="border-2 border-[#111212]/25 bg-white p-6 sm:p-10 shadow-[4px_4px_0_0_rgba(17,18,18,0.1)] animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-24 border-2 border-[#111212]/15 bg-[#F1F2F3] p-4" />
            ))}
          </div>
          <div className="lg:col-span-7 h-72 border-2 border-[#111212]/15 bg-[#F8F9FA] p-6 space-y-4">
            <div className="h-6 w-48 bg-[#E5E7EB]" />
            <div className="h-4 w-full bg-[#E5E7EB]" />
            <div className="h-4 w-5/6 bg-[#E5E7EB]" />
            <div className="h-4 w-2/3 bg-[#E5E7EB]" />
          </div>
        </div>
      </div>
    </section>
  );
}
