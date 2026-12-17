import {
  FileText, PanelRight, Ellipsis, X, Link, MessageCircle, Mail, CirclePlus,
  Paperclip, MessageSquare, File, Activity, SquareCheck, Settings, Building2,
  Globe, MapPin, Calendar, User, Briefcase, Users, CreditCard, RefreshCw,
} from "lucide-react";
import Avatar, { AvatarStack, gradient } from "./Avatar";
import { getDetails, metrics } from "../../data/customerDetails";

const fields = [
  ["legalName", "Legal Name", Building2], ["email", "Email", Mail],
  ["website", "Website", Globe], ["location", "Location", MapPin],
  ["founded", "Founded", Calendar], ["founders", "Founders", User],
  ["linkedin", "LinkedIn", Briefcase], ["employees", "Employees", Users],
];
const tabs = [
  ["Details", Paperclip], ["Messages", MessageSquare], ["Files", File],
  ["Activities", Activity], ["Tasks", SquareCheck], ["Settings", Settings],
];
const actions = [["Message", MessageCircle], ["Email", Mail], ["Add Note", CirclePlus]];
const row = "flex items-center gap-1.5";

export default function DetailPanel({ customer, onClose }) {
  const details = getDetails(customer.account);

  return (
    <aside className="absolute inset-y-0 right-0 z-20 w-full max-w-md overflow-y-auto border-l border-white/10 bg-neutral-950 lg:static lg:w-[44%] lg:shrink-0">
      <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 px-3">
        <p className="truncate">
          Customers / <span className="text-neutral-100">{customer.account}</span>
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <span className={row}><FileText className="size-3.5" />Contract</span>
          <PanelRight className="size-3.5" />
          <Ellipsis className="size-3.5" />
          <button onClick={onClose} aria-label="Close panel">
            <X className="size-3.5 hover:text-white" />
          </button>
        </div>
      </div>

      <div className="space-y-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <span className={`size-11 shrink-0 rounded-xl bg-gradient-to-br ${gradient(customer.account)}`} />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base text-neutral-100">{customer.account}</h2>
            <p className={row}><Link className="size-3" />{details.website ?? "—"}</p>
          </div>
          <AvatarStack count={customer.team} offset={customer.id} />
        </div>
        <div className="flex gap-4">
          {actions.map(([label, Icon]) => (
            <button key={label} className={`${row} hover:text-white`}>
              <Icon className="size-3.5" />{label}
            </button>
          ))}
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-y border-white/10 px-3 py-1.5">
        {tabs.map(([label, Icon], i) => (
          <button key={label} className={`${row} rounded-md px-2 py-1 ${i === 0 ? "bg-white/10 text-white" : "hover:text-white"}`}>
            <Icon className="size-3.5" />{label}
          </button>
        ))}
      </nav>

      <dl className="space-y-3.5 p-4">
        {fields.map(([key, label, Icon]) => (
          <div key={key} className="grid grid-cols-[6.5rem_1fr] items-center">
            <dt className={row}><Icon className="size-3.5" />{label}</dt>
            <dd className={`${row} text-neutral-200`}>
              {key === "founders" && details.founders && <Avatar seed={details.founders} />}
              {details[key] ?? "—"}
            </dd>
          </div>
        ))}
      </dl>

      <section className="border-t border-white/10 p-3">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-neutral-100">Overview</h3>
          <div className="flex gap-4">
            <span className={row}><CreditCard className="size-3.5" />Change Card</span>
            <span className={row}><RefreshCw className="size-3.5" />Refresh</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {metrics.map((m) => (
            <article key={m.title} className="min-w-0 rounded-lg border border-white/10">
              <h4 className="border-b border-white/10 px-3 py-2 text-neutral-200">{m.title}</h4>
              <div className="p-3">
                <p className="flex items-center gap-2">
                  <span className={`text-lg ${m.good ? "text-green-400" : "text-neutral-100"}`}>{m.value}</span>
                  <span className={`rounded px-1.5 text-[10px] ${m.good ? "bg-green-500/10 text-green-400" : "bg-white/10"}`}>{m.badge}</span>
                </p>
                <p className="mt-2 line-clamp-2 text-[11px] text-neutral-500">{m.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </aside>
  );
}