import type { Metadata } from 'next';

const description = 'An AI agent that clears the accounts payable inbox, and stops when a person should decide.';

export const metadata: Metadata = {
    title: 'Kalshi | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Kalshi | Arpit Ahluwalia', description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
