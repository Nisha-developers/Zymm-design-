const gradients = [
  "from-violet-500 to-fuchsia-500",
  "from-sky-300 to-blue-600",
  "from-amber-200 to-rose-500",
  "from-emerald-200 to-slate-500",
  "from-pink-300 to-purple-700",
];

export const gradient = (seed) =>
  gradients[[...String(seed)].reduce((n, c) => n + c.charCodeAt(0), 0) % gradients.length];

export default function Avatar({ seed, square = false, className = "" }) {
  return (
    <span
      className={`inline-block size-3.5 shrink-0 bg-gradient-to-br ${gradient(seed)} ${
        square ? "rounded-[4px]" : "rounded-full"
      } ${className}`}
    />
  );
}

export function AvatarStack({ count, offset = 0 }) {
  return (
    <span className="flex -space-x-1.5">
      {Array.from({ length: count }, (_, i) => (
        <Avatar key={i} seed={i + offset} className="ring-1 ring-neutral-950" />
      ))}
    </span>
  );
}