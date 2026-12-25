'use client';

/**
 * Tally's settings, shortened, next to what each one changes. Real switches: flip one and its email
 * goes from "Tally does it" to "waits for you". It shows itself off once, until someone touches it.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { Bubble, TalkingHead, useBuddySpeaking } from '@/app/components/HoverBuddy';
import { Hold, Tick } from '@/app/components/story/Stage';
import { GmailMark, RampLogo } from './marks';
import { TallyFace } from './TallyFace';

type Rule = { name: string; email: string; from: string; auto: ReactNode; ready: string; action: string; did: string };

const RULES: Rule[] = [
    { name: 'Send clean invoices to Ramp', from: 'Maya', email: 'Invoice MC-1042, $1,500', auto: <>Bill drafted in <RampLogo height={12} /></>, ready: 'Ready to send', action: 'Send to Ramp', did: 'You sent it' },
    { name: 'Answer payment questions', from: 'Alex', email: 'Has this been paid??', auto: 'Told Alex: Nov 7', ready: 'Reply drafted', action: 'Send reply', did: 'You sent it' },
    { name: 'Ask for missing information', from: 'Sam', email: 'Invoice with no number', auto: 'Asked Sam for the number', ready: 'Question drafted', action: 'Send reply', did: 'You sent it' },
    { name: 'Confirm receipt to creators', from: 'Leo', email: 'Did you get my invoice?', auto: 'Told Leo it arrived', ready: 'Reply drafted', action: 'Send reply', did: 'You sent it' },
];
// The demo: which rule changes, and to what.
const DEMO: [wait: number, rule: number, on: boolean][] = [[1600, 1, false], [2800, 0, false], [3000, 1, true], [700, 0, true]];

export function Settings() {
    const panel = useRef<HTMLDivElement>(null);
    const touched = useRef(false);
    const [on, setOn] = useState(() => RULES.map(() => true));
    const [sent, setSent] = useState(() => RULES.map(() => false));
    const [reviewed, setReviewed] = useState(false);
    const [last, setLast] = useState<boolean | null>(null); // what the visitor's last flip did
    const [seen, setSeen] = useState(false);
    const [talking, setTalking] = useState(false);
    const still = !!useReducedMotion();
    const quiet = useBuddySpeaking();

    const flip = (i: number, to: boolean) => {
        setOn((all) => all.map((v, n) => (n === i ? to : v)));
        setSent((all) => all.map((v, n) => (n === i ? false : v)));
    };

    useEffect(() => {
        const el = panel.current;
        if (!el) return;
        const demo = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let timer = 0;
        let step = 0;
        const next = () => {
            if (touched.current || step >= DEMO.length) return;
            const [wait, rule, to] = DEMO[step];
            timer = window.setTimeout(() => {
                if (touched.current) return;
                flip(rule, to);
                step++;
                next();
            }, wait);
        };
        const io = new IntersectionObserver(([e]) => {
            window.clearTimeout(timer);
            if (!e.isIntersecting) return;
            setSeen(true);
            if (demo) next();
        }, { threshold: 0.5 });
        io.observe(el);
        return () => { window.clearTimeout(timer); io.disconnect(); };
    }, []);

    const touch = () => { touched.current = true; };
    const alone = on.filter(Boolean).length;
    const say = last === null
        ? 'Try a switch to see what changes.'
        : last
          ? 'Tally handles this one by itself again.'
          : 'Tally still gets everything ready. It **waits for you** before anything goes out.';

    return (
        <div className="st-panel kt-set" ref={panel} onPointerEnter={touch} onPointerDown={touch} onFocus={touch}>
            <div className="st-card kt-set-card">
                <div className="kt-set-head">
                    <strong><TallyFace size={40} mood={on.some((v, i) => !v && !sent[i]) ? 'ask' : on.every(Boolean) ? 'ready' : 'done'} />What Tally does by itself</strong>
                    <span aria-live="polite">Tally handles <b>{alone}</b> of {RULES.length + 1}. You handle <b>{RULES.length + 1 - alone}</b>.</span>
                </div>
                <ul>
                    {RULES.map((rule, i) => (
                        <li key={rule.name} className={on[i] ? 'is-on' : ''}>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={on[i]}
                                className="kt-set-rule"
                                onClick={() => { flip(i, !on[i]); setLast(!on[i]); }}
                            >
                                <i className="kt-switch" aria-hidden="true" />
                                <span><b>{rule.name}</b><small>{on[i] ? 'Tally does it' : 'You check first'}</small></span>
                            </button>
                            <div className="kt-set-mail">
                                <GmailMark size={16} />
                                <span className="grow"><b>{rule.from}</b><small>{rule.email}</small></span>
                                <span className="kt-set-out" key={`${on[i]}-${sent[i]}`}>
                                    {on[i] || sent[i] ? (
                                        <span className="kt-set-done"><Tick />{on[i] ? rule.auto : rule.did}</span>
                                    ) : (
                                        <>
                                            <small>{rule.ready}</small>
                                            <button type="button" className="st-btn is-ink" onClick={() => setSent((all) => all.map((v, n) => (n === i ? true : v)))}>{rule.action}</button>
                                        </>
                                    )}
                                </span>
                            </div>
                        </li>
                    ))}
                    <li className="is-locked">
                        <div className="kt-set-rule">
                            <i className="kt-set-lock" aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="10" height="6.500" rx="1.500" /><path d="M5.250 7V5a2.750 2.750 0 0 1 5.500 0v2" /></svg>
                            </i>
                            <span><b>Anything that looks like fraud</b><small>Always a person</small></span>
                        </div>
                        <div className="kt-set-mail">
                            <GmailMark size={16} />
                            <span className="grow"><b>mayachenn</b><small>Updated bank details</small></span>
                            <span className="kt-set-out" key={String(reviewed)}>
                                {reviewed ? (
                                    <span className="kt-set-done"><Tick />You rejected it</span>
                                ) : (
                                    <>
                                        <small className="is-held"><Hold />On hold</small>
                                        <button type="button" className="st-btn is-ink" onClick={() => setReviewed(true)}>Reject</button>
                                    </>
                                )}
                            </span>
                        </div>
                    </li>
                </ul>
            </div>
            <div className="st-talk" aria-hidden="true">
                {seen && !quiet && (
                    <div className="st-talk-head">
                        <TalkingHead talking={talking} still={still} />
                        <div className="hb-bubble-anchor is-right">
                            <AnimatePresence mode="wait">
                                <Bubble key={say} line={{ id: 0, key: say, text: say, fast: false }} onLeft={false} reduceMotion={still} onTalking={setTalking} />
                            </AnimatePresence>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
