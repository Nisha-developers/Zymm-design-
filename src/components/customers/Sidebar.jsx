import {
  House, Inbox, Search, MessageSquare, Landmark, Users, ArrowLeftRight,
  Workflow, CircleCheck, CreditCard, ReceiptText, ChartColumn, LayoutGrid,
  CirclePlus, Ellipsis, PanelLeft, ChevronsUpDown,
} from "lucide-react";
import Avatar from "./Avatar";

const groups = [
  { items: [["Home", House], ["Inbox", Inbox], ["Search", Search], ["Messages", MessageSquare]] },
  {
    title: "Company",
    items: [["Balances", Landmark], ["Customers", Users], ["Transactions", ArrowLeftRight],
      ["Workflows", Workflow], ["Tasks", CircleCheck]],
  },
  {
    title: "Spaces",
    items: [["Payments", CreditCard], ["Billing", ReceiptText], ["Reporting", ChartColumn],
      ["Apps", LayoutGrid], ["More", CirclePlus]],
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-48 shrink-0 flex-col border-r border-white/10 md:flex">
      <div className="flex h-11 items-center justify-between border-b border-white/10 px-3">
        <span className="flex items-center gap-2 font-medium text-neutral-100">
          <Avatar seed="Evergreen" square />
          Evergreen
          <ChevronsUpDown className="size-3 text-neutral-500" />
        </span>
        <PanelLeft className="size-3.5 text-neutral-500" />
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto p-2">
        {groups.map((group, i) => (
          <div key={i}>
            {group.title && (
              <p className="px-2 pb-1 text-[11px] text-neutral-500">{group.title} ▾</p>
            )}
            {group.items.map(([label, Icon]) => (
              <a
                key={label}
                href="#"
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-white/5 ${
                  label === "Customers" ? "bg-white/10 text-white" : ""
                }`}
              >
                <Icon className="size-3.5" />
                {label}
              </a>
            ))}
          </div>
        ))}
      </nav>

      <div className="flex h-10 items-center justify-between border-t border-white/10 px-3">
        <span className="flex items-center gap-2 text-neutral-200">
          <Avatar seed="Louis Cooper" />
          Louis Cooper
        </span>
        <Ellipsis className="size-3.5" />
      </div>
    </aside>
  );
}