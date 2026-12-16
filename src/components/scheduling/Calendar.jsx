import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Calendar({ value, onChange }) {
  const [view, setView] = useState(new Date(value.getFullYear(), value.getMonth(), 1));
  const year = view.getFullYear();
  const month = view.getMonth();
  const offset = view.getDay();
  const days = Array.from({ length: 42 }, (_, i) => new Date(year, month, i - offset + 1));
  const move = (step) => setView(new Date(year, month + step, 1));

  return (
    <div className="rounded-xl border border-gray-200 p-3">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} aria-label="Previous month"><ChevronLeft className="h-4 w-4" /></button>
        <span className="text-sm font-semibold">{view.toLocaleString("en-US", { month: "long", year: "numeric" })}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next month"><ChevronRight className="h-4 w-4" /></button>
      </div>
      <div className="grid grid-cols-7 place-items-center gap-y-1 text-sm">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="text-xs text-gray-500">{d}</span>
        ))}
        {days.map((day) => {
          const selected = day.toDateString() === value.toDateString();
          return (
            <button
              type="button"
              key={day.toISOString()}
              onClick={() => { onChange(day); setView(new Date(day.getFullYear(), day.getMonth(), 1)); }}
              aria-label={day.toDateString()}
              aria-pressed={selected}
              className={`h-8 w-8 rounded-full ${selected ? "border border-gray-400" : "hover:bg-gray-100"} ${day.getMonth() !== month ? "text-gray-300" : "text-gray-900"}`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}