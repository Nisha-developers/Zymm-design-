import React from 'react';

export default function Hero() {
  return (
    <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-36 text-center sm:pt-44 lg:pt-40">
      <h1 className="bg-gradient-to-b from-white via-slate-100 to-blue-200/90 bg-clip-text text-4xl font-normal tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-[64px] lg:leading-[1.12]">
        Digital Dollars
        <br />
        for the Internet Economy
      </h1>

      <button className="mt-8 rounded-full border border-white/25 bg-gradient-to-b from-[#3d4456] to-[#262b38] px-7 py-2.5 text-sm font-medium text-white shadow-[0_0_25px_rgba(120,140,180,0.18)] transition hover:brightness-110">
        Earn with USDe
      </button>
    </section>
  );
}