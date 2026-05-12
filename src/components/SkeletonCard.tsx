export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-border bg-bg-card p-3 shadow-card">
      <div className="h-40 rounded-md bg-gray-200" />
      <div className="mt-3 h-4 w-3/4 rounded bg-gray-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-gray-200" />
      <div className="mt-3 h-8 rounded bg-gray-200" />
    </div>
  );
}
