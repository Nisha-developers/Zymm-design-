import React from 'react';

function BrandLogo({ mark, name }) {
  if (mark === 'bybit') {
    return (
      <span className="text-xl font-bold tracking-[0.16em] text-white sm:text-2xl">
        BYB
        <span className="relative inline-block">
          I
          <span className="absolute -top-1 left-1/2 h-2 w-0.5 -translate-x-1/2 bg-white" />
        </span>
        T
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 text-base font-semibold tracking-[0.18em] text-white sm:text-lg">
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 2.5 15.2 5.7 12 8.9 8.8 5.7 12 2.5Zm-6.3 6.3 3.2 3.2-3.2 3.2L2.5 12l3.2-3.2Zm12.6 0L21.5 12l-3.2 3.2-3.2-3.2 3.2-3.2ZM12 15.1l3.2 3.2-3.2 3.2-3.2-3.2 3.2-3.2Zm0-5.2 2.1 2.1-2.1 2.1-2.1-2.1L12 9.9Z" />
      </svg>
      <span>{name}</span>
    </span>
  );
}

export default function EarningInfoCard({ venue, className = '' }) {
  return (
    <article
      className={`flex h-[460px] flex-col justify-between rounded-[24px] border border-white/[0.1] bg-[#0b0e14] p-7 sm:h-[500px] sm:p-9 lg:h-[520px] lg:p-10 ${className}`}
    >
      <div>
        <BrandLogo mark={venue.brandMark} name={venue.name} />
        <p className="mt-7 max-w-[27ch] text-[15px] leading-[1.65] text-slate-300/90 sm:text-base">
          {venue.description}
        </p>
      </div>

      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
          TVL
        </div>
        <div className="mt-1.5 text-4xl font-normal tracking-tight text-slate-100 sm:text-[42px]">
          {venue.tvl}
        </div>

        <a
          href={venue.href}
          className="mt-7 inline-flex items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-[#444d63] to-[#272d3d] px-6 py-3 text-sm font-medium text-white shadow-inner transition hover:brightness-110"
        >
          {venue.ctaLabel}
        </a>
      </div>
    </article>
  );
}