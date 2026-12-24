import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import EarningInfoCard from './EarningInfoCard';
import EarningShowcaseCard from './EarningShowcaseCard';
import { EARNING_TABS,EARNING_VENUES } from '../../data/earningVenues';

export default function EarningSection() {
  const [activeTab, setActiveTab] = useState('exchanges');
  const venues = EARNING_VENUES[activeTab] || EARNING_VENUES.exchanges;
  const leadVenue = venues[0];
  const trailingVenues = venues.slice(1);

  return (
    <section
      id="earning-venues"
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#06070b] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center gap-7 text-base sm:text-lg">
          {EARNING_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-1.5 transition ${
                  isActive
                    ? 'border-b border-white font-medium text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile (< md): Tall peeking cards + inert < / > buttons */}
      <div className="mt-7 px-4 md:hidden">
        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {venues.map((venue, index) => (
            <EarningInfoCard
              key={venue.id}
              venue={venue}
              className={
                index === 0
                  ? 'w-[86%] shrink-0'
                  : 'w-[54%] shrink-0 opacity-90'
              }
            />
          ))}
        </div>

        <div className="mt-7 flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/30 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/30 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tablet & Desktop (md+): Full-bleed right peek matching the reference */}
      <div className="mt-7 hidden md:block">
        <div className="flex gap-6 overflow-hidden pl-4 sm:pl-6 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          <EarningInfoCard
            venue={leadVenue}
            className="w-[340px] shrink-0 lg:w-[375px]"
          />
          <EarningShowcaseCard
            venue={leadVenue}
            className="w-[560px] shrink-0 lg:w-[700px]"
          />
          {trailingVenues.map((venue) => (
            <EarningInfoCard
              key={venue.id}
              venue={venue}
              className="w-[340px] shrink-0 lg:w-[375px]"
            />
          ))}
        </div>

        <div className="mx-auto mt-7 flex max-w-6xl items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            aria-label="Previous"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-400 transition hover:border-white/30 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-400 transition hover:border-white/30 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}