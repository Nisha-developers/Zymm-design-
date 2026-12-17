import { Building2, CircleUser, Users, CircleDollarSign, Calendar,
  ChevronsUpDown, Ellipsis, ListFilter, Sigma } from "lucide-react";
import Avatar, { AvatarStack } from "./Avatar";

const columns = [
  ["Account", Building2, "w-[23%]"], ["Lead", CircleUser, "w-[20%]"], ["Team", Users, "w-[19%]"],
  ["Amount", CircleDollarSign, "w-[19%]"], ["Start Date", Calendar, "w-[19%]"],
];
const totals = ["Total: 120 accounts", "Count", "Count", "Sum: $20,530,760.90", "Count"];
const cell = "h-8 border-b border-r border-white/10 px-3 last:border-r-0";
const flex = "flex items-center gap-2";
const arrows = <ChevronsUpDown className="ml-auto size-3 shrink-0 text-neutral-600" />;

export default function CustomersTable({ rows }) {
  return (
    <>
      <ul className="min-h-0 flex-1 divide-y divide-white/10 overflow-y-auto md:hidden">
        {rows.map((r) => (
          <li key={r.id} className="space-y-2 p-3">
            <div className="flex items-center gap-2 text-sm text-neutral-100">
              <Avatar seed={r.account} square />
              <span className="min-w-0 flex-1 truncate">{r.account}</span>
              <span className="tabular-nums">${r.amount}</span>
            </div>
            <div className="flex items-center gap-2">
              <Avatar seed={r.lead} />
              <span className="mr-auto">{r.lead}</span>
              <AvatarStack count={r.team} offset={r.id} />
            </div>
            <p>{r.date}</p>
          </li>
        ))}
      </ul>

      <div className="hidden min-h-0 flex-1 overflow-auto md:block">
        <table className="h-full w-full min-w-[800px] table-fixed border-separate border-spacing-0 whitespace-nowrap">
          <thead className="sticky top-0 z-10 bg-neutral-950">
            <tr>
              {columns.map(([label, Icon, width]) => (
                <th key={label} className={`${cell} ${width} h-9 text-left font-normal`}>
                  <span className={flex}>
                    <Icon className="size-3.5" />{label}
                    {label === "Amount" && <ListFilter className="ml-auto size-3.5" />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-neutral-200">
            {rows.map((r) => (
              <tr key={r.id} className="group hover:bg-white/[0.07]">
                <td className={cell}>
                  <span className={flex}>
                    <Avatar seed={r.account} square />
                    <span className="truncate">{r.account}</span>
                    <Ellipsis className="ml-auto size-3.5 shrink-0 opacity-0 group-hover:opacity-100" />
                  </span>
                </td>
                <td className={cell}><span className={flex}><Avatar seed={r.lead} />{r.lead}{arrows}</span></td>
                <td className={cell}><span className={flex}><AvatarStack count={r.team} offset={r.id} />{arrows}</span></td>
                <td className={cell}><span className={flex}><CircleDollarSign className="size-3.5 text-neutral-500" />{r.amount}</span></td>
                <td className={cell}><span className={flex}><Calendar className="size-3.5 text-neutral-500" />{r.date}</span></td>
              </tr>
            ))}
          </tbody>
          <tfoot className="sticky bottom-0 bg-neutral-950">
            <tr>
              {totals.map((text, i) => (
                <td key={i} className="h-10 border-r border-white/10 px-3 last:border-r-0">
                  <span className={flex}><Sigma className="size-3.5" />{text}</span>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}