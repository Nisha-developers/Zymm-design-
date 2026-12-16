import { BookOpen, ChevronRight, Code2, Copy, Link2 } from "lucide-react";
import { useState } from "react";
import CardHeader from "./CardHeader";
import PermissionList from "./PermissionList";

const resourceButton =
  "flex items-center gap-1 rounded-md border border-gray-200 px-2.5 py-1.5 text-[10px] font-medium text-gray-600 hover:bg-gray-50";

export default function IntegrationCard({ app, connected, onToggle, onDismiss }) {
  const [copyStatus, setCopyStatus] = useState("");
  const integrationUrl = `untitledui.com/integrations/${app.id}`;

  const copyIntegrationUrl = async () => {
    try {
      await navigator.clipboard.writeText(`https://${integrationUrl}`);
      setCopyStatus("Integration URL copied.");
    } catch (error) {
      console.error("Could not copy integration URL.", error);
      setCopyStatus("Could not copy integration URL.");
    }
  };

  return (
    <article className="w-full max-w-[370px] overflow-hidden rounded-2xl border-6 border-gray-200 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
      <div className="flex min-h-[680px] flex-col p-4">
        <CardHeader {...app} onDismiss={onDismiss} />

        <div className="my-5 border-t border-dashed border-gray-200" />

        <PermissionList items={app.permissions} />

        <div className="mt-5 flex gap-2">
          <a href="#docs" className={resourceButton}><BookOpen size={11} />Documentation</a>
          <a href="#source" className={resourceButton}><Code2 size={11} />Source</a>
        </div>

        <div className="flex-1" />

        <div className="my-4 flex items-center justify-between border-y border-dashed border-gray-200 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Link2 size={12} className="shrink-0 text-gray-400" />
            <span className="truncate text-[10px] text-gray-600">{integrationUrl}</span>
            <ChevronRight size={11} className="shrink-0 text-gray-400" />
          </div>
          <button
            type="button"
            aria-label="Copy integration URL"
            title={copyStatus || "Copy integration URL"}
            onClick={copyIntegrationUrl}
            className="ml-2 text-gray-400 hover:text-gray-700"
          >
            <Copy size={12} />
          </button>
          <span className="sr-only" aria-live="polite">{copyStatus}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <a href="#docs" className={resourceButton}><BookOpen size={11} />Documentation</a>
            <a href="#source" className={resourceButton}><Code2 size={11} />Source</a>
          </div>
          <button
            type="button"
            onClick={() => onToggle(app.id)}
            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-[10px] font-medium text-gray-800 transition hover:bg-gray-100"
          >
            {connected ? "Disconnect" : "Connect"}
          </button>
        </div>
      </div>
    </article>
  );
}