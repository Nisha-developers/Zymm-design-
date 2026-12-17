import TopNav from "../components/usage/TopNav";
import PageHeader from "../components/usage/PageHeader";
import TransferChart from "../components/usage/TransferChart";
import UsageList from "../components/usage/UsageList";

export default function DataUsage() {
  return (
    <div className="min-h-dvh bg-zinc-100 p-0 text-sm text-zinc-800">
      <div className="  overflow-hidden bg-white  sm:border sm:border-zinc-200">
        <TopNav />
        <PageHeader />
        <div className="bg-zinc-50 p-3 sm:p-5">
          <section className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
            <TransferChart />
            <UsageList />
          </section>
        </div>
      </div>
    </div>
  );
}