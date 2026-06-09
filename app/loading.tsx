export default function Loading() {
  return (
    <main className="min-h-screen p-4 text-slate-100 lg:p-6 pb-24 md:pb-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl md:flex-row lg:p-6">
        
        {/* Skeleton Sidebar */}
        <aside className="hidden md:flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/30 p-4 md:w-20 lg:w-72 md:sticky md:top-6 md:h-[calc(100vh-3rem)]">
          <div className="flex items-center gap-3 px-2">
            <div className="h-10 w-10 rounded-2xl bg-white/10 animate-pulse shrink-0" />
            <div className="hidden lg:block space-y-2 overflow-hidden">
              <div className="h-3 w-16 rounded bg-white/10 animate-pulse" />
              <div className="h-4 w-24 rounded bg-white/10 animate-pulse" />
            </div>
          </div>
          <div className="mt-2 h-14 rounded-2xl border border-white/5 bg-white/5 animate-pulse" />
          <ul className="flex flex-col gap-3 mt-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i} className="h-11 rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </ul>
        </aside>

        {/* Skeleton Bottom Nav for Mobile */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-slate-950/80 backdrop-blur-lg px-4 py-3 flex justify-around">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-8 w-12 rounded bg-white/5 animate-pulse" />
          ))}
        </nav>

        {/* Skeleton Content Section */}
        <section className="flex-1 rounded-3xl border border-white/10 bg-black/20 p-4 lg:p-6">
          <header className="mb-6 space-y-2">
            <div className="h-3 w-28 rounded bg-white/10 animate-pulse" />
            <div className="h-6 w-40 rounded bg-white/10 animate-pulse" />
          </header>

          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Hero Greeting Tile Skeleton */}
            <div className="h-[220px] rounded-[28px] border border-white/5 bg-white/5 p-6 animate-pulse md:col-span-2 lg:col-span-2" />
            
            {/* Focus Score Tile Skeleton */}
            <div className="h-[220px] rounded-[28px] border border-white/5 bg-white/5 p-6 animate-pulse" />

            {/* Course Skeletons */}
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-48 rounded-[28px] border border-white/5 bg-white/5 p-6 animate-pulse" />
            ))}

            {/* Activity Chart Skeleton */}
            <div className="h-56 rounded-[28px] border border-white/5 bg-white/5 p-6 animate-pulse md:col-span-2 lg:col-span-2" />
          </div>
        </section>
      </div>
    </main>
  );
}
