const G = {
  products: {
    title: "PRODUCTS",
    links: ["Get the app", "Visa", "Passport", "Destination", "Visa pricing", "Account"],
  },
  company: { title: "COMPANY", links: ["About us", "Careers", "Blogs", "Contact us"] },
  partner: { title: "PARTNER", links: ["For export", "For agency", "For startup", "For corporate"] },
  resources: { title: "RESOURCES", links: ["Support", "Help", "Legals", "Privacy policy"] },
  explore: { title: "EXPLORE", links: ["Compare", "Community", "Wishlist"] },
};

const SOCIALS = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="16.7" cy="7.3" r="1.1" fill="currentColor" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <path
        d="M5 9h3v10H5V9Zm1.5-4.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4ZM10 9h2.9v1.4c.5-.9 1.6-1.6 3.2-1.6 3 0 3.9 1.9 3.9 4.6V19h-3v-5c0-1.3-.3-2.3-1.6-2.3s-2.4.9-2.4 2.4V19h-3V9Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: <path d="M13.5 20v-7h2.4l.4-2.8h-2.8V8.5c0-.8.3-1.4 1.4-1.4h1.5V4.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1V13h2.4v7h3Z" fill="currentColor" />,
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <path
        d="M20 7.2c-.6.3-1.2.5-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2.1.8a3.3 3.3 0 0 0-5.6 3A9.3 9.3 0 0 1 5 6.3a3.3 3.3 0 0 0 1 4.4c-.5 0-1-.2-1.5-.4 0 1.6 1.1 2.9 2.6 3.2-.5.1-1 .2-1.5.1.4 1.3 1.6 2.3 3.1 2.3A6.6 6.6 0 0 1 4 17.2 9.3 9.3 0 0 0 9 18.7c6 0 9.4-5 9.4-9.4v-.4c.6-.5 1.1-1 1.6-1.7Z"
        fill="currentColor"
      />
    ),
  },
];

/* ---------- pieces ---------- */
const Logo = () => (
  <a href="/" className="inline-flex items-center gap-2" aria-label="livevisa home">
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
        <path
          d="M7 15.5c1.5 1.8 4.6 2.6 7 1.3 2.6-1.4 3.3-4.6 1.6-6.8-.9-1.2-2.4-1.9-3.9-1.7"
          stroke="#000"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="8.2" cy="9.2" r="1.6" fill="#000" />
      </svg>
    </span>
    <span className="text-[17px] font-semibold tracking-tight text-white md:text-sm">livevisa</span>
  </a>
);

const LinkColumn = ({ group }) => (
  <div>
    <h4 className="text-[10px] font-semibold tracking-wide text-white md:text-[8px]">{group.title}</h4>
    <ul className="mt-3 space-y-2.5 md:mt-3 md:space-y-2">
      {group.links.map((l) => (
        <li key={l}>
          <a href="#" className="text-[11px] text-neutral-400 transition hover:text-white md:text-[8px]">
            {l}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Socials = () => (
  <div>
    <h4 className="text-[10px] font-semibold tracking-wide text-white md:text-[8px]">FOLLOW US</h4>
    <ul className="mt-3 flex items-center gap-3">
      {SOCIALS.map((s) => (
        <li key={s.label}>
          <a href={s.href} aria-label={s.label} className="text-neutral-400 transition hover:text-white">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 md:h-3 md:w-3" aria-hidden="true">
              {s.icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/* ---------- footer ---------- */
export default function Footer() {
  return (
    <footer className="w-full bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-10 sm:px-6 md:px-10 md:pb-6 md:pt-14 lg:px-16">
        <div className="md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] md:gap-8">
          {/* brand */}
          <div>
            <Logo />
            <p className="mt-4 max-w-[220px] text-[13px] leading-relaxed text-neutral-300 md:mt-5 md:max-w-[150px] md:text-[8px] md:leading-relaxed">
              <span className="font-semibold text-white">Livevisa</span> is the world's leading visa
              application for travelers.
            </p>
          </div>

          {/* mobile: two independent stacks */}
          <div className="mt-10 grid grid-cols-2 gap-x-6 md:hidden">
            <div className="space-y-8">
              <LinkColumn group={G.products} />
              <LinkColumn group={G.company} />
              <LinkColumn group={G.partner} />
            </div>
            <div className="space-y-8">
              <LinkColumn group={G.resources} />
              <LinkColumn group={G.explore} />
              <Socials />
            </div>
          </div>

          {/* desktop: columns */}
          <div className="hidden md:block">
            <LinkColumn group={G.products} />
          </div>
          <div className="hidden space-y-8 md:block">
            <LinkColumn group={G.company} />
            <LinkColumn group={G.partner} />
          </div>
          <div className="hidden space-y-8 md:block">
            <LinkColumn group={G.resources} />
            <LinkColumn group={G.explore} />
          </div>
          <div className="hidden md:block">
            <Socials />
          </div>
        </div>

        <p className="mt-12 text-[10px] text-neutral-400 md:mt-16 md:text-[8px]">
          Copyright © 2024 Livevisa Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}