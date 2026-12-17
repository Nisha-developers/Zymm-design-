import Sidebar from "../components/customers/Sidebar";
import TopBar from "../components/customers/TopBar";
import CustomersTable from "../components/customers/CustomersTable";
import { customers } from "../data/customers";

export default function CustomersPage() {
  return (
    <div className="flex h-dvh overflow-hidden bg-neutral-950 text-xs text-neutral-400">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <CustomersTable rows={customers} />
      </main>
    </div>
  );
}