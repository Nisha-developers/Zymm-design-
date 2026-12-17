import { useNavigate } from "react-router-dom";
import Sidebar from "../components/customers/Sidebar";
import DetailPanel from "../components/customers/DetailPanel";
import { TitleBar, FilterBar } from "../components/customer-detail/DetailTopBar";
import CompactTable from "../components/customer-detail/CompactTable";
import { customers } from "../data/customers";

export default function CustomerDetailPage() {
  const navigate = useNavigate();
  const customer = customers[6]; // Vertex Financial Services

  return (
    <div className="flex h-dvh overflow-hidden bg-neutral-950 text-xs text-neutral-400">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">
        <TitleBar />
        <div className="relative flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">
            <FilterBar />
            <CompactTable rows={customers} selectedId={customer.id} />
          </div>
          <DetailPanel customer={customer} onClose={() => navigate("/")} />
        </div>
      </main>
    </div>
  );
}