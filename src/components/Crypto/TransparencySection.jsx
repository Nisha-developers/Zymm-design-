import React, { useState } from 'react';
import { Info } from 'lucide-react';
import TransparencyCard from './TransparencyCard';
import {
  TRANSPARENCY_CARDS,
  TRANSPARENCY_METRICS,
} from '../../data/transparencyData';

export default function TransparencySection() {
  const [activeTooltip, setActiveTooltip] = useState(null);

  return (
    <section
      id="transparency"
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#06070b] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Section Heading */}
        <h2 className="bg-gradient-to-b from-white via-slate-100 to-[#b8cae6] bg-clip-text text-center text-3xl font-normal tracking-tight text-transparent sm:text-5xl lg:text-[56px]">
          Unparalleled Transparency
        </h2>

        {/* Metrics Row: Stacked (mobile), 2+1 centered (tablet), 3-col (desktop) */}
        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap items-start justify-center gap-y-10 sm:mt-14">
          {TRANSPARENCY_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`relative flex w-full flex-col items-center text-center md:w-1/2 lg:w-1/3 ${
                idx === 2 ? 'md:mt-2 lg:mt-0' : ''
              }`}
            >
              <span className="text-xs font-medium tracking-wide text-slate-400">
                {metric.label}
              </span>

              <div className="mt-1.5 flex items-center gap-2">
                <span className="bg-gradient-to-b from-white via-slate-100 to-[#b8cae6] bg-clip-text text-4xl font-normal tracking-tight text-transparent sm:text-[42px]">
                  {metric.value}
                </span>

                {metric.tooltip && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTooltip((prev) =>
                        prev === metric.id ? null : metric.id
                      )
                    }
                    aria-label={`More info about ${metric.label}`}
                    className="text-slate-500 transition hover:text-slate-200"
                  >
                    <Info className="h-4 w-4" />
                  </button>
                )}
              </div>

              {activeTooltip === metric.id && metric.tooltip && (
                <div className="mt-2.5 max-w-xs rounded-lg border border-white/10 bg-[#0d111a] px-3 py-2 text-xs text-slate-300">
                  {metric.tooltip}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Cards Grid: 1-col (mobile), 2-col with centered 3rd (tablet), 3-col (desktop) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {TRANSPARENCY_CARDS.map((card, idx) => (
            <div
              key={card.id}
              className={
                idx === 2 ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:w-full' : ''
              }
            >
              <TransparencyCard card={card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}