import { Menu, Users, Plus, Share, CircleHelp, ListFilter, Calendar,
  LayoutGrid, ArrowUpDown, Settings, SquarePlus } from "lucide-react";
import { AvatarStack } from "./Avatar";

function Action({ icon: Icon, label }) {
  return (
    <button aria-label={label} className="flex items-center gap-1.5 hover:text-white">
      <Icon className="size-3.5" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

export default function TopBar({ onMenu }) {
  return (
    <header className="shrink-0 whitespace-nowrap">
      <div className="flex h-11 items-center gap-4 border-b border-white/10 px-3">
        <button onClick={onMenu} aria-label="Open menu" className="lg:hidden">
          <Menu className="size-4" />
        </button>
        <h1 className="mr-auto flex items-center gap-2 text-neutral-100">
          <Users className="size-3.5" />Customers
        </h1>
        <Action icon={Plus} label="Customer" />
        <Action icon={Share} label="Share" />
        <AvatarStack count={4} />
        <CircleHelp className="size-3.5" />
      </div>

      <div className="flex min-h-10 flex-wrap items-center gap-2 border-b border-white/10 px-3 py-1.5">
        <span className="hidden items-center gap-1.5 sm:flex"><ListFilter className="size-3.5" />Filters:</span>
        <div className="flex divide-x divide-white/10 rounded-md border border-white/10 text-neutral-200">
          <span className="flex items-center gap-1.5 px-2 py-1"><Calendar className="size-3" />Start Date</span>
          <span className="px-2 py-1">Is Within</span>
          <span className="flex items-center gap-1.5 px-2 py-1"><Calendar className="size-3" />Feb, 2027</span>
        </div>
        <Plus className="size-3.5" />
        <div className="ml-auto flex items-center gap-4">
          <Action icon={LayoutGrid} label="Layout" />
          <Action icon={ArrowUpDown} label="Sort" />
          <Action icon={Settings} label="View Settings" />
          <SquarePlus className="size-3.5" />
        </div>
      </div>
    </header>
  );
}