import { useState } from "react";
import { Settings, Users, HardDrive, BarChart3, Database, SlidersHorizontal, ChevronDown } from "lucide-react";

const links = [["General", SlidersHorizontal], ["Settings", Settings], ["Teams", Users], ["Storage", HardDrive], ["Analytics", BarChart3], ["Data Usage", Database]];

export default function TopNav() {
  const [active, setActive] = useState("Data Usage");
  return (
    <header className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 sm:px-5">
      <div className="flex shrink-0 items-center gap-2 font-medium">
        <span className="size-5 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400" />
        deshippo <ChevronDown className="size-3" />
      </div>
      <nav className="ml-auto flex min-w-0 gap-1 overflow-x-auto">
        {links.map(([name, Icon]) => (
          <button key={name} onClick={() => setActive(name)}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs ${active === name ? "bg-zinc-100 font-medium" : "text-zinc-600 hover:bg-zinc-50"}`}>
            <Icon className="size-3.5" /> {name}
          </button>
        ))}
      </nav>
    </header>
  );
}