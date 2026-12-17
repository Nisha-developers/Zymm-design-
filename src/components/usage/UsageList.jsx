import { series } from "../../data/usage";

export default function UsageList() {
  return (
    <ul className="mt-6 divide-y divide-zinc-100 border-t border-zinc-100">
      {series.map((s) => (
        <li key={s.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[1fr_90px_90px_110px] sm:gap-y-0">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-4 w-0.5 shrink-0 rounded" style={{ background: s.color }} />
            <span className="truncate font-medium">{s.name}</span>
            <span className="truncate text-[11px] text-zinc-400">• {s.domain}</span>
          </div>
          <span className="text-right text-xs font-medium sm:text-left">{s.used.toFixed(2)} GB</span>
          <span className="col-start-1 pl-3.5 text-[11px] text-zinc-400 sm:col-start-auto sm:pl-0">50 GB Limit</span>
          <span className="text-right text-[11px] text-zinc-400">{s.pct}% Exceeded</span>
        </li>
      ))}
    </ul>
  );
}