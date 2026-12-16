const make = (id, name, color, summary, permissions) => ({ id, name, color, summary, permissions });

export const integrations = [
  make("notely", "Notely", "bg-indigo-600", "Turn meetings into tidy, searchable notes.", ["Read meeting transcripts", "Create notes in your workspace", "Tag action items"]),
  make("shipyard", "Shipyard", "bg-emerald-600", "Deploy your project straight from the dashboard.", ["View your repositories", "Trigger deployments", "Read build logs"]),
  make("palette", "Palette", "bg-rose-600", "Keep colours and type styles in sync.", ["Read design tokens", "Update shared styles", "Export assets"]),
  make("inboxly", "Inboxly", "bg-amber-600", "Send campaign updates to your audience.", ["Access contact lists", "Draft emails", "Read delivery reports"]),
  make("chartline", "Chartline", "bg-sky-600", "See how your product is being used.", ["Read usage events", "Build dashboards", "Share weekly reports"]),
  make("voxa", "Voxa", "bg-violet-600", "Add natural voiceovers to product demos.", ["Read product copy", "Generate audio files", "Save to your library"]),
];