import { LayoutGrid, CircleUser, Star, Share, Trash2, Group, ArrowUpDown, SlidersHorizontal, Filter, Search } from "lucide-react";

const tabs = [["All docs", LayoutGrid], ["My docs", CircleUser], ["Favorites", Star], ["Sharing", Share], ["Deleted", Trash2]];
const actions = [["Group by Date", Group], ["Sort", ArrowUpDown], ["View", SlidersHorizontal], ["Filter", Filter], ["", Search]];
const btn = "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-1.5";

export default function Toolbar({ tab, setTab }) {
  return (
    <div className="flex flex-col gap-2 border-b border-zinc-200 px-4 py-3 sm:px-6 xl:flex-row xl:justify-between">
      <nav className="flex gap-1 overflow-x-auto">
        {tabs.map(([name, Icon]) => (
          <button key={name} onClick={() => setTab(name)}
            className={`${btn} ${tab === name ? "border-zinc-200 bg-zinc-50" : "border-transparent text-zinc-500"}`}>
            <Icon className="size-4" /> {name}
          </button>
        ))}
      </nav>
      <div className="flex gap-2 overflow-x-auto">
        {actions.map(([name, Icon]) => (
          <button key={name || "search"} aria-label={name || "Search"} className={`${btn} border-zinc-200`}>
            <Icon className="size-4" /> {name}
          </button>
        ))}
      </div>
    </div>
  );
}