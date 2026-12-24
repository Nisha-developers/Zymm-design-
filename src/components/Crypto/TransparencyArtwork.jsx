import React from 'react';

function BackingGaugeArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#07090f]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(165, 190, 230, 0.22) 0%, rgba(15, 21, 34, 0.4) 48%, #07090f 78%)',
        }}
      />

      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-white/10 bg-[#0b0f18] shadow-[inset_0_0_32px_rgba(0,0,0,0.9)]">
        {/* Segmented conic slices */}
        <div
          className="h-36 w-36 rounded-full opacity-80"
          style={{
            background:
              'conic-gradient(from -45deg, rgba(188,208,242,0.35) 0deg 85deg, rgba(16,22,34,0.92) 85deg 92deg, rgba(120,145,185,0.25) 92deg 185deg, rgba(16,22,34,0.92) 185deg 192deg, rgba(80,102,140,0.22) 192deg 290deg, rgba(16,22,34,0.92) 290deg 360deg)',
          }}
        />
        <div className="absolute h-24 w-24 rounded-full border border-white/15 bg-[#080b12]" />
        <div className="absolute flex h-14 w-14 items-center justify-center rounded-full border border-slate-300/45 bg-[#0e131e] text-xl font-medium text-slate-100 shadow-[0_0_24px_rgba(165,190,230,0.25)]">
          $
        </div>
      </div>
    </div>
  );
}

function AuditOrbitArtwork() {
  const checks = [
    'top-3 left-6',
    'top-3 right-6',
    'bottom-4 left-7',
    'bottom-4 right-7',
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#07090f]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 60%, rgba(145, 172, 214, 0.2) 0%, #07090f 72%)',
        }}
      />

      {/* Elliptical orbital rings */}
      <div className="relative flex h-40 w-60 items-center justify-center">
        <div className="h-24 w-56 rounded-full border border-slate-300/25" />
        <div className="absolute h-32 w-44 rounded-full border border-slate-300/15" />

        {/* Center cylinder badge */}
        <div className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-b from-[#1e2636] to-[#0a0d14] shadow-[0_12px_32px_rgba(0,0,0,0.8)]">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-slate-100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path d="M16 6H8l-4 6 4 6h8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 6l-5 6 5 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Checkmark nodes */}
        {checks.map((pos, i) => (
          <div
            key={i}
            className={`absolute ${pos} flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/40 bg-gradient-to-b from-slate-300/30 to-slate-900/90 text-xs font-semibold text-white shadow-md`}
          >
            ✓
          </div>
        ))}
      </div>
    </div>
  );
}

function ProofOfReservesArtwork() {
  const cubes = [
    { left: 'left-[14%]', top: 'top-[42%]', glyph: '⋉' },
    { left: 'left-[28%]', top: 'top-[18%]', glyph: '◎' },
    { left: 'left-[48%]', top: 'top-[8%]', glyph: '⬡' },
    { left: 'left-[67%]', top: 'top-[22%]', glyph: '◔' },
    { left: 'left-[38%]', top: 'top-[58%]', glyph: '❖' },
    { left: 'left-[55%]', top: 'top-[45%]', glyph: '◈' },
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#07090f]">
      {/* Subtle isometric grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(160,182,218,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(160,182,218,0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          transform: 'perspective(420px) rotateX(48deg) scale(1.25)',
        }}
      />

      {/* Floating glass cubes */}
      <div className="relative h-48 w-72">
        {cubes.map((cube, idx) => (
          <div
            key={idx}
            className={`absolute ${cube.left} ${cube.top} flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200/30 bg-gradient-to-br from-slate-200/25 via-slate-600/20 to-[#0a0d14]/90 text-sm font-semibold text-slate-100 shadow-[0_14px_28px_rgba(0,0,0,0.75)] backdrop-blur-sm`}
          >
            {cube.glyph}
          </div>
        ))}

        <div className="absolute bottom-2 left-3 flex h-7 w-7 items-center justify-center rounded-full border border-slate-300/35 bg-[#121722] text-xs text-slate-200">
          ✓
        </div>
      </div>
    </div>
  );
}

export default function TransparencyArtwork({ type }) {
  if (type === 'gauge') return <BackingGaugeArtwork />;
  if (type === 'audit') return <AuditOrbitArtwork />;
  return <ProofOfReservesArtwork />;
}