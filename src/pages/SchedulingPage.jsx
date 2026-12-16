import { useState } from "react";
import SchedulingModal from "../components/scheduling/SchedulingModal";

const emails = [{ label: "Customer Support", address: "fikristoresupport@mail.com" }];

const audiences = [
  { id: 1, name: "Design Audience", language: "English", location: "Singapore", age: "24-40", gender: "Male" },
  { id: 2, name: "Design Audience", language: "English", location: "Malaysia", age: "24-40", gender: "Female" },
  { id: 3, name: "Design Audience", language: "English", location: "Vietnam", age: "24-40", gender: "Male" },
];

export default function SchedulingPage() {
  const [open, setOpen] = useState(true);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg bg-orange-500 px-4 py-2 text-white">
        Schedule campaign
      </button>
      {open && (
        <SchedulingModal
          emails={emails}
          audiences={audiences}
          onClose={() => setOpen(false)}
          onSave={(data) => { console.log(data); setOpen(false); }}
        />
      )}
    </main>
  );
}