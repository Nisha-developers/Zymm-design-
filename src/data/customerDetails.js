const rows = `Global Dynamics Corp|John Sir|5
Innovatech Industries|Michael Smith|4
Pioneer Technologies|Emily Johnson|6
Heritage Manufacturing|Sarah Davis|1
Summit Software Systems|Chris Wilson|3
Apex Consulting Group|Daniel Garcia|3
Vertex Financial Services|James Lee|4
Evergreen Logistics|Sarah Davis|3
Crestview Communications|Daniel Garcia|3
Legacy Health Solutions|Patricia Harris|5
Frontier Energy Corp|Robert Clark|4
Noble Industries|Mary Lewis|5
Summit Software Systems|William Walker|3
Apex Consulting Group|Linda Hall|3
Evergreen Logistics|John Sir|4
Crestview Communications|Emily Johnson|1
Legacy Health Solutions|Chris Wilson|4
Frontier Energy Corp|Robert Clark|2
Noble Industries|Mary Lewis|3
Noble Industries|Linda Hall|3`;

export const customers = rows.split("\n").map((r, id) => {
  const [name, lead, team] = r.split("|");
  return { id, name, lead, team: Number(team) };
});

export const colors = ["#8b5cf6", "#ec4899", "#3b82f6", "#f59e0b", "#10b981", "#ef4444"];