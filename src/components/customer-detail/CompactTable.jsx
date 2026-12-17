import { Building2, CircleUser, Users, ChevronsUpDown, Ellipsis, Sigma } from "lucide-react";
import Avatar, { AvatarStack } from "../customers/Avatar";

const columns = [
  ["Account", Building2, "w-[40%]"],
  ["Lead", CircleUser, "w-[34%]"],
  ["Team", Users, "w-[26%]"],
];
const cell = "h-8 border-b border-r border-white/10 px-3";
const flex = "flex items-center gap-2";
const between = "flex items-center justify-between";

export default function CompactTable({ rows, selectedId }) {
  return (
    <div className="min-h-0 flex-1 overflow-auto">
      <table className="h-full w-full min-w-[420px] table-fixed border-separate border-spacing-0 whitespace-nowrap">
        <thead className="sticky top-0 bg-neutral-950">
          <tr>
            {columns.map(([label, Icon, width]) => (
              <th key={label} className={`${cell} ${width} text-left font-normal`}>
                <span className={flex}><Icon className="size-3.5" />{label}</span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-neutral-200">
          {rows.map((r) => (
            <tr key={r.id} className={r.id === selectedId ? "bg-white/[0.08]" : ""}>
              <td className={cell}>
                <span className={between}>
                  <span className={`${flex} min-w-0`}>
                    <Avatar seed={r.account} square />
                    <span className="truncate">{r.account}</span>
                  </span>
                  {r.id === selectedId && <Ellipsis className="size-3.5 shrink-0" />}
                </span>
              </td>
              <td className={cell}>
                <span className={between}>
                  <span className={flex}><Avatar seed={r.lead} />{r.lead}</span>
                  <ChevronsUpDown className="size-3 text-neutral-600" />
                </span>
              </td>
              <td className={cell}>
                <AvatarStack count={r.team} offset={r.id} />
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot className="sticky bottom-0 bg-neutral-950">
          <tr>
            {["Total: 120 accounts", "Count", "Count"].map((text, i) => (
              <td key={i} className="h-10 border-r border-t border-white/10 px-3">
                <span className={flex}><Sigma className="size-3.5" />{text}</span>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}