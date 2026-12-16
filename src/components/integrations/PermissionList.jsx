import { Check, ChevronRight } from "lucide-react";

export default function PermissionList({ items }) {
  return (
    <div>
      <h3 className="mb-3 text-[12px] font-medium text-gray-900">Untitled UI would like to</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check size={13} className="mt-0.5 shrink-0 text-emerald-600" />
            <span className="flex-1 text-[11px] leading-[1.4] text-gray-600">{item}</span>
            <ChevronRight size={13} className="shrink-0 text-gray-400" />
          </li>
        ))}
      </ul>
    </div>
  );
}