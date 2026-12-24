import React from 'react';
import HighlightCard from './HighlightCard';
import { HIGHLIGHTS } from '../../data/highlightsData';
export default function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#06070b] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="bg-gradient-to-br from-slate-300 via-slate-100 to-[#b8cae6] bg-clip-text text-3xl font-normal tracking-tight text-transparent sm:text-4xl lg:text-[46px]">
            Ethena Highlights
          </h2>

          <a
            href="#articles"
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-[#3d4559] to-[#232938] px-6 py-2.5 text-sm font-medium text-white shadow-inner transition hover:brightness-110"
          >
            All Articles
          </a>
        </div>

        {/* Mobile & Tablet (< lg): Horizontal scroll-snap track */}
        <div className="mt-9 -mx-5 flex gap-5 overflow-x-auto px-5 pb-3 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:hidden">
          {HIGHLIGHTS.map((item) => (
            <HighlightCard
              key={item.id}
              item={item}
              className="w-[86%] shrink-0 snap-start sm:w-[62%]"
            />
          ))}
        </div>

        {/* Desktop (lg+): 3-column grid */}
        <div className="mt-10 hidden grid-cols-3 gap-6 lg:grid">
          {HIGHLIGHTS.map((item) => (
            <HighlightCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}