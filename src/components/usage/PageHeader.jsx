export default function PageHeader() {
  return (
    <div className="flex flex-col gap-4 bg-zinc-50 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div>
        <h1 className="text-2xl font-medium">Data Usage</h1>
        <p className="mt-1 text-xs text-zinc-500">Manage your data plan and adjust the data usage of all your current hosting websites.</p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-full bg-zinc-900 px-4 py-2 text-xs text-white">Manage Limit</button>
        <button className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs">Learn more</button>
      </div>
    </div>
  );
}