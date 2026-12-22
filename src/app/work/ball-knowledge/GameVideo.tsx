'use client';

import { useEffect, useRef, useState } from 'react';

const BASE = '/images/ball-knowledge';

/** A phone-shaped clip of the game. Loads near the viewport and only plays while visible. */
export function GameVideo({ name, label, caption }: { name: string; label: string; caption?: React.ReactNode }) {
    const ref = useRef<HTMLVideoElement>(null);
    const [near, setNear] = useState(false);
    const [still, setStill] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setStill(reduce);
        const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); load.disconnect(); } }, { rootMargin: '600px 0px' });
        const play = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !reduce) el.play().catch(() => {});
            else el.pause();
        }, { threshold: 0.2 });
        load.observe(el);
        play.observe(el);
        return () => { load.disconnect(); play.disconnect(); };
    }, [near]);

    return (
        <figure className="bk-phone">
            <video
                ref={ref}
                src={near ? `${BASE}/${name}.mp4` : undefined}
                poster={`${BASE}/${name}.webp`}
                width={540}
                height={1168}
                muted
                loop
                playsInline
                preload="metadata"
                controls={still}
                aria-label={label}
            />
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    );
}
