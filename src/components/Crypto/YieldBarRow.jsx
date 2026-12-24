import React from 'react';

export default function YieldBarRow({ item, isVisible = true, delay = 0 }) {
  const { label, value, percent, featured, segments } = item;

  return (
    <div
      className={`${featured ? 'pb-4' : 'pt-2'} transition-all duration-700 ease-out`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(14px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Label Row */}
      <div className="flex items-center gap-2.5">
        {featured && (
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300/80 bg-white/[0.04] text-xs font-semibold text-slate-100"
            aria-hidden="true"
          >
            $
          </span>
        )}
        <span
          className={
            featured
              ? 'text-base font-medium text-slate-100 sm:text-lg'
              : 'text-sm font-normal text-slate-400'
          }
        >
          {label}
        </span>
      </div>

      {/* Percentage */}
      <div
        className={
          featured
            ? 'mt-2.5 text-3xl font-normal tracking-tight text-white sm:text-4xl'
            : 'mt-2 text-2xl font-light tracking-tight text-slate-200 sm:text-[28px]'
        }
      >
        {value}
      </div>

      {/* Bar */}
      {featured ? (
        <div className="relative mt-3.5 h-6 w-full overflow-hidden rounded-md bg-white/[0.04] sm:h-7">
          {/* Exact original segments expanding smoothly from left on load */}
          <div
            className="flex h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformOrigin: 'left center',
              transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
              transitionDelay: `${delay + 120}ms`,
            }}
          >
            {segments?.map((seg, idx) => (
              <div
                key={idx}
                style={{ width: seg.width }}
                className={`h-full ${seg.className} ${
                  idx > 0 ? 'border-l border-[#06070b]/35' : ''
                }`}
              />
            ))}
          </div>

          {/* Infinite start-to-end sweep overlay */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 hg-infinite-sweep"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)',
            }}
          />
        </div>
      ) : (
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-transparent">
          <div
            style={{
              width: isVisible ? `${percent}%` : '0%',
              transitionDelay: `${delay + 120}ms`,
            }}
            className="h-full rounded-full bg-[#1a202c] transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>
      )}
    </div>
  );
}