import { Building2, CircleUser, Users, ChevronsUpDown, Ellipsis, Sigma, ListFilter, Calendar, Plus } from "lucide-react";
import { Dot, Stack, Item } from "./ui";

const rows = `Global Dynamics Corp|John Sir|6
Innovatech Industries|Michael Smith|6
Pioneer Technologies|Emily Johnson|8
Heritage Manufacturing|Sarah Davis|1
Summit Software Systems|Chris Wilson|5
Apex Consulting Group|Daniel Garcia|4
Vertex Financial Services|James Lee|6
Evergreen Logistics|Sarah Davis|5
Crestview Communications|Daniel Garcia|4
Legacy Health Solutions|Patricia Harris|7
Frontier Energy Corp|Robert Clark|6
Noble Industries|Mary Lewis|6
Summit Software Systems|William Walker|4
Apex Consulting Group|Linda Hall|5
Evergreen Logistics|John Sir|5
Crestview Communications|Emily Johnson|1
Legacy Health Solutions|Chris Wilson|5
Frontier Energy Corp|Robert Clark|3
Noble Industries|Mary Lewis|5
Noble Industries|Linda Hall|5`.split("\n").map((r) => r.split("|"));

const grid = "grid grid-cols-[295px_220px_120px] [&>*]:flex [&>*]:items-center [&>*]:border-r [&>*]:border-[#222] [&>*]:px-3";

export default function Table() {
  return (
    <div className="w-[635px] shrink-0">
      <div className="flex h-12 items-center gap-3 border-b border-[#222] px-3">
        <Item icon={ListFilter}>Filters:</Item>
        <div className="flex divide-x divide-[#333] rounded-md border border-[#333] text-neutral-200">
          <Item icon={Calendar} className="px-2 py-1">Start Date</Item>
          <span className="px-2 py-1">Is Within</span>
          <Item icon={Calendar} className="px-2 py-1">Feb, 2027</Item>
        </div>
        <Plus className="size-4" />
      </div>

      <div className={`${grid} h-11 border-b border-[#222]`}>
        <Item icon={Building2}>Account</Item>
        <Item icon={CircleUser}>Lead</Item>
        <Item icon={Users}>Team</Item>
      </div>

      {rows.map(([account, lead, team], i) => (
        <div key={i} className={`${grid} h-11 border-b border-[#222] text-neutral-200 ${i === 6 ? "bg-[#1b1b1b]" : ""}`}>
          <div className="gap-2">
            <Dot seed={account} square />{account}
            {i === 6 && <Ellipsis className="ml-auto size-4 text-neutral-500" />}
          </div>
          <div className="gap-2">
            <Dot seed={lead} />{lead}
            <ChevronsUpDown className="ml-auto size-3 text-neutral-600" />
          </div>
          <div><Stack n={Number(team)} offset={i} /></div>
        </div>
      ))}

      <div className={`${grid} h-11`}>
        <Item icon={Sigma}>Total: 120 accounts</Item>
        <Item icon={Sigma}>Count</Item>
        <Item icon={Sigma}>Count</Item>
      </div>
    </div>
  );
}