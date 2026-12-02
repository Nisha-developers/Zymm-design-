const MAIN_LINKS = ["For designers", "Hire talent", "Inspiration", "Advertising", "Blog", "About", "Support"];
const LEGAL_LINKS = ["Terms", "Privacy", "Cookies"];
const EXTRA_LINKS = ["Jobs", "Tags", "Places", "Resources"];

const SOCIALS = [
  {
    label: "X",
    href: "#",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10Z" />
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17" cy="7" r="1.2" />
      </>
    ),
  },
  {
    label: "Pinterest",
    href: "#",
    icon: (
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0Z" />
    ),
  },
];

const Logo = () => (
  <a
    href="/"
    aria-label="Dribbble home"
    className="font-serif text-[30px] font-bold italic leading-none tracking-tight text-[#0d0c22] md:text-[28px]"
    style={{ fontFamily: "'Pacifico','Lobster','Georgia',cursive" }}
  >
    Dribbble
  </a>
);

const grayLink = "text-[#8b8a97] transition hover:text-[#0d0c22]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-white px-5 pb-10 pt-12 md:px-12 md:pb-12 md:pt-16 lg:px-[76px]">
      <div className="mx-auto max-w-[1320px]">
        {/* row 1: logo / links / socials */}
        <div className="flex flex-col items-center gap-5 md:flex-row md:justify-between md:gap-8">
          <Logo />

          <nav aria-label="Footer" className="max-w-[360px] md:max-w-none">
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-4 md:gap-x-8 lg:gap-x-[46px]">
              {MAIN_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[15px] font-semibold text-[#0d0c22] transition hover:text-[#6e6d7a] md:text-sm">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-[14px] md:gap-[14px]">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="block text-[#0d0c22] transition hover:text-[#6e6d7a]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* row 2: legal / extra links */}
        <div className="mt-14 flex flex-col items-center gap-3 text-[15px] md:mt-20 md:flex-row md:justify-between md:text-sm">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-3 text-[#8b8a97]">
            <li>© {year} Dribbble</li>
            {LEGAL_LINKS.map((l) => (
              <li key={l}>
                <a href="#" className={grayLink}>{l}</a>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-3">
            {EXTRA_LINKS.map((l) => (
              <li key={l}>
                <a href="#" className={grayLink}>{l}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}