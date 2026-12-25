'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { CASE_DELAY_MS } from '@/app/lib/buddyLines';
import { Talk, cueAt, type Cue } from './Commentary';

export type Kit = {
    tl: gsap.core.Timeline;
    /** Every element marked data-k="name". */
    $: (name: string) => HTMLElement[];
    /** Where an element sits in the scene, before any animation moves it. */
    at: (name: string, fx?: number, fy?: number, index?: number) => { x: number; y: number };
    /** Move the cursor to an element and press it. */
    press: (name: string, position?: string, index?: number) => void;
    phone: boolean;
};

type Props = {
    /** Read out by screen readers in place of the animation. */
    label: string;
    /** Scene size in its own pixels. It scales to fit the panel. */
    size: [number, number];
    phoneSize?: [number, number];
    /** Builds one pass of the loop. Add a "rest" label where a still picture tells the whole story. */
    build: (kit: Kit) => void;
    children: ReactNode;
    className?: string;
    say?: string;
    /** Arpit talks the scene through from a row underneath. Times are seconds into the loop. */
    cues?: readonly Cue[];
    /** Leaves out the pause button, for a scene that sits inside a link. */
    bare?: boolean;
};

const PHONE_BELOW = 560;

/** A panel that plays a small looping scene while it's on screen, with a pause button. */
export function Stage({ label, size, phoneSize, build, children, className = '', say, cues, bare }: Props) {
    const panel = useRef<HTMLDivElement>(null);
    const scene = useRef<HTMLDivElement>(null);
    const timeline = useRef<gsap.core.Timeline | null>(null);
    const visible = useRef(false);
    const held = useRef(false);
    const builder = useRef(build);
    builder.current = build;
    const [width, setWidth] = useState(0);
    const [playing, setPlaying] = useState(false);
    const lines = useRef(cues);
    lines.current = cues;
    const [now, setNow] = useState(-1);
    const phone = width > 0 && width < PHONE_BELOW && !!phoneSize;
    const [w, h] = phone && phoneSize ? phoneSize : size;
    const measured = width > 0;

    useEffect(() => {
        const el = panel.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
        ro.observe(el);
        const io = new IntersectionObserver(([e]) => {
            visible.current = e.isIntersecting;
            if (!timeline.current || held.current) return;
            if (e.isIntersecting) timeline.current.play();
            else timeline.current.pause();
            setPlaying(e.isIntersecting);
        }, { threshold: 0.3 });
        io.observe(el);
        return () => { ro.disconnect(); io.disconnect(); };
    }, []);

    useEffect(() => {
        const root = scene.current;
        if (!root || !measured) return;
        let ctx: gsap.Context | undefined;
        let cancelled = false;
        // Measure after the fonts are in, but never leave the panel empty waiting for them.
        const fonts = Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, 1500))]);
        fonts.then(() => {
            if (cancelled) return;
            const $ = (name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-k="${name}"]`));
            const at: Kit['at'] = (name, fx = 0.5, fy = 0.5, index = 0) => {
                let el: HTMLElement | null = $(name)[index] ?? null;
                let x = (el?.offsetWidth ?? 0) * fx;
                let y = (el?.offsetHeight ?? 0) * fy;
                while (el && el !== root) {
                    x += el.offsetLeft;
                    y += el.offsetTop;
                    el = el.offsetParent as HTMLElement | null;
                }
                return { x, y };
            };
            ctx = gsap.context(() => {
                const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { duration: 0.5, ease: 'power3.out' } });
                const press: Kit['press'] = (name, position = '>', index = 0) => {
                    tl.to($('cursor'), { ...at(name, 0.55, 0.6, index), duration: 0.8, ease: 'power2.inOut' }, position)
                        .to($('cursor'), { scale: 0.82, duration: 0.1 })
                        .to($(name)[index], { scale: 0.96, duration: 0.1 }, '<')
                        .to([...$('cursor'), $(name)[index]], { scale: 1, duration: 0.18 });
                };
                builder.current({ tl, $, at, press, phone });
                // Put everything in its starting place before the scene shows.
                tl.time(0.001);
                timeline.current = tl;
                const talk = () => { if (lines.current) setNow(cueAt(lines.current, tl.time())); };
                tl.eventCallback('onUpdate', talk);
                held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (held.current) { tl.seek('rest'); talk(); }
                else if (visible.current) { tl.play(); setPlaying(true); }
            }, root);
            root.classList.add('is-ready');
        });
        return () => {
            cancelled = true;
            timeline.current = null;
            ctx?.revert();
        };
    }, [phone, measured]);

    const toggle = () => {
        const tl = timeline.current;
        if (!tl) return;
        held.current = playing;
        if (playing) tl.pause();
        else tl.play();
        setPlaying(!playing);
    };

    return (
        <div ref={panel} className={`st-panel st-stage${cues ? ' has-talk' : ''}${playing ? '' : ' is-still'} ${className}`} style={cues ? undefined : { aspectRatio: `${w} / ${h}` }} data-buddy={say} data-buddy-delay={say ? CASE_DELAY_MS : undefined}>
            {cues && <div aria-hidden="true" style={{ aspectRatio: `${w} / ${h}` }} />}
            <div ref={scene} role="img" aria-label={label} className={`st-scene${phone ? ' is-phone' : ''}`} style={{ width: w, height: h, transform: `scale(${width / w || 1})` }}>
                {children}
            </div>
            {cues && <Talk cues={cues} now={now} phone={phone} />}
            {!bare && <PlayButton playing={playing} onClick={toggle} />}
        </div>
    );
}

export function PlayButton({ playing, onClick }: { playing: boolean; onClick: () => void }) {
    return (
        <button type="button" className="st-play" onClick={onClick} aria-label={playing ? 'Pause animation' : 'Play animation'}>
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                {playing ? <path d="M2.500 1.500h2.500v9H2.500zM7 1.500h2.500v9H7z" /> : <path d="M3 1.300v9.400L10.500 6z" />}
            </svg>
        </button>
    );
}

export function Cursor() {
    return (
        <svg data-k="cursor" className="st-cursor" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path d="M4 2l15 11.500-7 1L8.500 21z" fill="#111" stroke="#fff" strokeWidth="1.600" strokeLinejoin="round" />
        </svg>
    );
}

export function Tick({ size = 16 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <path d="m5 8.300 2.100 2.100 4-4.500" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Paused, waiting for a person. Pairs with Tick. */
export function Hold({ size = 16 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <path d="M6.300 5.500v5M9.700 5.500v5" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" />
        </svg>
    );
}
