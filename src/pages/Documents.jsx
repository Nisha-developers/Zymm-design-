import { useState } from "react";
import Header from "../components/docs/Header";
import Toolbar from "../components/docs/Toolbar";
import DocSection from "../components/docs/DocSection";
import { sections } from "../data/documents";

export default function Documents() {
  const [tab, setTab] = useState("All docs");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");

  const visible = sections
    .map((s) => ({
      ...s,
      docs: s.docs.filter(
        (d) =>
          d.title.toLowerCase().includes(query.toLowerCase()) &&
          (tab === "All docs" || d.tags.includes(tab))
      ),
    }))
    .filter((s) => s.docs.length);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-white text-sm text-zinc-800">
      <Header query={query} setQuery={setQuery} view={view} setView={setView} />
      <Toolbar tab={tab} setTab={setTab} />
      <main className="flex-1 overflow-y-auto">
        {visible.map((s) => (
          <DocSection key={s.title} {...s} view={view} />
        ))}
        {!visible.length && <p className="p-10 text-center text-zinc-400">No documents here yet.</p>}
      </main>
    </div>
  );
}