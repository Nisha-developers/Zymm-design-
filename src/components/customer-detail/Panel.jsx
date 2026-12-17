import { useState } from "react";
import { X, MoreHorizontal, PanelRight, FileText, Link, MessageSquare, Mail, PlusCircle, Info, Files, Activity, CheckSquare, Settings, Building2, Globe, MapPin, Calendar, User, Briefcase, Users, RefreshCw, CreditCard } from "lucide-react";
import { Dot, Stack } from "./Avatars";

const tabs = [["Details", Info], ["Messages", MessageSquare], ["Files", Files], ["Activities", Activity], ["Tasks", CheckSquare], ["Settings", Settings]];

const stats = [
  ["Response Rate", "92%", "Very Good", "text-emerald-400", "Response rate indicates the percentage of recipients who respond to emails or surveys."],
  ["Email Exchange Rate", "1,198", "High", "text-white", "Email exchange rate reflects the percentage of emails that result in meaningful interaction."],
  ["Net Promoter Score", "75", "High", "text-white", "Net Promoter Score gauges customer loyalty by asking how likely they are to recommend."],
  ["Customer Retention Rate", "85%", "Excellent", "text-emerald-400", "Customer retention rate measures the percentage of customers who remain with you."],
];

export default function Panel({ customer, open, onClose }) {
  const [tab, setTab] = useState("Details");
  const domain = customer.name === "Vertex Financial Services" ? "vertexfin.com" : customer.name.split(" ")[0].toLowerCase() + ".com";
  const info = [
    [Building2, "Legal Name", `${customer.name}, Inc`],
    [Mail, "Email", `lee@${domain}`],
    [Globe, "Website", domain],
    [MapPin, "Location", "San Francisco, California, United States of America"],
    [Calendar, "Founded", "April 2012"],
    [User, "Founders", "James Karen Lee"],
    [Briefcase, "LinkedIn", customer.name.replace(" Services", "")],
    [Users, "Employees", "200-500"],
  ];

  return (
    <aside className={`fixed inset-y-0 right-0 z-20 flex w-full flex-col overflow-y-auto border-l border-white/10 bg-[#111] transition-transform sm:w-[420px] lg:static lg:w-[42%] lg:max-w-[640px] lg:shrink-0 lg:translate-x-0 ${open ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex min-h-10 items-center gap-2 border-b border-white/10 px-4">
        <span className="min-w-0 flex-1 truncate">Customers / <span className="text-white">{customer.name}</span></span>
        <FileText className="size-3.5 shrink-0" />Contract
        <PanelRight className="size-3.5 shrink-0 max-sm:hidden" />
        <MoreHorizontal className="size-3.5 shrink-0" />
        <button aria-label="Close" onClick={onClose} className="lg:hidden"><X className="size-4" /></button>
      </div>
      <header className="space-y-4 p-4">
        <div className="flex items-center gap-3">
          <Dot i={customer.id} square className="size-11 !rounded-lg" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base text-white">{customer.name}</h2>
            <p className="flex items-center gap-1 text-zinc-500"><Link className="size-3" />{domain}</p>
          </div>
          <Stack count={customer.team} seed={customer.id} />
        </div>
        <div className="flex gap-4">
          {[["Message", MessageSquare], ["Email", Mail], ["Add Note", PlusCircle]].map(([l, I]) => (
            <button key={l} className="flex items-center gap-1.5 hover:text-white"><I className="size-3.5" />{l}</button>
          ))}
        </div>
      </header>
      <div className="flex shrink-0 gap-4 overflow-x-auto border-y border-white/10 px-4">
        {tabs.map(([l, I]) => (
          <button key={l} onClick={() => setTab(l)} className={`flex shrink-0 items-center gap-1.5 border-b py-2.5 ${tab === l ? "border-white text-white" : "border-transparent"}`}>
            <I className="size-3.5" />{l}
          </button>
        ))}
      </div>
      {tab === "Details" ? (
        <dl className="space-y-3 p-4">
          {info.map(([I, k, v]) => (
            <div key={k} className="grid grid-cols-[110px_1fr] gap-2">
              <dt className="flex items-center gap-2 text-zinc-500"><I className="size-3.5" />{k}</dt>
              <dd className="break-words text-zinc-200">{v}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="p-4 text-zinc-500">No {tab.toLowerCase()} yet.</p>
      )}
      <div className="flex items-center gap-4 border-t border-white/10 p-4 pb-2">
        <span className="flex-1 text-white">Overview</span>
        <span className="flex items-center gap-1.5"><CreditCard className="size-3.5" />Change Card</span>
        <span className="flex items-center gap-1.5"><RefreshCw className="size-3.5" />Refresh</span>
      </div>
      <div className="grid grid-cols-1 gap-2 p-4 pt-2 min-[380px]:grid-cols-2">
        {stats.map(([title, value, tag, color, text]) => (
          <article key={title} className="rounded-lg border border-white/10 p-3">
            <h3 className="truncate text-zinc-300">{title}</h3>
            <p className={`my-2 text-xl ${color}`}>{value} <span className="rounded bg-white/10 px-1.5 text-[10px]">{tag}</span></p>
            <p className="line-clamp-2 text-[11px] text-zinc-500">{text}</p>
          </article>
        ))}
      </div>
    </aside>
  );
}