import type { Metadata } from 'next';

const description = 'Six AI agents that check supplier invoices for an accounts payable team, and ask a person when they aren’t sure.';

export const metadata: Metadata = {
    title: 'Meriton | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Meriton | Arpit Ahluwalia', description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
