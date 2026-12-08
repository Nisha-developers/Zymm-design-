import { useState } from 'react';
import { InfoIcon } from './icons';

function Pin({ className = '' }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" className={`shrink-0 ${className}`} aria-hidden="true">
      <path fill="currentColor" d="M6 0a4.2 4.2 0 0 0-4.2 4.2C1.8 7.4 6 12 6 12s4.2-4.6 4.2-7.8A4.2 4.2 0 0 0 6 0Zm0 5.7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
    </svg>
  );
}

export default function AudienceDefinitionCard() {
  const [reach, setReach] = useState('People living in or recently in this location');
  const [mode, setMode] = useState('Include');
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);

  return (
    <div className="rounded-lg bg-white p-3 text-[11px] text-[#1c1e21] shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
      <h3 className="flex items-center gap-[4px] text-[12px] font-bold">
        Locations <InfoIcon className="text-[#4b4f56]" />
      </h3>

      <select aria-label="Location type" value={reach} onChange={(e) => setReach(e.target.value)} className="mt-[6px] w-full cursor-pointer rounded-[3px] border border-[#ccd0d5] bg-white px-[6px] py-[5px]">
        <option>People living in or recently in this location</option>
        <option>People living in this location</option>
        <option>People recently in this location</option>
        <option>People travelling in this location</option>
      </select>

      <div className="mt-[8px] overflow-hidden rounded-[3px] border border-[#ccd0d5]">
        <div className="bg-[#f5f6f7] px-[8px] py-[6px]">
          <p className="font-bold">United States</p>
          <p className="mt-[6px] flex items-center gap-[6px]">
            <Pin className="text-[#42a844]" /> Austin, Texas <span className="text-[#606770]">+ 25mi ▾</span>
          </p>
        </div>

        <div className="flex items-center gap-[6px] border-y border-[#dddfe2] px-[8px] py-[5px]">
          <Pin className="text-[#42a844]" />
          <select aria-label="Include or exclude" value={mode} onChange={(e) => setMode(e.target.value)} className="cursor-pointer bg-transparent">
            <option>Include</option>
            <option>Exclude</option>
          </select>
          <input aria-label="Search locations" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Locations" className="min-w-0 flex-1 bg-transparent" />
          <button type="button" className="cursor-pointer">Browse</button>
        </div>

        <div className="relative h-[140px] overflow-hidden bg-[#f3f1ec]">
          <svg viewBox="0 0 260 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full" style={{ transform: `scale(${zoom})` }} aria-hidden="true">
            <path d="M0 30 70 45l60 25 130-20M40 0l60 55 30 15 20 70M0 110l80-20 50-20 70-70M130 70l130 55" fill="none" stroke="#f2cf7a" strokeWidth="1.5" />
            <circle cx="130" cy="68" r="52" fill="#1877f2" fillOpacity="0.15" stroke="#1877f2" strokeOpacity="0.5" />
            <circle cx="130" cy="62" r="8" fill="#365899" />
            <path d="m126.500 62 2.500 2.500 4.500-5" fill="none" stroke="#fff" strokeWidth="1.600" />
            <g fontSize="9" fill="#4b4f56" textAnchor="middle">
              <text x="130" y="81" fontWeight="bold">Austin</text>
              <text x="100" y="125">San Marcos</text>
              <text x="230" y="26">Bryan</text>
            </g>
          </svg>
          <div className="absolute right-[6px] top-[28px] flex flex-col overflow-hidden rounded-[3px] bg-white shadow">
            <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(z + 0.25, 2))} className="h-[20px] w-[20px] cursor-pointer border-b border-[#dddfe2]">+</button>
            <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(z - 0.25, 1))} className="h-[20px] w-[20px] cursor-pointer">−</button>
          </div>
          <button type="button" className="absolute bottom-[6px] right-[6px] flex cursor-pointer items-center gap-[4px] rounded-[3px] bg-white px-[7px] py-[4px] font-bold shadow">
            <Pin /> Drop Pin
          </button>
        </div>
      </div>

      <button type="button" className="mt-[7px] cursor-pointer text-[#365899]">Add Locations in Bulk</button>
    </div>
  );
}