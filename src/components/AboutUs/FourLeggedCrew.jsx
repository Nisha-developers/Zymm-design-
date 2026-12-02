import Reveal from "./Reveal";

/* ---------------- data ---------------- */
// add `image: "/images/manny.jpg"` to each one to use your real photos
const PETS = [
  { name: "Sheldon", role: "Sniffing Support", image: "" },
  { name: "Manny", role: "Woof of Finance Officer", image: "" },
  { name: "Fry", role: "Whisker Wealth Manager", image: "" },
  { name: "Loki", role: "Supervisor, Kibble Services", image: "" },
  { name: "Cali", role: "Pest Control Specialist", image: "" },
  // role below was cut off in the screenshot ("Clawperations…")
  { name: "Goose", role: "Clawperations Manager", image: "" },
  { name: "Pita", role: "Director, Bird Surveillance", image: "" },
];

// "Product Design", "Animation" and "Print" are my guess for the cut-off ones
const SHOTS = [
  { label: "Animation", image: "", tint: "#fde9d3" },
  { label: "Branding", image: "", tint: "#e4f4dc" },
  { label: "Typography", image: "", tint: "#fbe3e3" },
  { label: "Mobile", image: "", tint: "#e0e8fb" },
  { label: "Illustration", image: "", tint: "#dff3f7" },
  { label: "Web Design", image: "", tint: "#f1f4d8" },
  { label: "Product Design", image: "", tint: "#efe3fa" },
  { label: "Print", image: "", tint: "#fde3ef" },
];

const PET_FILL = ["#d9d6cf", "#cfc6bb", "#c9cdd2", "#d6cfc9", "#cbd3cc", "#d4d0d8", "#d8cdc2"];
const SHOT_FILL = ["#d8d8d8", "#c9d6e0", "#e2d6c8", "#cfe0d3", "#e0cfd6", "#d6d9ee", "#e0e0c4", "#d3c9e0"];

/* ---------------- marquee ---------------- */
// Two identical halves side by side, the track slides by exactly one half, then loops.
// reverse = false -> right to left, reverse = true -> left to right
function Marquee({ children, reverse = false, duration = 45, fade = false, gap = "1.25rem" }) {
  const half = (hidden) => (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-start"
      style={{ gap, paddingRight: gap }}
    >
      {/* list twice so one half is always wider than any screen */}
      {children}
      {children}
    </div>
  );

  return (
    <div
      className="overflow-hidden"
      style={
        fade
          ? {
              maskImage: "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)",
            }
          : undefined
      }
    >
      <div
        className={`crew-track flex w-max ${reverse ? "crew-reverse" : ""}`}
        style={{ "--crew-duration": `${duration}s` }}
      >
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}

/* ---------------- cards ---------------- */
function PetCard({ pet, index }) {
  return (
    <article className="flex w-[232px] shrink-0 flex-col items-center rounded-2xl border border-black/[0.06] bg-white px-4 pb-5 pt-[17px] shadow-[0_2px_14px_rgba(13,12,34,0.04)]">
      <span
        className="flex h-[168px] w-[168px] items-center justify-center overflow-hidden rounded-full"
        style={{ background: PET_FILL[index % PET_FILL.length] }}
      >
        {pet.image ? (
          <img src={pet.image} alt={pet.name} draggable={false} className="h-full w-full object-cover" />
        ) : (
          <span className="text-5xl font-bold text-white/80">{pet.name[0]}</span>
        )}
      </span>
      <h3 className="mt-4 text-[17px] font-bold leading-tight text-[#0d0c22]">{pet.name}</h3>
      <p className="mt-0.5 text-center text-[15px] leading-tight text-[#0d0c22]">{pet.role}</p>
    </article>
  );
}

function ShotCard({ shot, index }) {
  return (
    <figure className="w-[197px] shrink-0">
      <div className="relative">
        {/* pastel layer peeking out behind the image */}
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 -translate-y-1.5 rounded-lg"
          style={{ background: shot.tint }}
        />
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-lg"
          style={{ background: SHOT_FILL[index % SHOT_FILL.length] }}
        >
          {shot.image && (
            <img src={shot.image} alt={shot.label} draggable={false} className="h-full w-full object-cover" />
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-[15px] font-medium text-[#0d0c22]">{shot.label}</figcaption>
    </figure>
  );
}

/* ---------------- section ---------------- */
const LogoDevMark = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M4 3h9a3 3 0 0 1 3 3v3h4a1 1 0 0 1 1 1v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V3Zm5 11h6v-2H9v2Z" />
  </svg>
);

export default function FourLeggedCrew({ pets = PETS, shots = SHOTS }) {
  return (
    <section id="crew" className="w-full overflow-hidden bg-white pb-16 pt-4 md:pb-24 md:pt-8">
      {/* keyframes live here so no tailwind config is needed */}
      <style>{`
        @keyframes crew-slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .crew-track { animation: crew-slide var(--crew-duration, 45s) linear infinite; will-change: transform; }
        .crew-reverse { animation-direction: reverse; }
        @media (prefers-reduced-motion: reduce) { .crew-track { animation: none; } }
      `}</style>

      {/* copy */}
      <div className="mx-auto max-w-[700px] px-5 text-center md:px-6">
        <Reveal
          as="h2"
          className="text-[40px] font-bold leading-[1.1] tracking-tight text-[#0d0c22] md:text-[64px] md:leading-none"
        >
          Our Four-Legged Crew
        </Reveal>
        <Reveal as="p" className="mt-5 text-[17px] leading-[1.3] text-[#3d3d4e] md:mt-6 md:text-base">
          From surprise cameos to meeting naps, our four-legged coworkers keep us grounded, entertained, and
          delightfully distracted. Just the way we like it.
        </Reveal>
      </div>

      {/* row 1: pets, moves LEFT -> RIGHT */}
      <div className="mt-10 py-3 md:mt-12">
        <Marquee reverse fade duration={50}>
          {pets.map((pet, i) => (
            <PetCard key={pet.name} pet={pet} index={i} />
          ))}
        </Marquee>
      </div>

      <p className="mt-6 flex items-center justify-center gap-2 text-xs text-[#6e6d7a]">
        Logos provided by:
        <a href="https://logo.dev" target="_blank" rel="noreferrer" className="flex items-center gap-1 font-semibold text-[#0d0c22]">
          <LogoDevMark />
          Logo.dev
        </a>
      </p>

      {/* row 2: shots, moves RIGHT -> LEFT */}
      <div className="mt-14 py-3 md:mt-16">
        <Marquee duration={55} gap="2.25rem">
          {shots.map((shot, i) => (
            <ShotCard key={shot.label} shot={shot} index={i} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}