export default function NotFound() {
  return (
    <main className="min-h-screen p-6 text-white">
      <div className="mx-auto flex max-w-xl flex-col gap-3 rounded-3xl border border-white/10 bg-black/30 p-8 shadow-2xl">
        <p className="text-xs uppercase tracking-[0.35em] text-violet-200/80">404</p>
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="text-sm text-slate-300">The requested page could not be found.</p>
      </div>
    </main>
  );
}
