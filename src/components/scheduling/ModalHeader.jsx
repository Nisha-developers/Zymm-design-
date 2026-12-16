import { CalendarDays, X } from "lucide-react";

export default function ModalHeader({ onClose }) {
  return (
    <header className="flex items-start gap-3 border-b border-gray-200 p-5">
      <CalendarDays className="h-9 w-9 text-orange-500" />
      <div className="flex-1">
        <h2 id="modal-title" className="text-lg font-semibold text-gray-900">Scheduling & Audience</h2>
        <p className="text-sm text-gray-500">We have an update on your recent order.</p>
      </div>
      <button type="button" onClick={onClose} aria-label="Close">
        <X className="h-5 w-5 text-gray-500" />
      </button>
    </header>
  );
}