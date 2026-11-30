import { useCallback, useEffect, useRef, useState } from "react";

/* ---------- data (edit freely, menus render from this) ---------- */
export const NAV_ITEMS = [
  {
    label: "Explore",
    links: [
      { label: "Shots", href: "#" },
      { label: "Designers", href: "#" },
      { label: "Services", href: "#" },
      { label: "Courses", href: "#" },
    ],
  },
  {
    label: "Hire Talent",
    links: [
      { label: "Hire a designer", href: "#" },
      { label: "Post a job", href: "#" },
      { label: "Browse services", href: "#" },
    ],
  },
  {
    label: "Get Hired",
    links: [
      { label: "Find jobs", href: "#" },
      { label: "Freelance projects", href: "#" },
      { label: "Go Pro", href: "#" },
    ],
  },
  {
    label: "Community",
    links: [
      { label: "Blog", href: "#" },
      { label: "Playbook", href: "#" },
      { label: "Podcast", href: "#" },
      { label: "Events", href: "#" },
    ],
  },
];

const SEARCH_TYPES = ["Shots", "Designers", "Projects", "Services"];

/* ---------- load animation helpers ---------- */
// slides down from above + fades in. The logo is NOT wrapped, so it shows first.
const reveal = (show) =>
  `transition-[opacity,transform] duration-700 ease-out will-change-transform ${
    show ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0 pointer-events-none"
  }`;
const delay = (show, ms = 0) => ({ transitionDelay: show ? `${ms}ms` : "0ms" });

/* ---------- helpers ---------- */
function useDismiss(ref, open, onClose) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && onClose();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [ref, open, onClose]);
}

/* ---------- icons ---------- */
const Chevron = ({ open = false, className = "h-3 w-3" }) => (
  <svg
    viewBox="0 0 12 12"
    className={`${className} transition-transform duration-150 ${open ? "rotate-180" : ""}`}
    fill="none"
    aria-hidden="true"
  >
    <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
    <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Logo = () => (
  <a
    href="/"
    aria-label="Dribbble home"
    className="font-serif text-[26px] font-bold italic leading-none tracking-tight text-[#0d0c22]"
    style={{ fontFamily: "'Pacifico','Lobster','Georgia',cursive" }}
  >
    Dribbble
  </a>
);

/* ---------- desktop dropdown ---------- */
function NavDropdown({ item, open, onToggle, onClose }) {
  const ref = useRef(null);
  useDismiss(ref, open, onClose);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full px-1 py-2 text-[14px] font-semibold text-[#0d0c22] transition hover:text-[#6e6d7a]"
      >
        {item.label}
        <Chevron open={open} />
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute left-1/2 top-full z-50 mt-2 w-48 -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-2 shadow-[0_10px_40px_rgba(13,12,34,0.12)]"
        >
          {item.links.map((l) => (
            <li key={l.label} role="none">
              <a
                role="menuitem"
                href={l.href}
                onClick={onClose}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-[#0d0c22] hover:bg-[#f3f3f4]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- search ---------- */
function SearchBar({ className = "", style, inputRef }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Shots");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  const submit = (e) => {
    e.preventDefault();
    // hook up real search here
    console.log("search:", { type, query });
  };

  return (
    <form
      role="search"
      onSubmit={submit}
      style={style}
      className={`flex items-center rounded-full bg-[#f3f3f4] py-1.5 pl-5 pr-1.5 ${className}`}
    >
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="What are you looking for?"
        aria-label="Search"
        className="min-w-0 flex-1 bg-transparent text-[14px] text-[#0d0c22] outline-none placeholder:text-[#6e6d7a]"
      />

      <div ref={ref} className="relative mx-3 shrink-0">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex items-center gap-1 text-[14px] font-semibold text-[#3d3d4e]"
        >
          {type}
          <Chevron open={open} />
        </button>

        {open && (
          <ul
            role="listbox"
            className="absolute right-0 top-full z-50 mt-3 w-40 rounded-2xl border border-black/5 bg-white p-2 shadow-[0_10px_40px_rgba(13,12,34,0.12)]"
          >
            {SEARCH_TYPES.map((t) => (
              <li key={t} role="option" aria-selected={t === type}>
                <button
                  type="button"
                  onClick={() => {
                    setType(t);
                    setOpen(false);
                  }}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm font-medium hover:bg-[#f3f3f4] ${
                    t === type ? "text-[#ea4c89]" : "text-[#0d0c22]"
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="submit"
        aria-label="Search"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ea4c89] text-white transition hover:bg-[#d93f7b]"
      >
        <SearchIcon />
      </button>
    </form>
  );
}

/* ---------- mobile menu (drops below the header bar) ---------- */
const MENU_STEP = 45; // ms between each item -> tiny stagger

function MobileMenu({ open }) {
  const [expanded, setExpanded] = useState(null);
  useEffect(() => {
    if (!open) setExpanded(null);
  }, [open]);

  // every item slides in from the right, one right after the other
  const itemClass = `transition-[opacity,transform] duration-300 ease-out ${
    open ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
  }`;
  const itemStyle = (i) => ({ transitionDelay: open ? `${40 + i * MENU_STEP}ms` : "0ms" });

  return (
    <div
      aria-hidden={!open}
      // stay visible while closing so the items can finish, then hide
      style={{ transition: `visibility 0s linear ${open ? 0 : 250}ms` }}
      className={`absolute left-0 right-0 top-full z-50 border-t border-black/10 bg-white px-9 pb-8 pt-4 shadow-[0_12px_24px_rgba(13,12,34,0.06)] ${
        open ? "visible" : "invisible"
      }`}
    >
      <nav aria-label="Mobile">
        <ul>
          {NAV_ITEMS.map((item, i) => {
            const isOpen = expanded === i;
            return (
              <li key={item.label} style={itemStyle(i)} className={itemClass}>
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  tabIndex={open ? 0 : -1}
                  className="flex items-center gap-1.5 py-3.5 text-[19px] font-bold text-[#0d0c22]"
                >
                  {item.label}
                  <Chevron open={isOpen} className="h-3 w-3" />
                </button>

                {isOpen && (
                  <ul className="pb-2 pl-1">
                    {item.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} className="block py-2 text-base font-medium text-[#3d3d4e]">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}

          <li style={itemStyle(NAV_ITEMS.length)} className={itemClass}>
            <a
              href="#brief"
              tabIndex={open ? 0 : -1}
              className="block py-3.5 text-[19px] font-bold text-[#ea4c89]"
            >
              Start Project Brief
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

/* ---------- navbar ---------- */
export default function Navbar({ revealed = true }) {
  const [openIndex, setOpenIndex] = useState(null); // desktop dropdown
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const mobileRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const closeDropdown = useCallback(() => setOpenIndex(null), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useDismiss(mobileRef, menuOpen, closeMenu);

  // mobile: once the page is scrolled, the search bar collapses and only the top row stays
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bar = "absolute left-0 h-[2.5px] rounded-full bg-current transition-all duration-300 ease-out";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_rgba(13,12,34,0.08)] md:shadow-none" : ""
      }`}
    >
      {/* ===== mobile ===== */}
      <div ref={mobileRef} className="md:hidden">
        <div className="relative">
          <div className="flex items-center justify-between px-5 pb-3 pt-4">
            <div className="flex items-center gap-4">
              {/* hamburger morphs into an X */}
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                style={delay(revealed, 0)}
                className={`relative h-6 w-6 text-[#0d0c22] ${reveal(revealed)}`}
              >
                <span className={`${bar} top-[5px] w-6 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`${bar} top-[11px] w-4 origin-left ${menuOpen ? "scale-x-0 opacity-0" : ""}`} />
                <span className={`${bar} top-[17px] w-6 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </button>
              <Logo />
            </div>

            <div style={delay(revealed, 80)} className={`flex items-center gap-5 ${reveal(revealed)}`}>
              {/* search icon only shows while the menu is open */}
              <button
                type="button"
                aria-label="Search"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(() => mobileSearchRef.current?.focus(), 0);
                }}
                className={`text-[#0d0c22] transition-[opacity,transform] duration-300 ease-out [&>svg]:h-6 [&>svg]:w-6 ${
                  menuOpen ? "translate-x-0 opacity-100" : "pointer-events-none -translate-x-8 opacity-0"
                }`}
              >
                <SearchIcon />
              </button>
              <a href="#login" className="block rounded-full bg-[#0d0c22] px-6 py-3 text-sm font-bold text-white">
                Log in
              </a>
            </div>
          </div>

          <MobileMenu open={menuOpen} />
        </div>

        {/* also hidden while the menu is open (the icon in the header replaces it) */}
        <div
          aria-hidden={scrolled || menuOpen}
          style={{
            display: "grid",
            gridTemplateRows: scrolled ? "0fr" : "1fr",
            opacity: scrolled ? 0 : 1,
            visibility: scrolled || menuOpen ? "hidden" : "visible",
            // visibility flips after the collapse finishes so it can't be tabbed to
            transition: `grid-template-rows 300ms ease-out, opacity 200ms ease-out, visibility 0s linear ${
              scrolled ? "300ms" : "0ms"
            }`,
          }}
        >
          <div className="min-h-0 overflow-hidden px-5 pt-1">
            <SearchBar
              inputRef={mobileSearchRef}
              className={reveal(revealed)}
              style={delay(revealed, 120)}
            />
          </div>
        </div>
      </div>

      {/* ===== desktop ===== */}
      <div className="mx-auto hidden max-w-[1440px] items-center gap-6 px-10 py-5 md:flex">
        <Logo />
        <SearchBar className={`w-full max-w-[476px] ${reveal(revealed)}`} style={delay(revealed, 0)} />

        <nav
          aria-label="Main"
          style={delay(revealed, 100)}
          className={`ml-2 flex items-center gap-5 lg:gap-6 ${reveal(revealed)}`}
        >
          {NAV_ITEMS.map((item, i) => (
            <NavDropdown
              key={item.label}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              onClose={closeDropdown}
            />
          ))}
        </nav>

        <div style={delay(revealed, 200)} className={`ml-auto flex items-center gap-5 ${reveal(revealed)}`}>
          <a href="#signup" className="text-[14px] font-bold text-[#0d0c22] hover:text-[#6e6d7a]">
            Sign up
          </a>
          <a
            href="#login"
            className="rounded-full bg-[#0d0c22] px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-[#2a2940]"
          >
            Log in
          </a>
        </div>
      </div>
    </header>
  );
}