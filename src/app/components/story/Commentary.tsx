'use client';

/**
 * Arpit explains a recording or a scene while it plays: the idea behind each part, not every click.
 * He stands under the picture, so he never covers it. The lines follow the picture's own clock.
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bubble, HEAD, TalkingHead, useBuddySpeaking } from '../HoverBuddy';

/** When he says it, in seconds into the video or scene. */
export type Cue = { at: number; say: string; /** If the phone recording gets there at another time. */ phoneAt?: number };

const GAP = 10;
const BUBBLE = 440;

/** The last line that's due, or -1 before the first. */
export function cueAt(cues: readonly Cue[], t: number) {
    let i = cues.length - 1;
    while (i >= 0 && cues[i].at > t) i--;
    return i;
}

export function Commentary({ video, cues, phone }: { video: React.RefObject<HTMLVideoElement>; cues: readonly Cue[]; phone: boolean }) {
    const [now, setNow] = useState(-1);

    useEffect(() => {
        const el = video.current;
        if (!el) return;
        const timed = phone ? cues.map((c) => ({ ...c, at: c.phoneAt ?? c.at })) : cues;
        const sync = () => setNow(cueAt(timed, el.currentTime));
        el.addEventListener('timeupdate', sync);
        return () => el.removeEventListener('timeupdate', sync);
    }, [video, cues, phone]);

    return <Talk cues={cues} now={now} phone={phone} />;
}

export function Talk({ cues, now, phone }: { cues: readonly Cue[]; now: number; phone: boolean }) {
    const reduce = !!useReducedMotion();
    const quiet = useBuddySpeaking();
    const row = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);
    const [talking, setTalking] = useState(false);

    useEffect(() => {
        const el = row.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const cue = quiet || !width ? undefined : cues[now];
    // On phones the play button shares the row, so leave it some room.
    const room = Math.min(BUBBLE, width - HEAD - GAP - (phone ? 36 : 0));

    return (
        <div className="st-talk" ref={row} aria-hidden="true">
            <AnimatePresence>
                {cue && (
                    <motion.div
                        key="head"
                        className="st-talk-head"
                        exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    >
                        <TalkingHead talking={talking} still={reduce} />
                        <div className="hb-bubble-anchor is-right">
                            <AnimatePresence mode="wait">
                                <Bubble
                                    key={now}
                                    line={{ id: now, key: `cue-${now}`, text: cue.say, fast: false }}
                                    maxWidth={room}
                                    onLeft={false}
                                    reduceMotion={reduce}
                                    onTalking={setTalking}
                                />
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
