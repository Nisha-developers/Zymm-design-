import { useState } from "react";

const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "South Africa", "United States", "United Kingdom", "India"];

const SearchIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const PassportIcon = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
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
    <section id="get-visa" className="w-full bg-neutral-900 px-3 pb-8 md:px-6 md:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col rounded-[28px] bg-black px-5 pb-5 pt-12 md:flex-row md:items-center md:justify-between md:gap-10 md:rounded-[32px] md:px-12 md:py-14 lg:px-16">
        {/* copy */}
        <div className="text-center md:max-w-md md:text-left">
          <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-4xl lg:text-5xl">
            Travel without limit
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-neutral-300 md:mx-0 md:mt-3 md:text-base">
            Find the right visa, apply in seconds and travel safely.
          </p>
        </div>

        {/* form panel */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-2 rounded-2xl bg-neutral-900 p-2 md:mt-0 md:w-full md:max-w-md md:shrink-0 md:flex-row md:items-stretch md:gap-2 lg:max-w-lg"
        >
          <div className="flex-1 rounded-xl bg-neutral-800 p-3 md:p-3.5">
            <label
              htmlFor="passport-country"
              className="flex items-center gap-1.5 text-xs font-semibold text-white md:text-[13px]"
            >
              <PassportIcon />
              Your Passport
            </label>

            <div className="relative mt-2.5">
              <select
                id="passport-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className={`min-h-11 w-full appearance-none rounded-lg bg-neutral-900 px-3 py-2.5 pr-10 text-sm outline-none focus-visible:ring-2 focus-visible:ring-white md:min-h-10 ${
                  country ? "text-white" : "text-neutral-400"
                }`}
              >
                <option value="">Where are you from?</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white">
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-4 py-4 text-sm font-semibold text-black transition hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 md:min-h-0 md:w-32 md:flex-col md:gap-2 md:py-3 md:text-sm"
          >
            <SearchIcon className="h-5 w-5 order-1 md:order-2 md:h-6 md:w-6" />
            <span className="order-2 md:order-1">Find e-visa</span>
          </button>
        </form>
      </div>
    </section>
  );
}