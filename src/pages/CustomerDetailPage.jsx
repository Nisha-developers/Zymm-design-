import { useState } from "react";
import { Menu, Users, Plus, Share2, HelpCircle, Settings } from "lucide-react";
import Sidebar from "../components/customer-detail/Sidebar";
import AccountsTable from "../components/customer-detail/Table";
import DetailPanel from "../components/customer-detail/Panel";
import { Stack } from "../components/customer-detail/Avatars";
import { customers } from "../data/customerDetails.js";

export default function CustomerDetailPage() {
  const [selectedId, setSelectedId] = useState(6);
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#0c0c0c] text-xs text-zinc-400 2xl:text-sm">
      <Sidebar open={menu} onClose={() => setMenu(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-3 border-b border-white/10 px-3">
          <button aria-label="Open menu" onClick={() => setMenu(true)} className="md:hidden"><Menu className="size-5" /></button>
          <h1 className="flex flex-1 items-center gap-2 text-white"><Users className="size-3.5" />Customers</h1>
          <button className="flex items-center gap-1"><Plus className="size-3.5" />Customer</button>
          <button className="flex items-center gap-1"><Share2 className="size-3.5" />Share</button>
          <span className="max-sm:hidden"><Stack count={3} /></span>
          <HelpCircle className="size-3.5 max-sm:hidden" />
          <Settings className="size-3.5 max-sm:hidden" />
        </header>
        <main className="flex min-h-0 flex-1">
          <AccountsTable rows={customers} selectedId={selectedId}
            onSelect={(id) => { setSelectedId(id); setPanel(true); }} />
          <DetailPanel customer={customers[selectedId]} open={panel} onClose={() => setPanel(false)} />
        </main>
      </div>
    </div>
  );
}