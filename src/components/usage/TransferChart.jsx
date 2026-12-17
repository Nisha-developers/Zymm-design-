import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { months, series, ranges } from "../../data/usage";

const MAX = 50;
const ticks = [50, 40, 30, 20, 10, 0];

export default function TransferChart() {
  const [range, setRange] = useState("All");
  const count = ranges[range];
  const shown = months.slice(months.length - count);

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-lg font-medium">Data Transfer Limit</h2>
          <p className="mt-1 text-xs text-zinc-500">The data transfer between your sites and end users is included in your plan.</p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <div className="flex shrink-0 rounded-lg border border-zinc-200 p-0.5">
            {Object.keys(ranges).map((r) => (
              <button key={r} onClick={() => setRange(r)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs ${range === r ? "bg-zinc-900 text-white" : "text-zinc-600"}`}>
                {r}
              </button>
            ))}
          </div>
          <button aria-label="Pick dates" className="shrink-0 rounded-md border border-zinc-200 p-1.5"><CalendarDays className="size-3.5" /></button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <div className="flex min-w-[560px] gap-3">
          <div className="flex h-56 flex-col justify-between pr-1 text-[10px] text-zinc-400">
            {ticks.map((t) => <span key={t}>{t.toFixed(2)} GB</span>)}
          </div>
          <div className="flex-1">
            <div className="relative flex h-56 items-end justify-around border-b border-zinc-200">
              {ticks.slice(0, -1).map((t) => (
                <span key={t} className="absolute inset-x-0 border-t border-dashed border-zinc-100" style={{ bottom: `${(t / MAX) * 100}%` }} />
              ))}
              {shown.map((m, mi) => (
                <div key={m} className="relative flex h-full items-end gap-[3px]">
                  {series.map((s) => {
                    const v = s.monthly[months.indexOf(m)];
                    return (
                      <span key={s.name} title={`${s.name} · ${m}: ${v} GB`}
                        className="w-[3px] rounded-t-sm sm:w-1 lg:w-[5px]"
                        style={{ height: `${(v / MAX) * 100}%`, background: s.color }} />
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex justify-around pt-2 text-[10px] text-zinc-500">
              {shown.map((m, i) => (
                <span key={m} className={i === shown.length - 1 ? "rounded-full bg-zinc-900 px-1.5 py-0.5 text-white" : ""}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}