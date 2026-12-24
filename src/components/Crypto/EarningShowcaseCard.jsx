import React from 'react';

const TONE_STYLES = {
  gold: {
    bg: 'radial-gradient(ellipse at 65% 58%, rgba(235, 178, 38, 0.42) 0%, rgba(145, 98, 12, 0.24) 42%, #07080c 82%)',
    rim: 'from-[#fae082] via-[#c6911c] to-[#3b2905]',
    face: 'from-[#ebb936] via-[#9e7110] to-[#352404]',
  },
  amber: {
    bg: 'radial-gradient(ellipse at 65% 58%, rgba(217, 119, 6, 0.36) 0%, rgba(120, 53, 15, 0.2) 45%, #07080c 82%)',
    rim: 'from-amber-200 via-amber-600 to-stone-950',
    face: 'from-amber-400 via-amber-700 to-stone-950',
  },
  slate: {
    bg: 'radial-gradient(ellipse at 65% 58%, rgba(165, 188, 224, 0.28) 0%, rgba(55, 68, 92, 0.16) 45%, #07080c 82%)',
    rim: 'from-slate-200 via-slate-500 to-slate-950',
    face: 'from-slate-300 via-slate-600 to-slate-950',
  },
  blue: {
    bg: 'radial-gradient(ellipse at 65% 58%, rgba(120, 156, 220, 0.3) 0%, rgba(36, 56, 92, 0.18) 45%, #07080c 82%)',
    rim: 'from-blue-200 via-slate-500 to-slate-950',
    face: 'from-blue-300 via-slate-600 to-slate-950',
  },
  emerald: {
    bg: 'radial-gradient(ellipse at 65% 58%, rgba(52, 211, 153, 0.24) 0%, rgba(16, 78, 69, 0.16) 45%, #07080c 82%)',
    rim: 'from-emerald-200 via-teal-600 to-slate-950',
    face: 'from-emerald-300 via-teal-700 to-slate-950',
  },
};

export default function EarningShowcaseCard({ venue, className = '' }) {
  const palette = TONE_STYLES[venue.showcaseTone] || TONE_STYLES.gold;

  return (
    <div
      className={`relative flex h-[460px] items-center justify-center overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#07080c] sm:h-[500px] lg:h-[520px] ${className}`}
      style={{ background: palette.bg }}
    >
      {/* Oversized angled 3D coin filling the panel */}
      <div
        className={`relative flex h-[390px] w-[390px] -rotate-[32deg] items-center justify-center rounded-full bg-gradient-to-br ${palette.rim} p-5 shadow-[0_30px_90px_rgba(0,0,0,0.92)] sm:h-[440px] sm:w-[440px] lg:h-[470px] lg:w-[470px]`}
      >
        <div
          className={`flex h-full w-full items-center justify-center rounded-full border-4 border-black/30 bg-gradient-to-tl ${palette.face} shadow-[inset_0_0_40px_rgba(0,0,0,0.55)]`}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-40 w-40 fill-[#1a1305]/90 sm:h-48 sm:w-48"
            aria-hidden="true"
          >
            <rect x="24" y="20" width="18" height="18" rx="2" />
            <rect x="78" y="20" width="18" height="18" rx="2" />
            <rect x="24" y="82" width="18" height="18" rx="2" />
            <rect x="78" y="82" width="18" height="18" rx="2" />
            <path d="M48 26h24v18H48zM48 76h24v18H48zM30 48h18v24H30zM72 48h18v24H72zM51 51h18v18H51z" />
          </svg>
        </div>
      </div>
    </div>
  );
}