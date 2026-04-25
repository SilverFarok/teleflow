export function LoadingPanel({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="rounded border border-line bg-white p-5 shadow-soft">
      <div className="flex items-center gap-3 text-sm text-slate-600">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-ink" />
        {label}
      </div>
    </div>
  );
}
