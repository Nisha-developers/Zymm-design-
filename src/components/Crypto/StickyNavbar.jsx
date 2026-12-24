import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

function MenuLinesIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 7.25H16.5M3.5 12.75H16.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function StickyNavbar({ visible }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <header className="w-full border-b border-white/[0.08] bg-[#06070b]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Circular Ethena Mark */}
          <a
            href="#top"
            aria-label="Ethena Home"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#10141d] text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition hover:border-white/35 hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[19px] w-[19px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16.5 5.5H9.5L4.5 12l5 6.5h7" />
              <path d="M16.5 5.5 11 12l5.5 6.5" />
            </svg>
          </a>

          {/* Right: Launch App + Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href="#earning-venues"
              className="inline-flex h-10 items-center justify-center rounded-full border border-[#8fa2c4]/45 bg-gradient-to-b from-[#606b85] via-[#434c61] to-[#2c3344] px-5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_rgba(0,0,0,0.4)] transition hover:brightness-110 sm:h-11 sm:px-6"
            >
              Launch App
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-[#10141d] text-slate-200 transition hover:border-white/25 hover:text-white sm:h-11 sm:w-11"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <MenuLinesIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Dropdown Drawer */}
        {menuOpen && (
          <div className="border-t border-white/[0.08] bg-[#080a10]/95 px-4 py-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Sticky Navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
            >
              <a
                href="#holy-grail"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 transition hover:bg-white/[0.05] hover:text-white"
              >
                Products
              </a>
              <a
                href="#earning-venues"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 transition hover:bg-white/[0.05] hover:text-white"
              >
                Ecosystem
              </a>
              <a
                href="#issuer"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 transition hover:bg-white/[0.05] hover:text-white"
              >
                Network
              </a>
              <a
                href="#transparency"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 transition hover:bg-white/[0.05] hover:text-white"
              >
                Transparency
              </a>
              <a
                href="#highlights"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 transition hover:bg-white/[0.05] hover:text-white"
              >
                Highlights
              </a>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}