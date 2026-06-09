# Next-Gen Learning Dashboard

A polished student dashboard prototype built with Next.js App Router, Tailwind CSS, Framer Motion, and Supabase SSR.

## Architecture

- Server-side data fetching happens in `app/page.tsx` via `getSupabaseServerClient()` from `lib/supabase.ts`.
- The visual shell lives in `components/dashboard-shell.tsx`, with reusable `CourseCard` and `ActivityChart` components.
- A graceful fallback dataset is used when Supabase credentials are not yet configured, so the prototype still renders.

## Supabase setup

1. Create a `courses` table with the required schema:
   - `id uuid primary key`
   - `title text`
   - `progress integer`
   - `icon_name text`
   - `created_at timestamp`
2. Copy `.env.example` to `.env.local` and fill in the project URL and anon key.
   The dashboard uses server-side Supabase credentials (`SUPABASE_URL` and `SUPABASE_ANON_KEY`) from `.env.local`.
3. Seed the table with 3–4 sample rows.

## Notes

- The loading state is handled by `app/loading.tsx`.
- Motion uses transform and opacity only to avoid layout shifts.
