import {
  Users, Plus, Share, CircleHelp, Settings, ListFilter, Calendar,
} from "lucide-react";
import { AvatarStack } from "../customers/Avatar";

const row = "flex items-center gap-1.5";

export function TitleBar() {
  return (
    <header className="flex h-11 shrink-0 items-center justify-between gap-4 whitespace-nowrap border-b border-white/10 px-3">
      <h1 className="flex items-center gap-2 font-medium text-neutral-100">
        <Users className="size-3.5" /> Customers
      </h1>
      <div className="flex items-center gap-4">
        <span className={row}><Plus className="size-3.5" />Customer</span>
        <span className={row}><Share className="size-3.5" />Share</span>
        <AvatarStack count={4} />
        <CircleHelp className="size-3.5" />
        <Settings className="size-3.5" />
      </div>
    </header>
  );
}

export function FilterBar() {
  return (
    <div className="flex h-10 shrink-0 items-center gap-2 overflow-x-auto whitespace-nowrap border-b border-white/10 px-3">
      <span className={row}><ListFilter className="size-3.5" />Filters:</span>
      <div className="flex divide-x divide-white/10 rounded-md border border-white/10 text-neutral-200">
        <span className={`${row} px-2 py-1`}><Calendar className="size-3" />Start Date</span>
        <span className="px-2 py-1">Is Within</span>
        <span className={`${row} px-2 py-1`}><Calendar className="size-3" />Feb, 2027</span>
      </div>
      <Plus className="size-3.5" />
    </div>
  );
}