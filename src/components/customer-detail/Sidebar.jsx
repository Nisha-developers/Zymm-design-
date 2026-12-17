import { House, Inbox, Search, MessageSquare, Landmark, Users, ArrowLeftRight, Workflow,
  CircleCheck, CircleDollarSign, ReceiptText, ChartColumn, LayoutGrid, CircleEllipsis,
  PanelLeft, ChevronsUpDown, Ellipsis } from "lucide-react";
import { Dot, Item } from "./ui";

const groups = [
  ["", [["Home", House], ["Inbox", Inbox], ["Search", Search], ["Messages", MessageSquare]]],
  ["Company", [["Balances", Landmark], ["Customers", Users], ["Transactions", ArrowLeftRight], ["Workflows", Workflow], ["Tasks", CircleCheck]]],
  ["Spaces", [["Payments", CircleDollarSign], ["Billing", ReceiptText], ["Reporting", ChartColumn], ["Apps", LayoutGrid], ["More", CircleEllipsis]]],
];

export default function Sidebar() {
  return (
    <aside className="flex w-[195px] shrink-0 flex-col border-r border-[#222]">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-[#222] px-4 text-neutral-100">
        <Dot seed="Evergreen" square />Evergreen
        <ChevronsUpDown className="size-3 text-neutral-500" />
        <PanelLeft className="ml-auto size-4 text-neutral-500" />
      </div>
      <nav className="flex-1 space-y-4 px-2 pt-3">
        {groups.map(([title, items]) => (
          <div key={title}>
            {title && <p className="px-2 pb-1 text-xs text-neutral-500">{title} ▾</p>}
            {items.map(([label, Icon]) => (
              <Item key={label} icon={Icon} className={`h-[34px] rounded-md px-2 ${label === "Customers" ? "bg-[#1d1d1d] text-white" : ""}`}>{label}</Item>
            ))}
          </div>
        ))}
      </nav>
      <div className="flex h-11 shrink-0 items-center gap-2 border-t border-[#222] px-4 text-neutral-200">
        <Dot seed="Louis" />Louis Cooper<Ellipsis className="ml-auto size-4" />
      </div>
    </aside>
  );
}