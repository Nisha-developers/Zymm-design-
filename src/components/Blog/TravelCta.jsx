import { useState } from "react";

const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "South Africa", "United States", "United Kingdom", "India"];

const SearchIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const PassportIcon = () => (
  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
    <path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm6 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM8 17h8v1.5H8V17Z" />
  </svg>
);

export default function TravelCta() {
  const [country, setCountry] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country) return;
    // hook up navigation / search here
    console.log("Find e-visa for:", country);
  };

  return (
    <section id="get-visa" className="w-full bg-neutral-900 px-3 pb-6 md:px-6 md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col rounded-[28px] bg-black px-5 pb-5 pt-14 md:flex-row md:items-center md:justify-between md:gap-10 md:rounded-[32px] md:px-14 md:py-14 lg:px-16">
        {/* copy */}
        <div className="text-center md:text-left">
          <h2 className="text-[44px] font-semibold leading-[1.05] tracking-tight text-white md:text-[34px] md:leading-tight lg:text-[38px]">
            Travel without limit
          </h2>
          <p className="mx-auto mt-4 max-w-[210px] text-[13px] leading-relaxed text-neutral-200 md:mx-0 md:mt-3 md:max-w-none md:text-[10px]">
            Find the right visa, apply in seconds and travel safely.
          </p>
        </div>

        {/* form panel */}
        <form
          onSubmit={handleSubmit}
          className="mt-16 flex flex-col gap-2 rounded-2xl bg-neutral-900 p-2 md:mt-0 md:w-[400px] md:shrink-0 md:flex-row md:gap-2 lg:w-[430px]"
        >
          <div className="flex-1 rounded-xl bg-neutral-800 p-3">
            <label htmlFor="passport-country" className="flex items-center gap-1.5 text-[11px] font-semibold text-white md:text-[9px]">
              <PassportIcon />
              Your Passport
            </label>

            <div className="relative mt-2.5">
              <select
                id="passport-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className={`w-full appearance-none rounded-lg bg-neutral-900 px-3 py-2.5 pr-9 text-[11px] outline-none focus-visible:ring-2 focus-visible:ring-white md:py-2 md:text-[9px] ${
                  country ? "text-white" : "text-transparent"
                }`}
              >
                <option value="">Enter your country</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {!country && (
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-neutral-400 md:text-[9px]">
                  <span className="md:hidden">Where are you from?</span>
                  <span className="hidden md:inline">Enter your country</span>
                </span>
              )}
              <span className="pointer-events-none absolute right-2 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-white">
                <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-white py-4 text-sm font-semibold text-black transition hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:w-28 md:flex-col md:gap-3 md:py-0 md:text-[10px]"
          >
            <span className="order-2 md:order-1">Find e-visa</span>
            <SearchIcon className="order-1 h-4 w-4 md:order-2 md:h-6 md:w-6" />
          </button>
        </form>
      </div>
    </section>
  );
}