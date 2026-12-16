import { CheckCircle2, Languages, MapPin, CalendarRange, User } from "lucide-react";

export default function AudienceCard({ audience, selected, onSelect }) {
  const details = [
    [Languages, audience.language],
    [MapPin, audience.location],
    [CalendarRange, audience.age],
    [User, audience.gender],
  ];

  return (
    <button
      type="button"
      onClick={() => onSelect(audience)}
      aria-pressed={selected}
      className={`w-full rounded-lg border p-3 text-left ${selected ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:bg-gray-50"}`}
    >
      <span className="flex items-center justify-between text-sm font-semibold">
        {audience.name}
        {selected && <CheckCircle2 className="h-4 w-4 fill-gray-900 text-white" />}
      </span>
      <span className="mt-2 grid grid-cols-2 gap-1 text-xs text-gray-600">
        {details.map(([Icon, text]) => (
          <span key={text} className="flex items-center gap-1.5">
            <Icon className="h-3.5 w-3.5" /> {text}
          </span>
        ))}
      </span>
    </button>
  );
}