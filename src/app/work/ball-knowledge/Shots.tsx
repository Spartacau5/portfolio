'use client';

import type { ReactNode } from 'react';
import { analytics } from '@/app/components/GoogleAnalytics';
import { Lightbox, useLightbox } from '@/app/components/Lightbox';

const PLAY_URL = 'https://footillion-six.vercel.app';

export type Shot = { src: string; alt: string; caption?: ReactNode };

/** Pictures you can enlarge. `gallery` is everything you can flip through once one is open. */
export function Shots({ items, gallery, className = '' }: { items: Shot[]; gallery: string[]; className?: string }) {
    const { lightboxSrc, lightboxGallery, openLightbox, closeLightbox } = useLightbox();
    return (
        <div className={`st-panel ${className}`}>
            {items.map(({ src, alt, caption }) => (
                <figure className="bk-shot" key={src}>
                    <button type="button" onClick={() => openLightbox(src, gallery)} aria-label={`Enlarge: ${alt}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt={alt} loading="lazy" />
                    </button>
                    {caption && <figcaption>{caption}</figcaption>}
                </figure>
            ))}
            <Lightbox src={lightboxSrc} gallery={lightboxGallery} onClose={closeLightbox} />
        </div>
    );
}

export function PlayLink({ children }: { children: ReactNode }) {
    return (
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="bk-play" onClick={() => analytics.trackExternalLink(PLAY_URL, 'Ball Knowledge')}>
            {children}
        </a>
    );
}
