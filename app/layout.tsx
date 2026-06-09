import './globals.css';

export const metadata = {
  title: 'Next-Gen Learning Dashboard',
  description: 'Supabase-powered learning dashboard with animated bento cards.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
