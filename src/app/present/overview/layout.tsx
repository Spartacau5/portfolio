import type { Metadata } from 'next';

// Shared by link, so it only holds work that is fine to show. Client work is described, never named or pictured.
export const metadata: Metadata = {
  title: 'Arpit Ahluwalia · Senior Product Designer',
  description: 'Selected work: data products, AI tools, and design built in code.',
  robots: { index: false, follow: false },
};

export default function OverviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
