export default function Preview({ chart }) {
  return (
    <div aria-hidden className="flex aspect-[2/1] gap-2 overflow-hidden rounded-t-md border border-b-0 border-zinc-200 bg-white p-2">
      <div className="w-1/6 space-y-1.5">
        {[...Array(7)].map((_, i) => <div key={i} className="h-1 rounded bg-zinc-200" />)}
      </div>
      <div className="flex-1 space-y-2">
        <div className="h-1.5 w-1/3 rounded bg-zinc-300" />
        {chart ? (
          <svg viewBox="0 0 100 40" className="w-full text-zinc-400" fill="none" stroke="currentColor">
            <polyline points="0,35 12,28 22,31 35,18 48,24 60,12 74,20 86,8 100,4" />
          </svg>
        ) : (
          [...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-sky-300" />
              <span className="h-1 flex-1 rounded bg-zinc-200" />
              <span className="h-1 w-1/5 rounded bg-zinc-100" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}