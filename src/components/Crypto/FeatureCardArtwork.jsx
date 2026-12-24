import React from 'react';

function ApyArtwork({ headline = '10.5%', sublabel = 'Lifetime Average APY' }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#050609] px-4">
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(130, 152, 190, 0.22) 0%, rgba(5, 6, 9, 0) 70%)',
        }}
      />
      <div className="relative z-10 select-none bg-gradient-to-b from-slate-200 via-slate-400 to-slate-700 bg-clip-text text-5xl font-light tracking-tight text-transparent sm:text-6xl lg:text-7xl">
        {headline}
      </div>
      <div className="relative z-10 mt-2 text-[11px] font-normal tracking-wide text-slate-500 sm:text-xs">
        {sublabel}
      </div>
    </div>
  );
}

function IntegrationsArtwork() {
  const partners = [
    { name: 'Feather', mark: 'feather' },
    { name: 'Octopus', mark: 'octopus' },
    { name: 'Bitcoin', mark: 'btc' },
    { name: 'UP', mark: 'up' },
  ];

  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[#050609]">
      {/* Curved planet-edge horizon */}
      <div
        className="pointer-events-none absolute -left-44 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border-r border-slate-400/35"
        style={{
          background:
            'radial-gradient(circle at 78% 50%, rgba(145, 168, 206, 0.14) 0%, rgba(5, 6, 9, 0.95) 55%, #050609 100%)',
        }}
      />

      {/* Left USDe coin badge */}
      <div className="relative z-10 ml-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-300/40 bg-[#0b0e14] shadow-[0_0_28px_rgba(140,165,205,0.18)] sm:ml-8 sm:h-16 sm:w-16">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-500/40 text-lg font-medium text-slate-100">
          $
        </div>
      </div>

      {/* Right vertical partner stack */}
      <div className="ml-auto flex h-full w-28 flex-col justify-between border-l border-white/[0.06] bg-[#07090e]/90 py-3 sm:w-32">
        {partners.map((p) => (
          <div
            key={p.name}
            className="flex flex-1 items-center justify-center border-b border-white/[0.05] text-slate-200 last:border-b-0"
            title={p.name}
          >
            {p.mark === 'feather' && (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M20 4c-6 0-11 3.5-13.5 9L4 20l3.5-1 2.5-2.5C14.5 15 19 10.5 20 4z" />
              </svg>
            )}
            {p.mark === 'octopus' && (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 5a6 6 0 0 0-6 6v5h2.2v-3.2h1.4V16h1.6v-3.2h1.4V16h1.6v-3.2h1.4V16H18v-5a6 6 0 0 0-6-6z" />
              </svg>
            )}
            {p.mark === 'btc' && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 text-xs font-semibold">
                ₿
              </span>
            )}
            {p.mark === 'up' && (
              <span className="text-sm font-bold italic tracking-tight">UP</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function GlobeArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050609]">
      {/* Subtle orbital rings */}
      <div className="h-56 w-56 rounded-full border border-slate-500/15" />
      <div className="absolute h-44 w-44 rounded-full border border-slate-400/20" />

      {/* Monochrome dotted globe */}
      <div
        className="absolute h-36 w-36 rounded-full shadow-[inset_-14px_-10px_28px_rgba(4,5,8,0.95),0_0_40px_rgba(155,178,215,0.16)]"
        style={{
          backgroundColor: '#1b2230',
          backgroundImage: `
            radial-gradient(circle at 58% 42%, rgba(226, 236, 255, 0.85) 0%, rgba(120, 142, 180, 0.35) 36%, rgba(10, 13, 20, 0.92) 72%),
            radial-gradient(#cbd8ee 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 6px 6px',
        }}
      />
    </div>
  );
}

export default function FeatureCardArtwork({ feature }) {
  if (feature.artwork === 'apy') {
    return <ApyArtwork headline={feature.headline} sublabel={feature.sublabel} />;
  }
  if (feature.artwork === 'integrations') {
    return <IntegrationsArtwork />;
  }
  return <GlobeArtwork />;
}