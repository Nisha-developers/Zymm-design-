import useInViewOnce from "./useInViewOnce";

const STATS = [
  { value: "2009", label: "Founded" },
  { value: "100%", label: "Remote" },
  { value: "23", label: "Humans" },
];

function StatCard({ stat, ready }) {
  const [ref, seen] = useInViewOnce();
  // pops in instantly (no transition) once it's on screen AND its turn has come
  const show = ready && seen;

  return (
    <li
      ref={ref}
      className={`${show ? "visible" : "invisible"} flex h-[154px] flex-col items-center justify-center rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(13,12,34,0.04)] md:h-[158px]`}
    >
      <span className="text-[64px] font-semibold leading-[0.9] tracking-tight text-[#ea4c89] md:text-[68px]">
        {stat.value}
      </span>
      <span className="mt-2 text-base font-bold tracking-wide text-[#0d0c22] md:mt-3 md:text-[15px]">
        {stat.label}
      </span>
    </li>
  );
}

// visibleCount: how many cards have had their turn in the load sequence
export default function Stats({ stats = STATS, visibleCount = stats.length }) {
  return (
    <section className="w-full bg-white px-5 pb-12 md:px-6 md:pb-16 lg:px-6">
      <ul className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 md:grid-cols-3 md:gap-6">
        {stats.map((s, i) => (
          <StatCard key={s.label} stat={s} ready={i < visibleCount} />
        ))}
      </ul>
    </section>
  );
}