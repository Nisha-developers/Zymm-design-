const columns = [
  { title: "Product", links: ["Intake", "Plan", "AI", "Build", "Pricing", "Security"] },
  {
    title: "Features",
    links: [
      "Asks",
      "Agents",
      "Cloud Coding Agent",
      "Customer Requests",
      "Insights",
      "Mobile",
      "Reviews",
      "Integrations",
      "Changelog",
    ],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Now", "Method", "Quality", "Brand"],
  },
  {
    title: "Resources",
    links: [
      "Switch",
      "Download",
      ["Docs", "Documentation"],
      "Developers",
      "Enterprise",
      "Startups",
      "Status",
      "Legal",
    ],
  },
  {
    title: "Connect",
    links: ["Contact us", "Community", "X (Twitter)", "GitHub", "YouTube"],
  },
];

const legal = ["Privacy", "Terms", "Other Policies"];

const label = (l) =>
  Array.isArray(l) ? (
    <>
      <span className="lg:hidden">{l[0]}</span>
      <span className="hidden lg:inline">{l[1]}</span>
    </>
  ) : (
    l
  );

const Column = ({ title, links, className = "" }) => (
  <div className={className}>
    <h3 className="text-[13px] font-semibold text-white">{title}</h3>
    <ul className="mt-6 flex flex-col gap-[10px] lg:mt-[26px]">
      {links.map((l) => (
        <li key={Array.isArray(l) ? l[0] : l}>
          <a href="#" className="text-[15px] leading-5 text-[#8a8f98] transition-colors hover:text-white lg:text-[14px]">
            {label(l)}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#08090a] px-5 pb-14 pt-14 md:px-10 lg:px-[76px] lg:pt-[58px]">
      <div className="grid grid-cols-2 gap-y-[72px] lg:grid-cols-6 lg:gap-y-0">
        {/* Logo (desktop only) */}
        <a href="/" aria-label="Linear" className="hidden text-white lg:block">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="currentColor" />
            <g stroke="#08090a" strokeWidth="1.6" strokeLinecap="round">
              <path d="M2.5 11 13 21.5" />
              <path d="M2.5 14.5 9.5 21.5" />
              <path d="M2.5 7.5 16.5 21.5" />
              <path d="M4.5 4.5 19.5 19.5" />
            </g>
          </svg>
        </a>

        {columns.map((c) => (
          <Column key={c.title} {...c} />
        ))}

        {/* Legal as a column on mobile */}
        <Column title="Legal" links={legal} className="lg:hidden" />
      </div>

      {/* Legal row on desktop */}
      <ul className="mt-[88px] hidden gap-5 lg:ml-[calc(100%/6)] lg:flex">
        {legal.map((l) => (
          <li key={l}>
            <a href="#" className="text-[14px] text-[#62666d] transition-colors hover:text-white">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}