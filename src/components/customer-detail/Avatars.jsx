const gradients = [
  "from-violet-500 to-fuchsia-500",
  "from-sky-300 to-blue-600",
  "from-amber-200 to-rose-500",
  "from-emerald-200 to-slate-500",
  "from-pink-300 to-purple-700",
];

const gradientFor = (seed) =>
  gradients[[...String(seed)].reduce((value, char) => value + char.charCodeAt(0), 0) % gradients.length];

export const Dot = ({ i = 0, square, className = "size-3" }) => (
  <span
    className={`inline-block shrink-0 bg-gradient-to-br ${gradientFor(i)} ${square ? "rounded-[3px]" : "rounded-full"} ${className}`}
  />
);

export const Stack = ({ count, seed = 0 }) => (
  <span className="flex -space-x-1">
    {Array.from({ length: count }, (_, i) => (
      <Dot key={i} i={seed + i} className="size-3 ring-1 ring-[#0c0c0c]" />
    ))}
  </span>
);