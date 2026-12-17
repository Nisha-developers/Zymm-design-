import { useState } from "react";
import Sidebar from "../components/customers/Sidebar";
import TopBar from "../components/customers/TopBar";
import CustomersTable from "../components/customers/CustomersTable";
import { customers } from "../data/customers";

export default function CustomersPage() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="h-dvh bg-[#1c1c1c] xl:p-8">
      <div className="flex h-full overflow-hidden bg-neutral-950 text-xs text-neutral-400">
        <Sidebar open={menu} onClose={() => setMenu(false)} />
        <main className="flex min-w-0 flex-1 flex-col">
          <TopBar onMenu={() => setMenu(true)} />
          <CustomersTable rows={customers} />
        </main>
      </div>
    </div>
  );
}