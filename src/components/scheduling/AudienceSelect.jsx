import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import AudienceCard from "./AudienceCard";

export default function AudienceSelect({ audiences, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = audiences.filter((a) =>
    `${a.name} ${a.location} ${a.language} ${a.gender}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-sm ${open ? "border-gray-900" : "border-gray-200"}`}
      >
        {value ? `${value.name}, ${value.location}` : "Select audience"}
        <ChevronDown className="h-4 w-4" />
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
          <label className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="w-full text-sm outline-none" />
          </label>
          <p className="my-3 text-sm font-medium">
            Recommended by AI <span className="text-gray-400">({results.length})</span>
          </p>
          <div className="max-h-52 space-y-2 overflow-y-auto">
            {results.map((a) => (
              <AudienceCard
                key={a.id}
                audience={a}
                selected={value?.id === a.id}
                onSelect={(picked) => { onChange(picked); setOpen(false); }}
              />
            ))}
            {!results.length && <p className="text-sm text-gray-500">No audience matches your search.</p>}
          </div>
        </div>
      )}
    </div>
  );
}