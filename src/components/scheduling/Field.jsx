export default function Field({ label, children }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-gray-900">{label}</p>
      {children}
    </div>
  );
}