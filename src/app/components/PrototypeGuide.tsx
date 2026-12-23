'use client';

/**
 * Arpit's head flies over to the prototype's scenario list and shows that the
 * buttons can be clicked. Then he talks through whichever scenario is playing:
 * the first one, which starts by itself, and any you pick after that.
 * If you scroll away without picking, he tries again next time.
 *
 * The prototype is served from this site, so its real buttons can be measured.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bubble, HEAD, TalkingHead, typeMs, useBuddySpeaking, type Line } from './HoverBuddy';

export type Guide = {
    /** The scenario buttons, inside the prototype. */
    selector: string;
    hello: string;
    /** Which button he suggests, and what he says about it. */
    pick: number;
    nudge: string;
    /** One line per button, said when it is clicked. */
    lines: readonly string[];
    /** Where the prototype says what it is doing. */
    status: string;
    /** Per button: once the status includes this text, he says that. In order; the last one ends it. */
    cues: readonly (readonly (readonly [seen: string, say: string])[])[];
};

type Box = { x: number; y: number; w: number; h: number };
type Spot = { x: number; y: number; room: number; left: boolean };

const FLY = { type: 'spring', stiffness: 120, damping: 19 } as const;
const RING = { type: 'spring', stiffness: 700, damping: 45 } as const;
const BUBBLE = 280;
const SWEEP_MS = 95;
const POLL_MS = 150;
const readMs = (text: string) => 1200 + text.length * 28; // the least time a finished line stays before the next one
const GIVE_UP_MS = 20000; // nothing he knows has happened for this long

/** The head that follows the cursor steps aside, so there is only ever one of him. */
const setAway = (away: boolean) => window.dispatchEvent(new CustomEvent('buddy:away', { detail: away }));

export function PrototypeGuide({ guide, frame, scale, width }: {
    guide: Guide;
    frame: React.RefObject<HTMLIFrameElement>;
    scale: number;
    width: number;
}) {
    const reduce = useReducedMotion();
    const layer = useRef<HTMLDivElement>(null);
    const zone = useRef<HTMLDivElement>(null);
    const mouse = useRef<{ x: number; y: number } | null>(null);
    const timers = useRef<number[]>([]);
    const active = useRef(false);
    const picked = useRef(false);
    const poll = useRef(0);
    const lastSpot = useRef<Spot | null>(null);
    const quiet = useBuddySpeaking();
    const nextId = useRef(0);

    const [from, setFrom] = useState<{ x: number; y: number } | null>(null);
    const [at, setAt] = useState<number | null>(null); // the button he stands beside
    const [ring, setRing] = useState<number | null>(null);
    const [line, setLine] = useState<Line | null>(null);
    const [talking, setTalking] = useState(false);
    const [, remeasure] = useState(0);

    const { selector } = guide;
    const boxOf = useCallback((i: number): Box | null => {
        const el = frame.current?.contentDocument?.querySelectorAll(selector)[i];
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left * scale, y: r.top * scale, w: r.width * scale, h: r.height * scale };
    }, [frame, scale, selector]);

    /** Outside the frame, so he never covers the prototype: to its left, or just above it when there's no margin to stand in. */
    const spotOf = useCallback((i: number): Spot | null => {
        const b = boxOf(i);
        if (!b) return lastSpot.current; // the phone layout hides the list while an email is open
        const panel = layer.current?.closest('.kal-live')?.getBoundingClientRect();
        const here = layer.current?.getBoundingClientRect();
        if (!panel || !here) return null;
        const inset = here.left - panel.left;
        const room = panel.left - HEAD - 12 - 10 - 16;
        lastSpot.current = room >= 150
            ? { x: -inset - HEAD - 12, y: b.y + b.h / 2 - HEAD / 2, room: Math.min(BUBBLE, room), left: true }
            : { x: 0, y: -HEAD - 12, room: Math.min(BUBBLE, width - HEAD - 10), left: false };
        return lastSpot.current;
    }, [boxOf, width]);

    const speak = useCallback((text: string) => {
        const id = ++nextId.current;
        setLine({ id, key: `guide-${id}`, text, fast: false });
    }, []);

    const stop = useCallback(() => {
        timers.current.forEach((t) => window.clearTimeout(t));
        timers.current = [];
        window.clearInterval(poll.current);
    }, []);
    const later = useCallback((ms: number, fn: () => void) => {
        timers.current.push(window.setTimeout(fn, ms));
    }, []);

    const leave = useCallback(() => {
        stop();
        if (!active.current) return;
        active.current = false;
        setLine(null);
        setRing(null);
        setAt(null);
        setFrom(null);
        setTalking(false);
        setAway(false);
    }, [stop]);

    /** Watch the prototype and say each line as its moment comes up. */
    const follow = useCallback((i: number, busyFor: number, done: () => void) => {
        const cues = guide.cues[i] ?? [];
        let last = -1;
        let since = performance.now();
        let free = since + busyFor;
        window.clearInterval(poll.current);
        poll.current = window.setInterval(() => {
            const now = performance.now();
            if (now < free) return;
            const doc = frame.current?.contentDocument;
            const seen = Array.from(doc?.querySelectorAll(guide.status) ?? [], (el) => el.textContent).join(' | ');
            let next = cues.length - 1;
            while (next > last && !seen.includes(cues[next][0])) next--;
            if (next > last) {
                last = next;
                since = now;
                free = now + typeMs(cues[next][1]) + readMs(cues[next][1]);
                speak(cues[next][1]);
            }
            if (last < cues.length - 1 && now - since < GIVE_UP_MS) return;
            window.clearInterval(poll.current);
            later(last < 0 ? 0 : typeMs(cues[last][1]) + readMs(cues[last][1]) + 800, done);
        }, POLL_MS);
    }, [frame, guide, later, speak]);

    const arrive = useCallback(() => {
        const doc = frame.current?.contentDocument;
        const playing = Array.from(doc?.querySelectorAll(selector) ?? []).findIndex((b) => b.hasAttribute('aria-current') || b.classList.contains('on') || b.classList.contains('active'));
        const first = playing < 0 ? 0 : playing;
        const spot = spotOf(first);
        const r = layer.current?.getBoundingClientRect();
        if (!spot || !r) return false;
        active.current = true;
        setAway(true);

        // He sets off from the cursor, where he normally lives.
        const m = mouse.current;
        const start = m
            ? { x: Math.min(Math.max(m.x - r.left + 14, 0), r.width - HEAD), y: Math.min(Math.max(m.y - r.top + 18, -90), r.height - HEAD) }
            : { x: r.width * 0.6, y: -60 };
        setFrom(reduce ? spot : start);

        let t = reduce ? 0 : 420;
        later(t, () => setAt(first));
        t += reduce ? 200 : 800;
        later(t, () => speak(guide.hello));
        if (!reduce) guide.lines.forEach((_, i) => later(t + 350 + i * SWEEP_MS, () => setRing(i)));
        t += Math.max(typeMs(guide.hello) + 1100, 350 + guide.lines.length * SWEEP_MS + 250);
        later(t, () => setRing(first));
        // Once this one has played out, he suggests what to try next.
        later(t, () => follow(first, 0, () => {
            // On phones the buttons scroll sideways, so bring this one into view.
            const el = frame.current?.contentDocument?.querySelectorAll<HTMLElement>(selector)[guide.pick];
            const row = el?.parentElement;
            if (el && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
            setAt(guide.pick);
            setRing(guide.pick);
            speak(guide.nudge);
            later(typeMs(guide.nudge) + 7000, leave);
        }));
        return true;
    }, [follow, frame, guide, later, leave, reduce, selector, speak, spotOf]);

    useEffect(() => {
        const move = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
        document.addEventListener('mousemove', move, { passive: true });
        return () => document.removeEventListener('mousemove', move);
    }, []);

    // Latest callbacks, so resizing never restarts him halfway through.
    const latest = useRef({ arrive, leave, spotOf });
    useEffect(() => { latest.current = { arrive, leave, spotOf }; });

    // He comes over once the list is properly on screen, and goes when it isn't.
    useEffect(() => {
        const el = zone.current;
        if (!el) return;
        let wait = 0;
        const attempt = () => {
            if (picked.current || active.current) return;
            if (!latest.current.arrive()) wait = window.setTimeout(attempt, 250); // still loading
        };
        const io = new IntersectionObserver(([e]) => {
            window.clearTimeout(wait);
            if (e.intersectionRatio >= 0.9) wait = window.setTimeout(attempt, 700);
            else if (!e.isIntersecting) latest.current.leave();
        }, { threshold: [0, 0.9] });
        io.observe(el);
        return () => {
            window.clearTimeout(wait);
            io.disconnect();
            latest.current.leave();
        };
    }, []);

    // Listen to the real buttons.
    useEffect(() => {
        const el = frame.current;
        if (!el) return;
        let doc: Document | null = null;
        const onClick = (e: Event) => {
            const button = (e.target as Element | null)?.closest?.(selector);
            if (!button || !doc) return;
            const i = Array.from(doc.querySelectorAll(selector)).indexOf(button);
            picked.current = true;
            stop();
            setRing(null);
            const text = guide.lines[i];
            const spot = latest.current.spotOf(i);
            if (!text || !spot) {
                leave();
                return;
            }
            if (!active.current) {
                active.current = true;
                setAway(true);
                setFrom(spot);
            }
            setAt(i);
            speak(text);
            follow(i, typeMs(text) + readMs(text), leave);
        };
        const onMove = () => remeasure((n) => n + 1);
        const detach = () => {
            doc?.removeEventListener('click', onClick, true);
            doc?.removeEventListener('scroll', onMove, true);
        };
        const attach = () => {
            detach();
            doc = el.contentDocument;
            doc?.addEventListener('click', onClick, true);
            doc?.addEventListener('scroll', onMove, { capture: true, passive: true });
        };
        attach();
        el.addEventListener('load', attach);
        return () => {
            detach();
            el.removeEventListener('load', attach);
        };
    }, [follow, frame, guide, leave, selector, speak, stop]);

    const spot = at === null ? null : spotOf(at);
    const goal = spot ?? from;
    const ringed = ring === null ? null : boxOf(ring);
    const box = ringed && ringed.x >= 0 && ringed.x + ringed.w <= width ? ringed : null; // not past the edge on phones

    return (
        <div className="pg-layer" ref={layer} aria-hidden="true">
            <div className="pg-zone" ref={zone} />
            <AnimatePresence>
                {box && (
                    <motion.div
                        key="ring"
                        className="pg-ring"
                        initial={{ opacity: 0, x: box.x, y: box.y, width: box.w, height: box.h }}
                        animate={{ opacity: 1, x: box.x, y: box.y, width: box.w, height: box.h }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        transition={reduce ? { duration: 0 } : RING}
                    >
                        {ring === guide.pick && !reduce && <i />}
                    </motion.div>
                )}
            </AnimatePresence>
            <AnimatePresence>
                {from && goal && !quiet && (
                    <motion.div
                        key="head"
                        className={`pg-head ${spot && !spot.left ? 'is-above' : ''}`}
                        initial={at === null ? { x: from.x, y: from.y } : { x: goal.x, y: goal.y }}
                        animate={{ x: goal.x, y: goal.y }}
                        exit={{ opacity: 0, transition: { duration: 0.16 } }}
                        transition={reduce ? { duration: 0 } : FLY}
                    >
                        <TalkingHead talking={talking} still={!!reduce} />
                        <div className={`hb-bubble-anchor ${spot?.left ? 'is-left' : 'is-right'}`}>
                            <AnimatePresence mode="wait">
                                {line && (
                                    <Bubble
                                        key={line.key}
                                        line={line}
                                        maxWidth={spot?.room}
                                        onLeft={!!spot?.left}
                                        reduceMotion={!!reduce}
                                        onTalking={setTalking}
                                    />
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
