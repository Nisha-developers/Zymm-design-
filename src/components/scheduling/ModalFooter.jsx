export default function ModalFooter({ onCancel }) {
  return (
    <footer className="flex justify-end gap-5 border-t border-gray-200 p-5">
      <button type="button" onClick={onCancel} className="text-sm font-medium underline">Cancel</button>
      <button type="submit" className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-medium text-white hover:bg-orange-600">Save</button>
    </footer>
  );
}