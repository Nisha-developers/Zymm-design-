import { useState } from "react";
import ModalHeader from "./ModalHeader";
import CampaignDetails from "./CampaignDetails";
import ActiveDates from "./ActiveDates";
import ModalFooter from "./ModalFooter";

export default function SchedulingModal({ emails, audiences, onClose, onSave }) {
  const [form, setForm] = useState({
    name: "Summer Sale",
    email: emails[0].address,
    audience: null,
    date: new Date(2024, 5, 2),
    start: { time: "09:00", period: "AM" },
    end: { time: "13:00", period: "PM" },
  });
  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onSubmit={(e) => { e.preventDefault(); onSave(form); }}
        className="mx-auto max-w-2xl rounded-2xl bg-white shadow-2xl"
      >
        <ModalHeader onClose={onClose} />
        <div className="grid md:grid-cols-2">
          <CampaignDetails form={form} update={update} emails={emails} audiences={audiences} />
          <ActiveDates form={form} update={update} />
        </div>
        <ModalFooter onCancel={onClose} />
      </form>
    </div>
  );
}