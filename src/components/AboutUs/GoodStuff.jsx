import Reveal from "./Reveal";

const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const ICONS = {
  globe: (
    <>
      <circle {...s} cx="12" cy="12" r="9" />
      <path {...s} d="M3 12h18" />
      <path {...s} d="M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9Z" />
    </>
  ),
  cross: (
    <>
      <circle {...s} cx="12" cy="12" r="9" />
      <path {...s} d="M12 8v8M8 12h8" />
    </>
  ),
  heartPulse: (
    <>
      <path {...s} d="M12 20S4 15.2 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20Z" />
      <path {...s} d="M7.5 12h2l1.5-2.5 2 4 1.5-1.5h2" />
    </>
  ),
  book: (
    <path
      {...s}
      d="M12 6.5C10.5 5.3 8.3 4.8 4.5 5v12c3.8-.2 6 .3 7.5 1.5 1.5-1.2 3.7-1.7 7.5-1.5V5c-3.8-.2-6 .3-7.5 1.5ZM12 6.5v12"
    />
  ),
  briefcase: (
    <>
      <rect {...s} x="3" y="7" width="18" height="13" rx="2.5" />
      <path {...s} d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <path {...s} d="M3 13h18M10.5 13v2h3v-2" />
    </>
  ),
  home: <path {...s} d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1v-8Z" />,
  gift: (
    <>
      <rect {...s} x="3.5" y="9" width="17" height="11" rx="1.5" />
      <path {...s} d="M12 9v11M3.5 13h17" />
      <path {...s} d="M12 9C11 6 7.5 5 7.5 7.2 7.5 8.5 9 9 12 9Zm0 0c1-3 4.5-4 4.5-1.8 0 1.3-1.5 1.8-4.5 1.8Z" />
    </>
  ),
  plane: <path {...s} d="M21 4l-8.5 8.5M21 4l-5 16-3.5-7.5L5 9l16-5Z" />,
};

const PERKS = [
  { icon: "globe", title: "100% Remote", text: "Remote-first, always. Work where you feel most creative and focused." },
  { icon: "cross", title: "Stay Well", text: "Health, dental, and wellness perks for you and your crew." },
  { icon: "heartPulse", title: "Gears + Goodies", text: "MacBook, coffee budget, gym reimbursements, and all the right tools." },
  { icon: "book", title: "Keep Growing", text: "Conferences, courses, books, or workshops. If it helps you grow, we’ll help you get there." },
  // the last four were cut off in the screenshot, so the second sentences are my fill-ins
  { icon: "briefcase", title: "Generous Time Off", text: "15+ paid days off, 20+ company holidays, and time to recharge when you need it." },
  { icon: "home", title: "Paid Family Leave", text: "Time and support to welcome a new child or care for the people who matter most." },
  { icon: "gift", title: "Give Back", text: "Take time to support the causes and communities you care about." },
  { icon: "plane", title: "We Still Hang", text: "We may be remote, but we still get together for team meetups and fun." },
];

function PerkCard({ perk }) {
  return (
    <Reveal
      as="article"
      className="flex min-h-[210px] w-full flex-col rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_4px_20px_rgba(13,12,34,0.04)] md:min-h-[268px] md:w-[255px]"
    >
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#ea4c89]" aria-hidden="true">
        {ICONS[perk.icon]}
      </svg>

      <h3 className="mt-9 text-xl font-bold leading-tight tracking-tight text-[#0d0c22] md:mt-12 md:text-[19px]">
        {perk.title}
      </h3>
      <p className="mt-2 max-w-[16rem] text-base leading-[1.3] text-[#0d0c22] md:max-w-none md:text-[15px]">
        {perk.text}
      </p>
    </Reveal>
  );
}

export default function GoodStuff({ perks = PERKS }) {
  return (
    <section id="the-good-stuff" className="w-full bg-white px-5 pb-16 pt-4 md:px-6 md:pb-24 md:pt-8">
      <Reveal
        as="h2"
        className="text-center text-[40px] font-bold leading-none tracking-tight text-[#0d0c22] md:text-[64px]"
      >
        The Good Stuff
      </Reveal>

      {/* flex + wrap + center: any leftover cards on the last row sit in the middle */}
      <div className="mx-auto mt-8 flex max-w-[1056px] flex-wrap justify-center gap-4 md:mt-12 md:gap-3">
        {perks.map((perk) => (
          <PerkCard key={perk.title} perk={perk} />
        ))}
      </div>
    </section>
  );
}