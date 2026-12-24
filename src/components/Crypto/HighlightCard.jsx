import React from 'react';
import HighlightBanner from './HighlightBanner';

export default function HighlightCard({ item, className = '' }) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0d1017] ${className}`}
    >
      <HighlightBanner type={item.banner} />

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="bg-gradient-to-br from-slate-300 via-slate-100 to-[#b8cae6] bg-clip-text text-xl font-normal leading-snug tracking-tight text-transparent sm:text-2xl">
            {item.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {item.excerpt}
          </p>
        </div>

        <a
          href={item.href}
          className="mt-7 inline-flex w-fit items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-[#3d4559] to-[#232938] px-6 py-2.5 text-sm font-medium text-white shadow-inner transition hover:brightness-110"
        >
          Read more
        </a>
      </div>
    </article>
  );
}