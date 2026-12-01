import Reveal from "./Reveal";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const ICONS = {
  puzzle: (
    <path
      {...stroke}
      d="M19.4 7.85c-.05.32.06.65.29.88l1.57 1.57c.47.47.7 1.09.7 1.7s-.23 1.23-.7 1.7l-1.61 1.61a.98.98 0 0 1-.84.28c-.47-.07-.8-.48-.97-.93a2.5 2.5 0 1 0-3.21 3.21c.45.17.86.5.93.97a.98.98 0 0 1-.28.84l-1.61 1.61a2.4 2.4 0 0 1-1.7.7 2.4 2.4 0 0 1-1.7-.7l-1.57-1.57a1.03 1.03 0 0 0-.88-.29c-.49.07-.84.5-1.02.97a2.5 2.5 0 1 1-3.24-3.24c.46-.18.89-.53.97-1.02a1.03 1.03 0 0 0-.29-.88L2.7 13.7A2.4 2.4 0 0 1 2 12c0-.62.24-1.23.7-1.7l1.53-1.53c.24-.24.58-.35.92-.3.52.08.88.53 1.07 1.01a2.5 2.5 0 1 0 3.26-3.26c-.48-.2-.93-.56-1.01-1.07-.05-.34.06-.68.3-.92l1.52-1.53A2.4 2.4 0 0 1 12 2c.62 0 1.23.24 1.7.7l1.57 1.57c.23.23.56.34.88.29.49-.07.84-.5 1.02-.97a2.5 2.5 0 1 1 3.24 3.24c-.46.18-.89.53-.97 1.02Z"
    />
  ),
  heart: (
    <>
      <path {...stroke} d="M6 3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-3.5 4v-4H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" />
      <path {...stroke} d="M12 14s-3.2-2-3.2-4.3A1.9 1.9 0 0 1 12 8.6a1.9 1.9 0 0 1 3.2 1.1C15.2 12 12 14 12 14Z" />
    </>
  ),
  trend: (
    <>
      <path {...stroke} d="M3 19l5.5-7 3.5 3.5L20 5" />
      <path {...stroke} d="M14 5h6v6" />
    </>
  ),
  ball: (
    <>
      <circle {...stroke} cx="12" cy="12" r="9.5" />
      <path {...stroke} d="M7 3.5c3.8 3.4 7.2 8 8.3 17" />
      <path {...stroke} d="M2.8 10.5c4.5-.4 10.5-1.5 15-6" />
      <path {...stroke} d="M3.7 17.3c3.8-3.8 9.8-4.5 16.5-2.6" />
    </>
  ),
};

const VALUES = [
  {
    icon: "puzzle",
    title: "#Own It",
    text: "We act like owners, taking initiative, responsibility, and accountability every day to make our company better. Integrity, courage, and high standards aren’t optional; they’re what we owe to each other. We’re always learning, innovating, and growing together.",
  },
  {
    icon: "heart",
    title: "#Help Customers Succeed",
    text: "Our success starts with our customers. We’re here to solve real problems and create value with meaningful solutions. Challenges don’t stop us; we find creative solutions, overcome obstacles, and deliver exceptional results. When our customers win, we win.",
  },
  {
    icon: "trend",
    title: "#Take Action, Deliver Results",
    text: "We focus on solving the most important problems and measuring our impact. Every step forward helps us improve, innovate, and push for bigger wins. We stay relentless in our pursuits and humble in our successes.",
  },
  {
    icon: "ball",
    // placeholder copy: replace with the real fourth value
    title: "#Play Together",
    text: "We believe great work happens when people enjoy making it. We celebrate craft, support one another, and keep the spirit of play that started Dribbble alive in everything we build.",
  },
];

function ValueCard({ value }) {
  return (
    <Reveal
      as="article"
      className="flex min-h-[270px] flex-col rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[0_2px_12px_rgba(13,12,34,0.04)] md:min-h-[310px]"
    >
      <svg viewBox="0 0 24 24" className="h-11 w-11 text-[#ea4c89] md:h-12 md:w-12" aria-hidden="true">
        {ICONS[value.icon]}
      </svg>

      <h3 className="mt-11 text-xl font-bold tracking-tight text-[#0d0c22] md:mt-12 md:text-[19px]">
        {value.title}
      </h3>
      <p className="mt-2 text-base leading-[1.35] text-[#0d0c22] md:text-[15px]">{value.text}</p>
    </Reveal>
  );
}

export default function OurValues({ values = VALUES }) {
  return (
    <section id="our-values" className="w-full bg-white px-5 pb-16 md:px-6 md:pb-24">
      <div className="mx-auto max-w-[1320px]">
        <Reveal
          as="h2"
          className="text-center text-[40px] font-bold leading-none tracking-tight text-[#0d0c22] md:text-[64px]"
        >
          Our Values
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2">
          {values.map((v) => (
            <ValueCard key={v.title} value={v} />
          ))}
        </div>
      </div>
    </section>
  );
}