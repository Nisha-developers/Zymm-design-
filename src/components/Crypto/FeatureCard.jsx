import React from 'react';
import FeatureCardArtwork from './FeatureCardArtwork';

export default function FeatureCard({ feature, className = '' }) {
  return (
    <article className={`flex flex-col ${className}`}>
      <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050609]">
        <FeatureCardArtwork feature={feature} />
      </div>

      <h3 className="mt-6 text-xl font-normal tracking-tight text-slate-100 sm:text-2xl">
        {feature.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        {feature.description}
      </p>
    </article>
  );
}