import useInViewOnce from "./useInViewOnce";

// fade + rise. `seen` flips once when the banner scrolls into view; `ms` staggers each piece
const fadeUp = (seen, ms = 0) => ({
  className: `transition-[opacity,transform] duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
    seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
  }`,
  style: { transitionDelay: seen ? `${ms}ms` : "0ms" },
});

export default function CareersCta({
  title = "A Team We’re Proud to Build",
  text = "Since day one, working here has meant being a part of a talented, passionate team committed to helping designers make a living doing work they’re proud of. We’ve built a culture rooted in creativity, collaboration, and genuine appreciation for one another. As a fully remote team, we’ve found a rhythm that works, thriving in a setup that gives us the flexibility to do our best work from wherever we feel most focused, inspired, and at home.",
  buttonLabel = "Explore Careers",
  href = "#careers",
}) {
  const [ref, seen] = useInViewOnce(0.25);

  const card = fadeUp(seen, 0);
  const h = fadeUp(seen, 200);
  const p = fadeUp(seen, 350);
  const b = fadeUp(seen, 500);

  return (
    <section id="careers" className="w-full bg-white px-5 pb-16 pt-4 md:px-6 md:pb-24 md:pt-8">
      <div
        ref={ref}
        style={card.style}
        className={`mx-auto flex max-w-[1320px] flex-col items-center rounded-[32px] bg-[#fce9f0] px-6 py-16 text-center md:rounded-[40px] md:px-10 md:py-24 ${card.className}`}
      >
        <h2
          style={h.style}
          className={`max-w-[560px] text-[40px] font-bold leading-[1.1] tracking-tight text-[#0d0c22] md:max-w-none md:text-[56px] md:leading-none ${h.className}`}
        >
          {title}
        </h2>

        <p
          style={p.style}
          className={`mt-7 max-w-[340px] text-[17px] leading-[1.35] text-[#0d0c22] md:mt-8 md:max-w-[1130px] md:text-base ${p.className}`}
        >
          {text}
        </p>

        <div style={b.style} className={`mt-9 md:mt-8 ${b.className}`}>
          <a
            href={href}
            className="inline-block rounded-full bg-[#ea4c89] px-11 py-5 text-[15px] font-bold text-white transition-[background-color,transform] duration-200 hover:bg-[#d93f7b] active:scale-95 md:px-10 md:py-4 md:text-sm"
          >
            {buttonLabel}
          </a>
        </div>
      </div>
    </section>
  );
}