export function Flash({ message }: { message?: string }) {
  if (!message) return null;
  return <p role="status" className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200">{message}</p>;
}
