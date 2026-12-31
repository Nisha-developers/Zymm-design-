function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

const links = ["Home", "Categories", "Bag", "Settings"];

export default function Navbar({
  name = "Joseph",
  messages = 5,
  avatar = "https://i.pravatar.cc/120?img=12",
  onSearch,
  active = "Home",
  onNavigate,
}) {
  return (
    <header className="w-full bg-gradient-to-r from-[#2a160d] via-[#1c0f09] to-black lg:sticky lg:top-0 lg:z-40 lg:border-b lg:border-white/10">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <img
            src={avatar}
            alt={name}
            className="h-11 w-11 shrink-0 rounded-full bg-neutral-200 object-cover sm:h-14 sm:w-14"
          />
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold text-white sm:text-xl">
              Hey {name}
            </h1>
            <p className="truncate text-xs text-neutral-400 sm:text-sm">
              You have {messages} new {messages === 1 ? "message" : "messages"}
            </p>
          </div>
        </div>

        {/* Desktop only: replaces the bottom bar */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1 lg:flex">
          {links.map((link) => (
            <li key={link}>
              <button
                type="button"
                onClick={() => onNavigate?.(link)}
                aria-current={active === link ? "page" : undefined}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  active === link ? "bg-[#7c53f6] text-white" : "text-neutral-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onSearch}
          aria-label="Search"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-black/60 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-14 sm:w-14 lg:flex lg:h-12 lg:w-64 lg:items-center lg:justify-start lg:gap-3 lg:px-5"
        >
          <SearchIcon />
          <span className="hidden text-sm text-neutral-400 lg:inline">Search courses</span>
        </button>
      </nav>
    </header>
  );
}