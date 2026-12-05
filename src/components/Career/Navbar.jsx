import { useState } from "react";

const links = ["Product", "Resources", "Customers", "Pricing", "Now", "Contact"];

const Logo = () => (
  <a href="/" className="flex items-center gap-2.5 text-white">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <g stroke="#08090a" strokeWidth="1.6" strokeLinecap="round">
        <path d="M2.5 11 13 21.5" />
        <path d="M2.5 14.5 9.5 21.5" />
        <path d="M2.5 7.5 16.5 21.5" />
        <path d="M4.5 4.5 19.5 19.5" />
      </g>
    </svg>
    <span className="text-[19px] font-medium tracking-tight">Linear</span>
  </a>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#08090a]/90 backdrop-blur">
      <nav className="mx-auto flex h-[70px] w-full items-center justify-between px-5 md:px-10 lg:px-[76px]">
        <Logo />

        {/* Desktop */}
        <div className="hidden items-center md:flex">
          <ul className="flex items-center gap-7 text-[14px] text-[#8a8f98]">
            {links.map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <span className="mx-6 h-4 w-px bg-white/[0.12]" />

          <div className="flex items-center gap-5">
            <a href="#" className="text-[14px] text-[#8a8f98] transition-colors hover:text-white">
              Log in
            </a>
            <a
              href="#"
              className="rounded-full bg-[#e6e6e6] px-4 py-1.5 text-[14px] font-medium text-[#08090a] transition-colors hover:bg-white"
            >
              Sign up
            </a>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-4 md:hidden">
          <a href="#" className="text-[14px] text-[#8a8f98]">
            Log in
          </a>
          <a
            href="#"
            className="rounded-full bg-[#e6e6e6] px-4 py-1.5 text-[14px] font-medium text-[#08090a]"
          >
            Sign up
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-8 w-8 flex-col items-center justify-center gap-[6px]"
          >
            <span
              className={`h-px w-[18px] bg-white transition-transform ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-[18px] bg-white transition-transform ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="border-t border-white/[0.08] px-5 py-3 md:hidden">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-3 text-[15px] text-[#8a8f98] hover:text-white"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}