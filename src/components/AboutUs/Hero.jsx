const BallIcon = () => (
  <svg viewBox="0 0 32 32" className="h-9 w-9 md:h-10 md:w-10" fill="none" aria-hidden="true">
    <circle cx="16" cy="16" r="12.5" stroke="#ea4c89" strokeWidth="2.4" />
    <path d="M9 4.5c5 4.5 9.5 10.5 11 23" stroke="#ea4c89" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M3.8 14c6-.5 14-2 20-8" stroke="#ea4c89" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M5 23c5-5 13-6 22-3.5" stroke="#ea4c89" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export default function Hero() {
  return (
    <section className="w-full bg-white px-5 pb-12 pt-38 text-center md:pb-16 md:pt-30">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center">
        <span className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#f9cfe0]">
          <BallIcon />
        </span>

        <h1 className="mt-5 text-[52px] font-bold leading-[1.08] tracking-tight text-[#3d3d4e] md:mt-8 md:text-[68px] md:leading-[1.05] lg:text-[76px]">
          Discover the World’s Top Designers.
        </h1>

        <p className="mt-6 max-w-[520px] text-[19px] leading-snug text-[#0d0c22] md:mt-5 md:max-w-none md:text-[18px] lg:text-[19px]">
          We're on a mission to help professional designers earn a living doing work they take pride in.
        </p>
      </div>
    </section>
  );
}