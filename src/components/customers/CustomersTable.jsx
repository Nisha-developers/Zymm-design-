import {
  Building2, CircleUser, Users, CircleDollarSign, Calendar,
  ChevronsUpDown, Ellipsis, ListFilter, Sigma,
} from "lucide-react";
import Avatar, { AvatarStack } from "./Avatar";

const columns = [
  ["Account", Building2, "w-[23%]"],
  ["Lead", CircleUser, "w-[21%]"],
  ["Team", Users, "w-[19%]"],
  ["Amount", CircleDollarSign, "w-[19%]"],
  ["Start Date", Calendar, "w-[18%]"],
];
const footer = ["Total: 120 accounts", "Count", "Count", "Sum: $20,530,760.90", "Count"];
const cell = "h-8 border-b border-r border-white/10 px-3 last:border-r-0";
const flex = "flex items-center gap-2";

export default function CustomersTable({ rows }) {
  return (
    <div className="min-h-0 flex-1 overflow-auto">
      <table className="h-full w-full min-w-[720px] table-fixed border-separate border-spacing-0 whitespace-nowrap">
        <thead className="sticky top-0 z-10 bg-neutral-950">
          <tr>
            {columns.map(([label, Icon, width]) => (
              <th key={label} className={`${cell} ${width} text-left font-normal`}>
                <span className="flex items-center justify-between">
                  <span className={flex}><Icon className="size-3.5" />{label}</span>
                  {label === "Amount" && <ListFilter className="size-3.5" />}
                </span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-neutral-200">
          {rows.map((row) => (
            <tr key={row.id} className="group hover:bg-white/[0.06]">
              <td className={cell}>
                <span className="flex items-center justify-between">
                  <span className={`${flex} min-w-0`}>
                    <Avatar seed={row.account} square />
                    <span className="truncate">{row.account}</span>
                  </span>
                  <Ellipsis className="size-3.5 shrink-0 opacity-0 group-hover:opacity-100" />
                </span>
              </td>
              <td className={cell}>
                <span className="flex items-center justify-between">
                  <span className={flex}><Avatar seed={row.lead} />{row.lead}</span>
                  <ChevronsUpDown className="size-3 text-neutral-600" />
                </span>
              </td>
              <td className={cell}>
                <span className="flex items-center justify-between">
                  <AvatarStack count={row.team} offset={row.id} />
                  <ChevronsUpDown className="size-3 text-neutral-600" />
                </span>
              </td>
              <td className={cell}>
                <span className={`${flex} tabular-nums`}>
                  <CircleDollarSign className="size-3.5 text-neutral-500" />{row.amount}
                </span>
              </td>
              <td className={cell}>
                <span className={flex}>
                  <Calendar className="size-3.5 text-neutral-500" />{row.date}
                </span>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot className="sticky bottom-0 bg-neutral-950">
          <tr>
            {footer.map((text, i) => (
              <td key={i} className="h-10 border-r border-t border-white/10 px-3 last:border-r-0">
                <span className={flex}><Sigma className="size-3.5" />{text}</span>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}