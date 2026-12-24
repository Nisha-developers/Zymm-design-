import React from 'react';

function EthenaMark() {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#171b24] to-[#0b0e14] shadow-[0_0_40px_rgba(145,170,215,0.12)] sm:h-[72px] sm:w-[72px]">
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 text-slate-100 sm:h-8 sm:w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 5.5H9.5L4.5 12l5 6.5H16" />
        <path d="M16 5.5l-5.5 6.5 5.5 6.5" />
      </svg>
    </div>
  );
}

export default function SavingsHero() {
  return (
    <section
      id="cta"
      className="relative z-10 w-full bg-[#06070b] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-6">
        {/* Circular Logo Badge */}
        <EthenaMark />

        {/* Heading (single line on desktop, wraps cleanly on mobile) */}
        <h2 className="mt-7 bg-gradient-to-r from-slate-400 via-white to-[#b8cae6] bg-clip-text text-3xl font-normal leading-[1.18] tracking-tight text-transparent sm:mt-8 sm:text-5xl lg:text-[54px]">
          Savings technology for the world
        </h2>

        {/* Dual Pill Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10 sm:gap-4">
          <a
            href="#earning-venues"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-[#49526a] to-[#2c3345] px-7 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition hover:brightness-110"
          >
            Earn with USDe
          </a>

          <a
            href="#transparency"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#1e2330] to-[#11141d] px-7 py-3 text-sm font-medium text-slate-100 shadow-inner transition hover:border-white/30 hover:text-white"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}