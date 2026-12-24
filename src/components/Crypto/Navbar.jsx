import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Info, X } from 'lucide-react';

const PRODUCT_ITEMS = [
  { label: 'USDe', href: '#usde', meta: 'Synthetic Dollar' },
  { label: 'USDtb', href: '#usdtb', meta: 'Treasury-Backed' },
  { label: 'Whitelabel', href: '#whitelabel', meta: 'Institutional Rails' },
  { label: 'Ethena Pay', href: '#ethena-pay', meta: 'Internet Money App' },
];

const RESOURCE_ITEMS = [
  { label: 'Docs', href: '#docs', meta: 'Protocol Reference' },
  { label: 'Blog', href: '#highlights', meta: 'Research & Updates' },
  { label: 'Brand Kit', href: '#brand-kit', meta: 'Assets & Marks' },
  { label: 'Governance', href: '#governance', meta: 'Proposals & Forums' },
];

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

function CoinBadge({ filled = false }) {
  return (
    <span
      className={
        filled
          ? 'flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#d8e1f0] text-[10px] font-bold text-[#07090e] shadow-[0_0_10px_rgba(200,218,245,0.35)]'
          : 'flex h-[18px] w-[18px] items-center justify-center rounded-full border border-slate-300/65 bg-[#121620] text-[10px] font-semibold text-slate-100'
      }
      aria-hidden="true"
    >
      $
    </span>
  );
}

function MetricPill({ badgeFilled, value, tooltip }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => setOpen(false)}
        className="flex h-9 items-center gap-2 rounded-full border border-white/[0.09] bg-[#10141d]/90 px-3 text-[13px] font-medium text-slate-100 transition hover:border-white/20 hover:bg-[#161b27]"
        aria-label={`${value} details`}
      >
        <CoinBadge filled={badgeFilled} />
        <span className="tracking-tight">{value}</span>
        <Info className="h-3.5 w-3.5 text-slate-400/80" />
      </button>

      {open && (
        <div className="absolute right-0 top-11 z-50 w-56 rounded-xl border border-white/15 bg-[#0c0f17]/95 p-3 text-left text-xs leading-relaxed text-slate-300 shadow-2xl backdrop-blur-xl">
          {tooltip}
        </div>
      )}
    </div>
  );
}

export default function Navbar({ visible = true }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className={`fixed left-0 top-0 z-50 w-full px-3.5 pt-3.5 transition-all duration-300 sm:px-6 lg:px-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[60px] max-w-[1160px] items-center justify-between rounded-full border border-white/[0.11] bg-[#080a0f]/85 px-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:h-[64px] sm:px-3"
      >
        {/* Left: Logo + Desktop Navigation */}
        <div className="flex items-center gap-6 lg:gap-8">
          <a
            href="#top"
            aria-label="Ethena Home"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-gradient-to-b from-[#1a202c] to-[#0b0e14] text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition hover:border-white/25 hover:text-white sm:h-12 sm:w-12"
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

          <ul className="hidden items-center gap-6 text-[14px] font-normal text-slate-300/90 lg:flex xl:gap-7">
            {/* Products Dropdown */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('products')}
                aria-expanded={openDropdown === 'products'}
                className="flex items-center gap-1.5 transition hover:text-white"
              >
                <span>Products</span>
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-white/[0.08] text-slate-300">
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${
                      openDropdown === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {openDropdown === 'products' && (
                <div className="absolute left-0 top-11 z-50 w-56 rounded-2xl border border-white/12 bg-[#0c1018]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {PRODUCT_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex flex-col rounded-xl px-3 py-2 transition hover:bg-white/[0.06]"
                    >
                      <span className="text-sm font-medium text-white">{item.label}</span>
                      <span className="text-[11px] text-slate-400">{item.meta}</span>
                    </a>
                  ))}
                </div>
              )}
            </li>

            <li>
              <a href="#earning-venues" className="transition hover:text-white">
                Ecosystem
              </a>
            </li>
            <li>
              <a href="#issuer" className="transition hover:text-white">
                Network
              </a>
            </li>
            <li>
              <a href="#transparency" className="transition hover:text-white">
                Transparency
              </a>
            </li>

            {/* Resources Dropdown */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('resources')}
                aria-expanded={openDropdown === 'resources'}
                className="flex items-center gap-1.5 transition hover:text-white"
              >
                <span>Resources</span>
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-white/[0.08] text-slate-300">
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${
                      openDropdown === 'resources' ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {openDropdown === 'resources' && (
                <div className="absolute left-0 top-11 z-50 w-56 rounded-2xl border border-white/12 bg-[#0c1018]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {RESOURCE_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex flex-col rounded-xl px-3 py-2 transition hover:bg-white/[0.06]"
                    >
                      <span className="text-sm font-medium text-white">{item.label}</span>
                      <span className="text-[11px] text-slate-400">{item.meta}</span>
                    </a>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </div>

        {/* Right: Metrics (Desktop) + Launch App + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden items-center gap-2 lg:flex">
            <MetricPill
              badgeFilled={false}
              value="$5.3B"
              tooltip="Total circulating USDe supply across supported networks."
            />
            <MetricPill
              badgeFilled
              value="4.8% APY"
              tooltip="Trailing annualized reward rate for staked USDe (sUSDe)."
            />
          </div>

          <a
            href="#earning-venues"
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#8fa2c4]/45 bg-gradient-to-b from-[#606b85] via-[#434c61] to-[#2c3344] px-5 text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_rgba(0,0,0,0.4)] transition hover:brightness-110 sm:h-11 sm:px-6"
          >
            Launch App
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#10141d]/90 text-slate-200 transition hover:border-white/25 hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <MenuLinesIcon className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2.5 max-w-[1160px] rounded-3xl border border-white/12 bg-[#0b0e16]/95 p-5 text-sm text-slate-200 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            <a
              href="#holy-grail"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 transition hover:bg-white/[0.06]"
            >
              Products
            </a>
            <a
              href="#earning-venues"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 transition hover:bg-white/[0.06]"
            >
              Ecosystem
            </a>
            <a
              href="#issuer"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 transition hover:bg-white/[0.06]"
            >
              Network
            </a>
            <a
              href="#transparency"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 transition hover:bg-white/[0.06]"
            >
              Transparency
            </a>
            <a
              href="#highlights"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 transition hover:bg-white/[0.06]"
            >
              Resources
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200">
              <CoinBadge filled={false} />
              $5.3B
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200">
              <CoinBadge filled />
              4.8% APY
            </span>
          </div>
        </div>
      )}
    </header>
  );
}