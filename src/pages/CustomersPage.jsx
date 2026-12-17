import { useEffect, useState } from "react";
import { Users, Plus, Share, CircleHelp, Settings } from "lucide-react";
import Sidebar from "../components/customer-detail/Sidebar";
import Table from "../components/customer-detail/Table";
import Panel from "../components/customer-detail/Panel";
import { Stack, Item } from "../components/customer-detail/ui";

const W = 1589;
const H = 1209;
const getScale = () => Math.min(window.innerWidth / W, window.innerHeight / H);

export default function CustomerDetailPage() {
  const [scale, setScale] = useState(getScale);

  useEffect(() => {
    const resize = () => setScale(getScale());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className="relative h-dvh overflow-hidden bg-[#1c1c1c]">
      <div
        className="absolute left-1/2 top-1/2 p-[72px] text-[13px] text-neutral-400"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <div className="flex h-full overflow-hidden bg-[#0c0c0c]">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <header className="flex h-11 items-center gap-5 border-b border-[#222] px-4">
              <Item icon={Users} className="mr-auto text-neutral-100">Customers</Item>
              <Item icon={Plus}>Customer</Item>
              <Item icon={Share}>Share</Item>
              <Stack n={4} />
              <CircleHelp className="size-4" />
              <Settings className="size-4" />
            </header>
            <div className="flex divide-x divide-[#222]">
              <Table />
              <Panel />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}