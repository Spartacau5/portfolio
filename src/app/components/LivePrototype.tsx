'use client';

import { useEffect, useRef, useState } from 'react';
import { CopyLink } from './CopyLink';
import { PrototypeGuide, type Guide } from './PrototypeGuide';

const WIDTH = 1520;
const HEIGHT = 950;

/** The real prototype, scaled to fit. It loads when it comes into view, so the first scenario plays in front of you.
    It's too much for a phone, so there a card with a `preview` picture asks people to come back on a desktop (the switch is in kalshi.css). */
export function LivePrototype({ src, title, guide, dark, preview, children }: { src: string; dark?: boolean; preview?: string; title: string; guide?: Guide; children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const frame = useRef<HTMLIFrameElement>(null);
    const [started, setStarted] = useState(false);
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
        ro.observe(el);
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            setStarted(true);
            io.disconnect();
        }, { threshold: 0.35 });
        io.observe(el);
        return () => {
            ro.disconnect();
            io.disconnect();
        };
    }, []);

    const scale = width / WIDTH;

    return (
        <div className={`arrive-cs-block-figure kal-fig kal-live${dark ? ' is-dark' : ''}${guide ? ' has-guide' : ''}`}>
            <div className="kal-live-head">
                <p><strong>Try it yourself.</strong> {children}</p>
                <a href={src} target="_blank" rel="noreferrer">Open full size</a>
            </div>
            <div className="kal-live-phone">
                <p>You&apos;re viewing this on a phone. The prototype needs a bigger screen, so open this page on a desktop to try it.</p>
                <CopyLink />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {preview && <img src={preview} alt="" width={1036} height={640} loading="lazy" />}
            </div>
            <div className="kal-live-wrap">
            <div className="kal-live-screen" ref={ref}>
                {started && width > 0 && (
                    <iframe
                        ref={frame}
                        src={src}
                        title={title}
                        style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
                    />
                )}
            </div>
            {guide && started && width > 0 && <PrototypeGuide guide={guide} frame={frame} scale={scale} width={width} />}
            </div>
        </div>
    );
}
