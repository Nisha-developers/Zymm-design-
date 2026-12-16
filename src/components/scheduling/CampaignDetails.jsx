import Field from "./Field";
import AudienceSelect from "./AudienceSelect";

export default function CampaignDetails({ form, update, emails, audiences }) {
  return (
    <section className="space-y-5 p-5">
      <h3 className="text-xs font-semibold text-gray-500">DETAILS & AUDIENCE</h3>

      <Field label="Add Campaign Name">
        <input
          aria-label="Campaign name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm"
        />
      </Field>

      <Field label="Email Address">
        <select
          aria-label="Email address"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm"
        >
          {emails.map((e) => (
            <option key={e.address} value={e.address}>{e.label} ({e.address})</option>
          ))}
        </select>
      </Field>

      <hr className="border-gray-200" />

      <Field label="Audience Segment">
        <AudienceSelect audiences={audiences} value={form.audience} onChange={(a) => update("audience", a)} />
      </Field>
    </section>
  );
}