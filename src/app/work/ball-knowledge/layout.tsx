import type { Metadata } from 'next';

const description = 'How a Saturday FaceTime habit became a soccer trivia game: art direction, retention design and a playable build.';

export const metadata: Metadata = {
    title: 'Ball Knowledge | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Ball Knowledge | Arpit Ahluwalia', description, images: ['https://www.arpitahluwalia.com/images/ball-knowledge/og.jpg'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
