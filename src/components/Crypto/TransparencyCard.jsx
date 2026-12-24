import React from 'react';
import TransparencyArtwork from './TransparencyArtwork';

export default function TransparencyCard({ card }) {
  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#080a10]">
      <div className="h-52 w-full sm:h-56">
        <TransparencyArtwork type={card.artwork} />
      </div>

      <div className="flex flex-1 flex-col items-center justify-between px-6 pb-9 pt-6 text-center sm:px-7">
        <div>
          <h3 className="bg-gradient-to-b from-slate-100 via-slate-200 to-[#b8cae6] bg-clip-text text-xl font-normal tracking-tight text-transparent sm:text-[22px]">
            {card.title}
          </h3>

          <p className="mt-3.5 max-w-[30ch] text-sm leading-relaxed text-slate-400">
            {card.description}
          </p>
        </div>

        <a
          href={card.href}
          className="mt-7 inline-flex items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-[#353c4f] to-[#1e2330] px-6 py-2.5 text-sm font-medium text-white shadow-inner transition hover:brightness-110"
        >
          Learn More
        </a>
      </div>
    </article>
  );
}