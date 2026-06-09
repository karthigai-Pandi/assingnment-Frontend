import { Suspense } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { getSupabaseServerClient } from '@/lib/supabase';
import type { Course } from '@/types/course';

const fallbackCourses: Course[] = [
  { id: 'fallback-1', title: 'Advanced React Patterns', progress: 78, icon_name: 'BookOpen', created_at: '2026-06-01T00:00:00Z' },
  { id: 'fallback-2', title: 'Learning Systems', progress: 64, icon_name: 'BrainCircuit', created_at: '2026-06-02T00:00:00Z' },
  { id: 'fallback-3', title: 'Design Systems', progress: 86, icon_name: 'Sparkles', created_at: '2026-06-03T00:00:00Z' },
];

async function getCourses(): Promise<{ courses: Course[]; error?: string }> {
  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.from('courses').select('*').order('created_at', { ascending: false }).limit(4);

    if (error) {
      return { courses: fallbackCourses, error: error.message };
    }

    return { courses: data?.length ? (data as Course[]) : fallbackCourses };
  } catch (error) {
    return { courses: fallbackCourses, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export default async function Home() {
  const { courses, error } = await getCourses();

  return (
    <Suspense fallback={<div className="text-white">Loading dashboard…</div>}>
      <section className="relative overflow-hidden">
        {error ? (
          <div className="mx-auto mb-4 flex max-w-7xl flex-col gap-2 rounded-2xl border border-amber-400/20 bg-amber-400/8 px-4 py-3 text-sm text-white shadow-lg shadow-amber-950/20">
            <p className="font-semibold text-amber-100">Supabase fallback is active.</p>
            <ul className="list-disc space-y-1 pl-5 text-white/90">
              <li>Server credentials are not configured yet.</li>
              <li>Add SUPABASE_URL and SUPABASE_ANON_KEY to .env.local.</li>
              <li>Restart the app to fetch real course data.</li>
            </ul>
          </div>
        ) : null}
        <DashboardShell courses={courses} />
      </section>
    </Suspense>
  );
}
