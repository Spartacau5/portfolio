import type { Metadata } from 'next';

const description = 'Brand and online store for Vaapsi, a Dutch circular fashion brand.';

export const metadata: Metadata = {
    title: 'Vaapsi | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Vaapsi | Arpit Ahluwalia', description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
