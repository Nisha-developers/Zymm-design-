import Calendar from "./Calendar";
import TimeInput from "./TimeInput";

export default function ActiveDates({ form, update }) {
  return (
    <section className="space-y-4 border-t border-gray-200 p-5 md:border-l md:border-t-0">
      <h3 className="text-xs font-semibold text-gray-500">ACTIVE DATES</h3>
      <Calendar value={form.date} onChange={(d) => update("date", d)} />
      <div className="grid grid-cols-2 gap-3">
        <TimeInput label="Start Time" value={form.start} onChange={(v) => update("start", v)} />
        <TimeInput label="End Time" value={form.end} onChange={(v) => update("end", v)} />
      </div>
    </section>
  );
}