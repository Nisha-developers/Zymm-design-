import Reveal from "./Reveal";

// add `avatar: "/images/baljyot.png"` to each person to use real illustrations
const TESTIMONIALS = [
  {
    name: "Baljyot",
    role: "Finance",
    avatar: "",
    biggest:false,
    quote:
      "From the moment I started the interview process, I could tell Dribbble was something special – and that feeling has only grown.",
  },
  {
    name: "Mo",
    role: "Engineering",
    avatar: "",
    biggest:true,
    quote:
      "It took me no time at all to realize that Dribbble has figured out how to do remote work the right way. From the interview process to my onboarding to my current day-to-day work, I’ve been given all the time, resources and support I need to learn and excel at my job. The fact that my colleagues are fun, kind and smart is just the icing on the cake.",
  },
  {
    name: "Marlee",
    role: "Product",
    avatar: "",
    biggest: false,
    quote:
      "Not only are my teammates crazy talented, they’re also some of the genuinely nicest people you could ever meet. Go Dribbble!",
  },
];

const QuoteMark = () => (
  <svg viewBox="0 0 30 20" className="h-7 w-10 text-[#ea4c89]" fill="currentColor" aria-hidden="true">
    {[0, 15].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <circle cx="7" cy="15" r="5" />
        <path d="M2.2 14C2.5 8 6 3.5 11.5 2l.9 2.6c-3 1.2-4.7 3.5-4.9 6.4Z" />
      </g>
    ))}
  </svg>
);

const Avatar = ({ src, name }) => (
  <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#fde6ee]">
    {src ? (
      <img src={src} alt={name} className="h-full w-full object-cover" />
    ) : (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#0d0c22]" fill="none" aria-hidden="true">
        <circle cx="12" cy="9" r="3.6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5 20c.6-3.6 3.4-5.6 7-5.6s6.4 2 7 5.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )}
  </span>
);

function Card({ item }) {
  return (
    <Reveal
      as="figure"
      className={`flex w-full flex-col rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[0_8px_30px_rgba(13,12,34,0.05)]   ${item.biggest ? 'md:min-h-[450px]': 'md:min-h-[328px]'} md:w-[328px] md:p-8 lg:w-[calc((100%-1rem)/3)]`}
    >
      <QuoteMark />

      <blockquote className="mt-6 text-base leading-[1.3] text-[#0d0c22] md:mt-7 md:text-[15px]">
        {item.quote}
      </blockquote>

      <figcaption className="mt-8 flex items-center gap-4 md:mt-auto md:pt-6">
        <Avatar src={item.avatar} name={item.name} />
        <span>
          <span className="block text-xl font-bold leading-tight text-[#0d0c22]">{item.name}</span>
          <span className="mt-0.5 block text-[15px] text-[#9b9aa5]">{item.role}</span>
        </span>
      </figcaption>
    </Reveal>
  );
}

export default function Testimonials({ items = TESTIMONIALS }) {
  return (
    <section id="testimonials" className="w-full bg-white px-5 pb-16 pt-4 md:px-6 md:pb-24 md:pt-8">
      {/* flex + wrap + center: 3 across on desktop, 2 + 1 centered on tablet, stacked on mobile */}
      <div className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-center gap-5 md:gap-2">
        {items.map((item) => (
          <Card key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}