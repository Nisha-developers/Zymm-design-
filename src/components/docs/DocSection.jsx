import DocCard from "./DocCard";

export default function DocSection({ title, docs, faded, view }) {
  return (
    <section className="border-b border-zinc-100 px-4 py-4 sm:px-6">
      <h2 className="mb-3 text-zinc-500">
        {title} <span className="ml-1 text-xs text-zinc-400">{docs.length}</span>
      </h2>
      <div className={`grid gap-4 ${view === "grid" ? "grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"} ${faded ? "opacity-50" : ""}`}>
        {docs.map((d) => (
          <DocCard key={d.id} doc={d} view={view} />
        ))}
      </div>
    </section>
  );
}