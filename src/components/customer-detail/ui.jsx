const colors = [
  "from-violet-500 to-fuchsia-500", "from-sky-300 to-blue-600",
  "from-amber-200 to-rose-500", "from-emerald-200 to-slate-500",
  "from-pink-300 to-purple-700",
];
const pick = (s) => colors[[...String(s)].reduce((n, c) => n + c.charCodeAt(0), 0) % colors.length];

export function Dot({ seed, square, className = "size-4" }) {
  return <span className={`inline-block shrink-0 bg-gradient-to-br ${pick(seed)} ${square ? "rounded" : "rounded-full"} ${className}`} />;
}

export function Stack({ n, offset = 0 }) {
  return (
    <span className="flex -space-x-1.5">
      {Array.from({ length: n }, (_, i) => <Dot key={i} seed={i + offset} className="size-4 ring-1 ring-black" />)}
    </span>
  );
}

export function Item({ icon: Icon, children, className = "" }) {
  return (
    <span className={`flex items-center gap-2 whitespace-nowrap ${className}`}>
      <Icon className="size-[15px] shrink-0 text-neutral-500" />{children}
    </span>
  );
}