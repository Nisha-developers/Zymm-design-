import {
  Users, Plus, Share, CircleHelp, ListFilter, Calendar,
  LayoutGrid, ArrowUpDown, Settings, SquarePlus,
} from "lucide-react";
import { AvatarStack } from "./Avatar";

function Action({ icon: Icon, label }) {
  return (
    <button className="flex items-center gap-1.5 hover:text-white">
      <Icon className="size-3.5" />
      {label}
    </button>
  );
}

export default function TopBar() {
  return (
    <header className="shrink-0 whitespace-nowrap">
      <div className="flex h-11 items-center justify-between gap-4 border-b border-white/10 px-3">
        <h1 className="flex items-center gap-2 font-medium text-neutral-100">
          <Users className="size-3.5" /> Customers
        </h1>
        <div className="flex items-center gap-4">
          <Action icon={Plus} label="Customer" />
          <Action icon={Share} label="Share" />
          <AvatarStack count={4} />
          <CircleHelp className="size-3.5" />
        </div>
      </div>

      <div className="flex h-10 items-center justify-between gap-4 overflow-x-auto border-b border-white/10 px-3">
        <div className="flex items-center gap-2">
          <Action icon={ListFilter} label="Filters:" />
          <div className="flex divide-x divide-white/10 rounded-md border border-white/10 text-neutral-200">
            <span className="flex items-center gap-1.5 px-2 py-1">
              <Calendar className="size-3" /> Start Date
            </span>
            <span className="px-2 py-1">Is Within</span>
            <span className="flex items-center gap-1.5 px-2 py-1">
              <Calendar className="size-3" /> Feb, 2027
            </span>
          </div>
          <Plus className="size-3.5" />
        </div>
        <div className="flex items-center gap-4">
          <Action icon={LayoutGrid} label="Layout" />
          <Action icon={ArrowUpDown} label="Sort" />
          <Action icon={Settings} label="View Settings" />
          <SquarePlus className="size-3.5" />
        </div>
      </div>
    </header>
  );
}