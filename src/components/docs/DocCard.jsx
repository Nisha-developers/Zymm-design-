import { FileText, Globe, Presentation } from "lucide-react";
import Preview from "./Preview";

const icons = { file: FileText, web: Globe, slides: Presentation };
const colors = ["bg-orange-400", "bg-sky-400", "bg-violet-500", "bg-emerald-400", "bg-rose-400"];

export default function DocCard({ doc, view }) {
  const Icon = icons[doc.type];
  return (
    <article tabIndex={0} className="cursor-pointer overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:shadow-md">
      {view === "grid" && (
        <div className="bg-zinc-50 px-4 pt-4">
          <Preview chart={doc.chart} />
        </div>
      )}
      <div className="flex items-center gap-2 border-t border-zinc-100 p-3">
        <Icon className="size-4 shrink-0" />
        <h3 className="flex-1 truncate">{doc.title}</h3>
        <div className="flex -space-x-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`size-4 rounded-full ring-2 ring-white ${colors[(doc.id + i) % 5]}`} />
          ))}
        </div>
      </div>
    </article>
  );
}