import { Calendar, Plus, ListFilter, Building2, CircleUser, Users, ChevronsUpDown } from "lucide-react";
import { Dot, Stack } from "./Avatars";

const cols = "grid grid-cols-[1.4fr_1fr] sm:grid-cols-[1.5fr_1.1fr_70px] items-center";
const cell = "flex h-full min-w-0 items-center gap-2 border-r border-white/10 px-3 last:border-0";

export default function Table({ rows, selectedId, onSelect }) {
  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <div className="flex h-10 shrink-0 items-center gap-2 overflow-x-auto whitespace-nowrap border-b border-white/10 px-3">
        <ListFilter className="size-3.5 shrink-0" /> Filters:
        {["Start Date", "Is Within", "Feb, 2027"].map((f) => (
          <span key={f} className="flex items-center gap-1 rounded border border-white/10 px-2 py-0.5">
            {f !== "Is Within" && <Calendar className="size-3" />}{f}
          </span>
        ))}
        <Plus className="size-3.5 shrink-0" />
      </div>
      <div className={`${cols} h-9 shrink-0 border-b border-white/10 text-zinc-500`}>
        <span className={cell}><Building2 className="size-3.5" />Account</span>
        <span className={cell}><CircleUser className="size-3.5" />Lead</span>
        <span className={`${cell} max-sm:hidden`}><Users className="size-3.5" />Team</span>
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto">
        {rows.map((c) => (
          <li key={c.id}>
            <button onClick={() => onSelect(c.id)}
              className={`${cols} h-10 w-full border-b border-white/10 text-left hover:bg-white/5 lg:h-9 ${selectedId === c.id ? "bg-white/10" : ""}`}>
              <span className={cell}><Dot i={c.id} square /><span className="truncate">{c.name}</span></span>
              <span className={cell}><Dot i={c.id + 2} /><span className="flex-1 truncate">{c.lead}</span><ChevronsUpDown className="size-3 shrink-0 text-zinc-600" /></span>
              <span className={`${cell} max-sm:hidden`}><Stack count={c.team} seed={c.id} /></span>
            </button>
          </li>
        ))}
      </ul>
      <div className={`${cols} h-11 shrink-0 border-t border-white/10 text-zinc-500`}>
        <span className={cell}>Σ Total: 120 accounts</span>
        <span className={cell}>Σ Count</span>
        <span className={`${cell} max-sm:hidden`}>Σ Count</span>
      </div>
    </section>
  );
}