
import { X } from "lucide-react";

export default function CardHeader({ name, summary, onDismiss }) {
  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-xl text-gray-700" aria-hidden="true">
          {name[0]}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={`Dismiss ${name} integration`}
          className="text-gray-400 transition hover:text-gray-700"
        >
          <X size={15} />
        </button>
      </div>
      <h2 className="text-[15px] font-semibold text-gray-900">Connect Untitled UI to {name}</h2>
      <p className="mt-1 text-[12px] leading-[1.6] text-gray-600">{summary}</p>
    </>
  );
}