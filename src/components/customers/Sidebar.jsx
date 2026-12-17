import { House, Inbox, Search, MessageSquare, Landmark, Users, ArrowLeftRight, Workflow,
  SquareCheck, CircleDollarSign, ReceiptText, FileText, LayoutGrid, CircleEllipsis,
  PanelLeft, ChevronsUpDown, Ellipsis } from "lucide-react";
import Avatar from "./Avatar";

const groups = [
  ["", [["Home", House], ["Inbox", Inbox], ["Search", Search], ["Messages", MessageSquare]]],
  ["Company", [["Balances", Landmark], ["Customers", Users], ["Transactions", ArrowLeftRight], ["Workflows", Workflow], ["Tasks", SquareCheck]]],
  ["Spaces", [["Payments", CircleDollarSign], ["Billing", ReceiptText], ["Reporting", FileText], ["Apps", LayoutGrid], ["More", CircleEllipsis]]],
];

export default function Sidebar({ open = false, onClose }) {
  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-30 bg-black/60 lg:hidden" />}
      <aside className={`${open ? "flex" : "hidden"} fixed inset-y-0 left-0 z-40 w-52 shrink-0 flex-col border-r border-white/10 bg-neutral-950 lg:static lg:flex lg:w-44 xl:w-52`}>
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-white/10 px-3 text-neutral-100">
          <Avatar seed="Evergreen" square />Evergreen
          <ChevronsUpDown className="size-3 text-neutral-500" />
          <button onClick={onClose} aria-label="Close menu" className="ml-auto">
            <PanelLeft className="size-3.5" />
          </button>
        </div>
        <nav className="flex-1 space-y-4 overflow-y-auto p-2">
          {groups.map(([title, items]) => (
            <div key={title}>
              {title && <p className="px-2 pb-1 text-[11px] text-neutral-500">{title} ▾</p>}
              {items.map(([label, Icon]) => (
                <p key={label} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${label === "Customers" ? "bg-white/10 text-white" : ""}`}>
                  <Icon className="size-3.5" />{label}
                </p>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex h-10 shrink-0 items-center gap-2 border-t border-white/10 px-3 text-neutral-200">
          <Avatar seed="Louis Cooper" />Louis Cooper<Ellipsis className="ml-auto size-3.5" />
        </div>
      </aside>
    </>
  );
}