export default function Loading() {
  return (
    <div className="flex min-h-[70dvh] items-center justify-center pt-16" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-14">
          <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-primary-2 opacity-30 blur-md" />
          <span className="absolute inset-0 animate-spin rounded-2xl border-2 border-primary/20 border-t-primary" />
        </div>
        <span className="sr-only">Loading… / جارٍ التحميل…</span>
      </div>
    </div>
  );
}
