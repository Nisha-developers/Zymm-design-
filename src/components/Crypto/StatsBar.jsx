import React, { useEffect, useState } from 'react';

const START_REWARDS = 834292243;
const INCREMENT = 4;
const INTERVAL_MS = 3000;

function RollingNumber({ previousValue, value, animating }) {
  const prevDigits = String(previousValue);
  const currentDigits = String(value);
  const digitCount = Math.max(prevDigits.length, currentDigits.length);
  const alignedPrev = prevDigits.padStart(digitCount, ' ');
  const alignedCurrent = currentDigits.padStart(digitCount, ' ');

  return (
    <span
      aria-label={value.toLocaleString('en-US')}
      className="inline-flex items-center tabular-nums"
    >
      <span aria-hidden="true" className="inline-flex items-center">
        {Array.from({ length: digitCount }, (_, index) => {
          const place = digitCount - index - 1;
          const previousDigit = alignedPrev[index];
          const currentDigit = alignedCurrent[index];
          const changed = animating && previousDigit !== currentDigit;

          return (
            <React.Fragment key={place}>
              {index > 0 && (digitCount - index) % 3 === 0 && (
                <span className="w-[0.3em] shrink-0 text-center">,</span>
              )}
              <span className="relative inline-flex h-[1.2em] w-[0.62em] shrink-0 items-center justify-center overflow-hidden">
                {changed && (
                  <span
                    aria-hidden="true"
                    className="animate-ticker-out absolute inset-0 flex items-center justify-center"
                  >
                    {previousDigit}
                  </span>
                )}
                <span
                  className={
                    changed
                      ? 'animate-ticker-in flex items-center justify-center'
                      : 'flex items-center justify-center'
                  }
                >
                  {currentDigit}
                </span>
              </span>
            </React.Fragment>
          );
        })}
      </span>
    </span>
  );
}

export default function StatsBar() {
  const [rewards, setRewards] = useState({
    previousValue: START_REWARDS,
    value: START_REWARDS,
    animating: false,
  });

  useEffect(() => {
    let animationTimeout;
    const interval = setInterval(() => {
      setRewards((previous) => ({
        previousValue: previous.value,
        value: previous.value + INCREMENT,
        animating: true,
      }));

      clearTimeout(animationTimeout);
      animationTimeout = setTimeout(() => {
        setRewards((previous) => ({ ...previous, animating: false }));
      }, 520);
    }, INTERVAL_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(animationTimeout);
    };
  }, []);

  return (
    <section className="relative z-10 mx-auto mt-20 w-full max-w-6xl px-6 pb-14 sm:mt-24 lg:mt-28">
      {/* Scoped keyframes for the upward exit & bottom entry */}
      <style>{`
        @keyframes tickerOutUp {
          0% {
            transform: translateY(0%);
            opacity: 1;
          }
          100% {
            transform: translateY(-100%);
            opacity: 0;
          }
        }
        @keyframes tickerInUp {
          0% {
            transform: translateY(100%);
            opacity: 0;
          }
          100% {
            transform: translateY(0%);
            opacity: 1;
          }
        }
        .animate-ticker-out {
          animation: tickerOutUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-ticker-in {
          animation: tickerInUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      <div className="grid grid-cols-2 items-end gap-y-10 text-center lg:grid-cols-3 lg:gap-y-0">
        {/* Total Rewards Distributed (First on Mobile/Tablet, Center on Desktop) */}
        <div className="col-span-2 flex flex-col items-center lg:order-2 lg:col-span-1">
          <span className="text-xs font-medium tracking-wide text-slate-400">
            Total Rewards Distributed
          </span>
          <span className="mt-1.5 inline-flex items-center text-3xl font-light tracking-tight text-slate-100 sm:text-4xl lg:text-[40px]">
            <span className="mr-0.5 text-slate-400">$</span>
            <RollingNumber
              previousValue={rewards.previousValue}
              value={rewards.value}
              animating={rewards.animating}
            />
          </span>
        </div>

        {/* Avg sUSDe APY (Bottom-left on Mobile/Tablet, Left on Desktop) */}
        <div className="flex flex-col items-center lg:order-1">
          <span className="text-xs font-medium tracking-wide text-slate-400">
            Avg sUSDe APY
          </span>
          <span className="mt-1.5 text-2xl font-light tracking-tight text-slate-100 sm:text-3xl lg:text-[34px]">
            10.0%
          </span>
        </div>

        {/* Total Supply (Bottom-right on Mobile/Tablet, Right on Desktop) */}
        <div className="flex flex-col items-center lg:order-3">
          <span className="text-xs font-medium tracking-wide text-slate-400">
            Total Supply
          </span>
          <span className="mt-1.5 text-2xl font-light tracking-tight text-slate-100 sm:text-3xl lg:text-[34px]">
            $5.3B
          </span>
        </div>
      </div>
    </section>
  );
}