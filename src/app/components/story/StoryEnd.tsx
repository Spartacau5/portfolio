'use client';

import Link from 'next/link';
import { ContactRows } from '../ContactRows';
import { analytics } from '../GoogleAnalytics';
import { NextCover } from './NextCover';

const STORIES = {
    kalshi: { name: 'Kalshi', line: 'An AI agent that runs a finance team’s payments inbox.', href: '/work/kalshi' },
    meriton: { name: 'Meriton', line: 'AI agents that check invoices, right inside MS Teams.', href: '/work/meriton' },
    zoominfo: { name: 'ZoomInfo', line: 'A new search for 35,000 enterprise customers.', href: '/work/zoominfo' },
    arrive: { name: 'Arrive', line: 'One two-year roadmap for a $1B+ mobility company.', href: '/work/arrive' },
    jnj: { name: 'Johnson & Johnson', line: 'Global ESG and DEI reports, made easier to read.', href: '/work/jnj' },
    hypex: { name: 'HYPEX', line: 'A game for sneakerheads, at my first startup.', href: '/work/hypex' },
    ball: { name: 'Ball Knowledge', line: 'A soccer trivia game I built for my friends.', href: '/work/ball-knowledge' },
    microsoft: { name: 'Microsoft', line: 'An AI assistant for specialized teachers.', href: '/work/microsoft' },
};

/** Same order as the cards on the home and More pages. Both end by going to the first home card. */
const NEXT: Record<string, keyof typeof STORIES> = {
    kalshi: 'meriton',
    meriton: 'zoominfo',
    zoominfo: 'arrive',
    arrive: 'jnj',
    jnj: 'hypex',
    hypex: 'kalshi',
    vaapsi: 'microsoft',
    ball: 'kalshi',
    microsoft: 'ball',
};

/** How every story ends: the next project, and a way to get in touch. */
export function StoryEnd({ theme }: { theme: string }) {
    const key = NEXT[theme] ?? 'kalshi';
    const next = STORIES[key];
    return (
        <div className="st-end">
            <Link className="st-next" href={next.href} onClick={() => analytics.trackClick(`Next project: ${next.name}`, theme)}>
                <NextCover story={key} />
                <div className="st-next-text">
                    <span>Next project</span>
                    <strong>{next.name} <i aria-hidden="true">→</i></strong>
                    <span>{next.line}</span>
                </div>
            </Link>
            <section className="st-contact" aria-labelledby="st-contact-title">
                <div>
                    <h2 id="st-contact-title">Want to talk about this one?</h2>
                    <p>I’m open to design engineer and forward-deployed roles, and I’m always happy to walk you through the work.</p>
                </div>
                <ContactRows />
            </section>
        </div>
    );
}
