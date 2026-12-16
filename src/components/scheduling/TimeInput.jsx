export default function TimeInput({ label, value, onChange }) {
  return (
    <div className="space-y-1">
      <p className="text-sm font-medium">{label}</p>
      <div className="flex overflow-hidden rounded-lg border border-gray-200">
        <input
          aria-label={label}
          value={value.time}
          onChange={(e) => onChange({ ...value, time: e.target.value })}
          className="w-full min-w-0 px-3 py-2 text-sm"
        />
        <select
          aria-label={`${label} AM or PM`}
          value={value.period}
          onChange={(e) => onChange({ ...value, period: e.target.value })}
          className="border-l border-gray-200 px-2 text-sm"
        >
          <option>AM</option>
          <option>PM</option>
        </select>
      </div>
    </div>
  );
}