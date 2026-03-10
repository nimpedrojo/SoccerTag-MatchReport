export function ValidationFeedback({ message }: { message?: string }) {
  if (!message) return null;
  return <div className="text-red-400 text-sm">{message}</div>;
}
