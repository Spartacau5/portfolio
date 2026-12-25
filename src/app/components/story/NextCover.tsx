'use client';

import type { CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import '@/app/styles/story-past.css';
import '@/app/styles/covers.css';
import { LazyMount } from '../LazyMount';

// The same covers as the home and More cards. Each one downloads only when it's the next project.
const Kalshi = dynamic(() => import('../KalshiCover').then((m) => m.KalshiCover));
const Meriton = dynamic(() => import('@/app/work/meriton/Cover').then((m) => m.MeritonCard));
const ZoomInfo = dynamic(() => import('../ZoomInfoLogoLoop').then((m) => m.ZoomInfoLogoLoop));
const Arrive = dynamic(() => import('@/app/work/arrive/Scenes').then((m) => m.Hero));
const BallKnowledge = dynamic(() => import('../BallKnowledgeCover').then((m) => m.BallKnowledgeCover));
const Microsoft = dynamic(() => import('../MicrosoftCover').then((m) => m.MicrosoftCover));

const COVERS = {
    kalshi: { background: '#00D395', story: true, art: <Kalshi /> },
    meriton: { background: 'linear-gradient(180deg, #FFD3BD 0%, #FFF5EE 100%)', story: true, art: <div className="st-cover st--meriton"><Meriton /></div> },
    zoominfo: { background: 'linear-gradient(180deg, #BFF0FF 0%, #EBEFF9 100%)', story: false, art: <div className="wg-cover-inner"><ZoomInfo /></div> },
    arrive: { background: 'linear-gradient(135deg, #FFDF8C 0%, #FFF4D6 100%)', story: true, art: <div className="st-cover st--arrive"><Arrive card /></div> },
    jnj: {
        background: 'linear-gradient(180deg, #F6C3DA 0%, #FCECF4 100%)',
        story: false,
        art: (
            <div className="wg-jnj-stack">
                <Image src="/images/jnj-card-menu.webp" alt="" width={411} height={383} className="wg-jnj-back" />
                <Image src="/images/jnj-card-homepage.webp" alt="" width={735} height={594} className="wg-jnj-front" />
            </div>
        ),
    },
    hypex: {
        background: 'linear-gradient(180deg, #D6D7FE 0%, #F1F0FE 100%)',
        story: false,
        art: <Image src="/images/hypex-mockup.png" alt="" width={1024} height={1024} className="wg-cover-img wg-cover-img--hypex" />,
    },
    // These two are drawn square, for the More page.
    ball: { background: '#0d1f4f', story: true, art: <><i className="st-next-stadium" /><div className="st-cover mg-scene st-next-square"><BallKnowledge /></div></> },
    microsoft: { background: 'linear-gradient(45deg, #0057ff, #4de1ff)', story: true, art: <div className="st-cover mg-scene st-next-square" style={{ '--fade': '4%' } as CSSProperties}><Microsoft /></div> },
};

/** Decoration for the next project link, which already says where it goes. */
export function NextCover({ story }: { story: keyof typeof COVERS }) {
    const { background, story: full, art } = COVERS[story];
    return (
        <div className={`wg-cover${full ? ' wg-cover--story' : ''}`} style={{ background }} data-cursor-label="View Case Study" aria-hidden="true">
            <LazyMount className="st-next-art">{art}</LazyMount>
        </div>
    );
}
