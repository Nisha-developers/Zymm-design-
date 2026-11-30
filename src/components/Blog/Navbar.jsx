import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Find e-visa", href: "#find-evisa" },
  { label: "Passports", href: "#passports" },
  { label: "Destinations", href: "#destinations" },
];

/* ---------- small pieces ---------- */

const LogoMark = () => (
  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black">
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path
        d="M7 15.5c1.5 1.8 4.6 2.6 7 1.3 2.6-1.4 3.3-4.6 1.6-6.8-.9-1.2-2.4-1.9-3.9-1.7"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="8.2" cy="9.2" r="1.6" fill="#fff" />
    </svg>
  </span>
);

const Logo = () => (
  <a href="/" className="flex items-center gap-2" aria-label="livevisa home">
    <LogoMark />
    <span className="text-[17px] font-semibold tracking-tight text-neutral-900">
      livevisa
    </span>
  </a>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="currentColor" />
    <path
      d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9Z"
      stroke="#fff"
      strokeWidth="1.4"
    />
  </svg>
);

const BellIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
    <path
      d="M6 10a6 6 0 1 1 12 0c0 3.2.9 4.7 1.8 5.6.3.3.1.9-.4.9H4.6c-.5 0-.7-.6-.4-.9C5.1 14.7 6 13.2 6 10Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M10 19.5a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const IconButton = ({ label, children, dot = false }) => (
  <button
    type="button"
    aria-label={label}
    className="relative flex h-9 w-9 items-center justify-center rounded-full text-neutral-900 transition hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
  >
    {children}
    {dot && (
      <span className="absolute right-[7px] top-[7px] h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
    )}
  </button>
);

const Avatar = ({ onClick, expanded }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Account menu"
    aria-expanded={expanded}
    className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
  >
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect width="24" height="24" fill="#d4d4d4" />
      <circle cx="12" cy="9.5" r="4" fill="#737373" />
      <path d="M3.5 24c.6-5 4-7.5 8.5-7.5s7.9 2.5 8.5 7.5Z" fill="#737373" />
    </svg>
  </button>
);

/* ---------- navbar ---------- */

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef(null);

  // close the mobile menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <nav
        ref={wrapRef}
        aria-label="Main"
        className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-16 lg:px-8"
      >
        {/* left: logo + links */}
        <div className="flex items-center gap-10">
          <Logo />
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[13px] font-medium text-neutral-800 transition hover:text-neutral-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* right: actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href="#get-visa"
            className="mr-2 hidden rounded-full bg-black px-6 py-2.5 text-[13px] font-medium text-white transition hover:bg-neutral-800 md:inline-block"
          >
            Get new visa
          </a>

          <span className="hidden md:block">
            <IconButton label="Change language">
              <GlobeIcon />
            </IconButton>
          </span>

          <IconButton label="Notifications" dot>
            <BellIcon />
          </IconButton>

          <Avatar onClick={() => setMenuOpen((o) => !o)} expanded={menuOpen} />
        </div>

        {/* mobile dropdown (links live here below md) */}
        {menuOpen && (
          <div className="absolute right-4 top-[calc(100%+4px)] w-56 rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg sm:right-6 md:hidden">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#get-visa"
              onClick={() => setMenuOpen(false)}
              className="mt-2 block rounded-full bg-black px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Get new visa
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}