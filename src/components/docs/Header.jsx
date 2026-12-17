import { FileStack, ChevronDown, LayoutGrid, List, Search, FilePlus } from "lucide-react";

export default function Header({ query, setQuery, view, setView }) {
  return (
    <header className="flex flex-wrap items-center gap-2 border-b border-zinc-200 px-4 py-3 sm:px-6">
      <h1 className="mr-auto flex items-center gap-2 font-medium">
        <FileStack className="size-4" /> Documents <ChevronDown className="size-3.5 text-zinc-400" />
      </h1>
      <div className="flex rounded-lg border border-zinc-200 p-0.5">
        {[["grid", LayoutGrid], ["list", List]].map(([name, Icon]) => (
          <button key={name} aria-label={`${name} view`} onClick={() => setView(name)}
            className={`rounded-md p-1.5 ${view === name ? "bg-zinc-100" : "text-zinc-400"}`}>
            <Icon className="size-4" />
          </button>
        ))}
      </div>
      <label className="order-last flex w-full items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 sm:order-none sm:w-40">
        <Search className="size-4" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search"
          className="w-full bg-transparent outline-none placeholder:text-zinc-700" />
      </label>
      <button className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-white">
        <FilePlus className="size-4" /> Create
      </button>
    </header>
  );
}