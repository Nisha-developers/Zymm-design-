import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FeatureCard from './FeatureCard';
import { ISSUER_FEATURES } from '../../data/issuerFeatures';

export default function IssuerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = ISSUER_FEATURES.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="issuer"
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#06070b] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="max-w-xl bg-gradient-to-br from-slate-400 via-slate-200 to-[#b8cae6] bg-clip-text text-3xl font-normal leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-[46px]">
          Work with the fastest
          <br />
          growing digital dollar issuer
        </h2>

        {/* Mobile (< md): Single card + Previous / Next controllers */}
        <div className="mt-10 md:hidden">
          <FeatureCard feature={ISSUER_FEATURES[activeIndex]} />

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous feature card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/30 hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next feature card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/30 hover:text-white active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tablet (md to lg): Horizontal peek row */}
        <div className="mt-10 hidden gap-6 overflow-x-auto pb-2 md:flex lg:hidden">
          {ISSUER_FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              className="w-[46%] shrink-0"
            />
          ))}
        </div>

        {/* Desktop (lg+): 3-column grid */}
        <div className="mt-12 hidden grid-cols-3 gap-7 lg:grid">
          {ISSUER_FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}