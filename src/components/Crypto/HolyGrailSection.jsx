import React, { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import YieldBarRow from './YieldBarRow';
import { YIELD_BENCHMARKS } from '../../data/yieldComparison';

export default function HolyGrailSection() {
  const [showNote, setShowNote] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const [featured, ...benchmarks] = YIELD_BENCHMARKS;
  const footnoteText =
    'sUSDe APY data is an average from January 1st 2024 to the present which is based upon weekly data reported by Ethena which assumes no net stake/unstake activity during reward vesting periods.';

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="holy-grail"
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#121721] px-6 py-24 sm:py-28 lg:py-36"
    >
      <style>{`
        @keyframes hgInfiniteSweep {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(320%);
          }
        }
        .hg-infinite-sweep {
          animation: hgInfiniteSweep 2.6s linear infinite;
          will-change: transform;
        }
      `}</style>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Left Column: Editorial Copy */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <h2 className="bg-gradient-to-br from-slate-400 via-slate-200 to-[#b8cae6] bg-clip-text text-4xl font-normal leading-[1.1] tracking-tight text-transparent sm:text-5xl lg:text-[54px]">
            The Holy Grail:
            <br />
            Internet Money
          </h2>

          <p className="mt-6 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
            Global instant access to a reward accruing asset.
          </p>

          {/* Desktop Footnote */}
          <div className="mt-10 hidden max-w-sm text-xs leading-relaxed text-slate-500 lg:block">
            <p>
              {footnoteText}{' '}
              <button
                type="button"
                onClick={() => setShowNote((prev) => !prev)}
                className="ml-1 inline-flex align-middle text-slate-400 transition hover:text-slate-200"
                aria-label="Methodology details"
              >
                <Info className="h-3.5 w-3.5" />
              </button>
            </p>
            {showNote && (
              <p className="mt-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[11px] text-slate-400">
                Historical averages are informational and do not guarantee future sUSDe APY.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Yield Comparison Bars */}
        <div className="flex flex-col gap-7 lg:col-span-7 lg:pl-8">
          <YieldBarRow item={featured} isVisible={isVisible} delay={0} />

          <div className="flex flex-col gap-7">
            {benchmarks.map((item, idx) => (
              <YieldBarRow
                key={item.id}
                item={item}
                isVisible={isVisible}
                delay={(idx + 1) * 160}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}