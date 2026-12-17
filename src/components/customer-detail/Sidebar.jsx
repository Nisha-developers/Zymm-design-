import { Home, Inbox, Search, MessageSquare, Scale, Users, ArrowLeftRight, Workflow, CheckSquare, CreditCard, Receipt, BarChart3, LayoutGrid, MoreHorizontal, PanelLeft, ChevronsUpDown } from "lucide-react";
import { Dot } from "./Avatars";

const groups = [
  { items: [["Home", Home], ["Inbox", Inbox], ["Search", Search], ["Messages", MessageSquare]] },
  { title: "Company", items: [["Balances", Scale], ["Customers", Users], ["Transactions", ArrowLeftRight], ["Workflows", Workflow], ["Tasks", CheckSquare]] },
  { title: "Spaces", items: [["Payments", CreditCard], ["Billing", Receipt], ["Reporting", BarChart3], ["Apps", LayoutGrid], ["More", MoreHorizontal]] },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-30 bg-black/60 md:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-56 flex-col border-r border-white/10 bg-[#111] transition-transform md:static md:w-14 md:translate-x-0 lg:w-48 xl:w-56 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-12 shrink-0 items-center gap-2 px-4 text-white">
          <Dot i={4} square className="size-4" />
          <span className="flex-1 md:hidden lg:block">Evergreen</span>
          <ChevronsUpDown className="size-3.5 md:hidden lg:block" />
          <PanelLeft className="size-3.5 md:hidden lg:block" />
        </div>
        <nav className="flex-1 space-y-4 overflow-y-auto px-2">
          {groups.map((g, n) => (
            <div key={n}>
              {g.title && <p className="px-2 pb-1 text-[11px] text-zinc-500 md:hidden lg:block">{g.title} ▾</p>}
              {g.items.map(([label, Icon]) => (
                <button key={label} title={label} onClick={onClose}
                  className={`flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-white/5 md:justify-center lg:justify-start ${label === "Customers" ? "bg-white/10 text-white" : ""}`}>
                  <Icon className="size-3.5 shrink-0" />
                  <span className="md:hidden lg:block">{label}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex h-11 shrink-0 items-center gap-2 border-t border-white/10 px-4">
          <Dot i={1} className="size-4" />
          <span className="flex-1 md:hidden lg:block">Louis Cooper</span>
          <MoreHorizontal className="size-3.5 md:hidden lg:block" />
        </div>
      </aside>
    </>
  );
}