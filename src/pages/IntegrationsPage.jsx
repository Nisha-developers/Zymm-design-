import { useState } from "react";
import IntegrationCard from "../components/integrations/IntegrationCard";
import { integrations } from "../data/integrations";

export default function IntegrationsPage() {
  const [connected, setConnected] = useState([]);
  const [dismissed, setDismissed] = useState([]);
  const toggle = (id) =>
    setConnected((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Integrations</h1>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {integrations
            .filter((app) => !dismissed.includes(app.id))
            .map((app) => (
              <IntegrationCard
                key={app.id}
                app={app}
                connected={connected.includes(app.id)}
                onToggle={toggle}
                onDismiss={() =>
                  setDismissed((list) => (list.includes(app.id) ? list : [...list, app.id]))
                }
              />
            ))}
        </div>
      </div>
    </main>
  );
}