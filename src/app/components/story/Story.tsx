'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import '@/app/styles/story.css';
import { useScrollDepthTracking, useTimeOnPage } from '@/app/hooks/useAnalytics';
import { CASE_DELAY_MS } from '@/app/lib/buddyLines';
import { Lightbox, useLightbox } from '../Lightbox';
import { ScrollToTopButton } from '../ScrollToTopButton';
import { Commentary, type Cue } from './Commentary';
import { settleStory } from './openStory';
import { StoryEnd } from './StoryEnd';
import { PlayButton } from './Stage';

/** The facts sit in a side column, so the story never has to stop for them. */
export function Story({ theme, facts, children }: { theme: string; facts: [string, ReactNode[]][]; children: ReactNode }) {
    useScrollDepthTracking();
    useTimeOnPage();
    const story = useRef<HTMLElement>(null);
    useEffect(() => { if (story.current) settleStory(story.current); }, []);
    return (
        <article ref={story} className={`st st--${theme}`}>
            <dl className="st-facts">
                {facts.map(([name, values]) => (
                    <div key={name}><dt>{name}</dt>{values.map((v, i) => <dd key={i}>{v}</dd>)}</div>
                ))}
            </dl>
            <div className="st-main">
                {children}
                <StoryEnd theme={theme} />
                <div className="st-top"><ScrollToTopButton /></div>
            </div>
        </article>
    );
}

/** `lead` opens the story. `part` starts a new act: a bigger header, with more room above it. */
export function Chapter({ title, lead, part, children }: { title: string; lead?: boolean; part?: boolean; children: ReactNode }) {
    const Heading = lead ? 'h1' : 'h2';
    return (
        <section className={`st-chapter${lead ? ' is-lead' : ''}${part ? ' is-part' : ''}`}>
            <Heading>{title}</Heading>
            <div>{children}</div>
        </section>
    );
}

/** Two panels of different sizes, side by side. The small one carries the note. */
export function Pair({ flip, title, note, children }: { flip?: boolean; title: string; note: ReactNode; children: [ReactNode, ReactNode] }) {
    return (
        <div className={`st-pair${flip ? ' is-flipped' : ''}`}>
            <div>{children[0]}</div>
            <div>{children[1]}<p className="st-note"><strong>{title}</strong>{note}</p></div>
        </div>
    );
}

/** The flow, one piece at a time, numbered if the order matters. The header sits above its picture. */
export function Steps({ children }: { children: ReactNode }) {
    return <ol className="st-steps">{children}</ol>;
}

export function Step({ n, title, note, wide, children }: { n?: number; title: string; note: ReactNode; wide?: boolean; children: ReactNode }) {
    return (
        <li className={`st-step${wide ? ' is-wide' : ''}`}>
            <div className={`st-step-text${n ? '' : ' is-plain'}`}>
                {n && <span aria-hidden="true">{n}</span>}
                <h3>{title}</h3>
                <p>{note}</p>
            </div>
            {children}
        </li>
    );
}

const TALK_SPEED = 0.8; // with commentary, the recording slows down enough to read and watch

/** A recording of the real product. `${src}-m` is the phone cut. `later` waits to download until it's needed. With `cues`, Arpit talks it through.
 *  `size` means there's one recording for every screen, in that shape. `bleed` lets it fill the panel. */
export function Film({ src, label, say, later, cues, size, bleed }: { src: string; label: string; say?: string; later?: boolean; cues?: readonly Cue[]; size?: [number, number]; bleed?: boolean }) {
    const ref = useRef<HTMLVideoElement>(null);
    const picture = useRef<HTMLCanvasElement>(null);
    const held = useRef(false);
    const visible = useRef(false);
    const [clip, setClip] = useState<string>();
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const mq = window.matchMedia('(max-width: 768px)');
        const update = () => setClip(mq.matches && !size ? `${src}-m` : src);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, [src, size]);

    useEffect(() => {
        const el = ref.current;
        if (!el || !cues) return;
        el.defaultPlaybackRate = TALK_SPEED;
        el.playbackRate = TALK_SPEED;
    }, [cues]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            visible.current = e.isIntersecting;
            if (e.isIntersecting && !held.current) el.play().catch(() => {});
            else el.pause();
        }, { threshold: 0.25 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    // The frames are drawn on a canvas. Shown as video, some HDR displays "enhance" the recording
    // and wash the screens out to white. A canvas keeps the same colors as the rest of the page.
    useEffect(() => {
        const el = ref.current;
        const canvas = picture.current;
        const ctx = canvas?.getContext('2d');
        if (!el || !canvas || !ctx) return;
        const byFrame = 'requestVideoFrameCallback' in el;
        let id = 0;
        const next = () => { id = byFrame ? el.requestVideoFrameCallback(draw) : requestAnimationFrame(draw); };
        const draw = () => {
            if (el.readyState >= 2 && el.videoWidth) {
                if (canvas.width !== el.videoWidth || canvas.height !== el.videoHeight) {
                    canvas.width = el.videoWidth;
                    canvas.height = el.videoHeight;
                }
                ctx.drawImage(el, 0, 0);
            }
            next();
        };
        next();
        return () => { if (byFrame) el.cancelVideoFrameCallback(id); else cancelAnimationFrame(id); };
    }, []);

    const toggle = () => {
        const el = ref.current;
        if (!el) return;
        held.current = !el.paused;
        if (el.paused) el.play().catch(() => {});
        else el.pause();
    };

    return (
        <div className={`st-panel st-film${cues ? ' has-talk' : ''}${bleed ? ' is-bleed' : ''}`} data-buddy={say} data-buddy-delay={say ? CASE_DELAY_MS : undefined}>
            <canvas ref={picture} role="img" aria-label={label} style={{ backgroundImage: clip && `url(${clip}.webp)`, aspectRatio: size?.join(' / ') }} />
            <video
                ref={ref}
                src={clip && `${clip}.mp4`}
                muted
                loop
                playsInline
                preload={later ? 'none' : 'auto'}
                aria-hidden="true"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onLoadedData={(e) => { if (visible.current && !held.current) e.currentTarget.play().catch(() => {}); }}
            />
            {cues && <Commentary video={ref} cues={cues} phone={clip === `${src}-m`} />}
            <PlayButton playing={playing} onClick={toggle} />
        </div>
    );
}

/** Whole screens, never cropped. Click to see one full size. Give each a title and note to tell its story. */
export function Screens({ items }: { items: { src: string; alt: string; title?: string; note?: ReactNode }[] }) {
    const { lightboxSrc, lightboxGallery, openLightbox, closeLightbox } = useLightbox();
    const gallery = items.map((i) => i.src);
    return (
        <div className="st-screens">
            {items.map(({ src, alt, title, note }) => (
                <div key={src} className="st-shot">
                <button type="button" className="st-panel st-screen" onClick={() => openLightbox(src, gallery)} aria-label={`Enlarge: ${alt}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={alt} width={2880} height={1800} loading="lazy" />
                </button>
                {title && <p className="st-note"><strong>{title}</strong>{note}</p>}
                </div>
            ))}
            <Lightbox src={lightboxSrc} gallery={lightboxGallery} onClose={closeLightbox} />
        </div>
    );
}
