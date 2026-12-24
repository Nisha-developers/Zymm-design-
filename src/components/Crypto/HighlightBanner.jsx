import React from 'react';

export default function HighlightBanner({ type }) {
  if (type === 'binance') {
    return (
      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#06070b] sm:h-64">
        <div
          className="pointer-events-none absolute -left-24 -top-16 h-80 w-80 rounded-full border-[18px] border-amber-400/20 blur-[1px]"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(212, 162, 42, 0.24), transparent 70%)',
          }}
        />
        <div
          className="pointer-events-none absolute -left-10 top-10 h-72 w-72 rounded-full border border-amber-300/25"
        />
        <span className="relative z-10 inline-flex items-center gap-2.5 text-lg font-semibold tracking-[0.18em] text-white sm:text-xl">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M12 2.5 15.2 5.7 12 8.9 8.8 5.7 12 2.5Zm-6.3 6.3 3.2 3.2-3.2 3.2L2.5 12l3.2-3.2Zm12.6 0L21.5 12l-3.2 3.2-3.2-3.2 3.2-3.2ZM12 15.1l3.2 3.2-3.2 3.2-3.2-3.2 3.2-3.2Zm0-5.2 2.1 2.1-2.1 2.1-2.1-2.1L12 9.9Z" />
          </svg>
          BINANCE
        </span>
      </div>
    );
  }

  if (type === 'aave') {
    return (
      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#06070b] sm:h-64">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-indigo-300/25"
          style={{
            background:
              'radial-gradient(circle at 70% 30%, rgba(139, 152, 214, 0.25), transparent 72%)',
          }}
        />
        <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border border-purple-200/15" />
        <span className="relative z-10 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          <span className="mr-1.5 inline-block -translate-y-0.5 text-lg font-bold">⌒</span>
          aave
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#06070b] sm:h-64">
      <div
        className="pointer-events-none absolute -left-28 -bottom-24 h-72 w-72 rounded-full border border-slate-300/15"
        style={{
          background:
            'radial-gradient(circle at 30% 70%, rgba(148, 172, 208, 0.16), transparent 72%)',
        }}
      />
      <div className="pointer-events-none absolute -right-20 -bottom-28 h-80 w-80 rounded-full border border-slate-300/15" />
      <span className="relative z-10 text-xl font-medium tracking-tight text-white sm:text-2xl">
        Ethena<span className="text-[#9fb6d8]">Pay</span>
      </span>
    </div>
  );
}