'use client';

import type { ReactNode } from 'react';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { GmailMark, Glyph, RampLogo, SlackLogo } from '../work/kalshi/marks';

gsap.registerPlugin(MotionPathPlugin);

// The home page card: Tally sits between Gmail, Ramp and Slack. Email comes in, bills and questions go out, replies go back.
type Point = [x: number, y: number];
type App = 'gmail' | 'ramp' | 'slack';
type Parcel = 'email' | 'bill' | 'ask';

// Every place is on the 960 × 660 scene. The phone scene has the same shape, so it uses the same numbers, scaled.
const TALLY: Point = [480, 318];
const LINKS: Record<App, [Point, Point, Point, Point]> = {
    gmail: [[168, 318], [270, 318], [370, 318], TALLY],
    ramp: [TALLY, [640, 318], [610, 160], [792, 160]],
    slack: [TALLY, [640, 318], [610, 484], [792, 484]],
};
const STREAK = 24;
const TOKENS: Parcel[] = ['email', 'bill', 'ask'];

function Token({ name }: { name: Parcel }) {
    return <i data-k={`token-${name}`} className="kh-token">{name === 'email' ? <GmailMark size={26} /> : <Glyph name={name} size={26} />}</i>;
}

/** An app icon that opens into a small card when something happens in it. */
function Tile({ app, logo, name, children }: { app: App; logo: ReactNode; name?: string; children: ReactNode }) {
    return (
        <div data-k={app} className={`kh-tile is-${app}`}>
            <i data-k={`${app}-logo`} className="kh-logo">{logo}</i>
            {name && <small data-k={`${app}-name`} className="kh-name">{name}</small>}
            {children}
        </div>
    );
}

export function KalshiCover() {
    const build = ({ tl, $, phone }: Kit) => {
        const unit = phone ? 400 / 960 : 1;
        const icon = phone ? 54 : 124;
        const card = phone ? { width: 130, height: 92 } : { width: 292, height: 196 };
        const corner = phone ? 17 : 38;
        const apps: App[] = ['gmail', 'ramp', 'slack'];

        const open = (app: App, t: number) => tl
            .to($(app), { ...card, duration: 0.55, ease: 'back.out(1.3)' }, t)
            .to($(`${app}-logo`), { left: app === 'ramp' ? corner * 1.56 : corner, top: corner, scale: app === 'ramp' ? 0.78 : 0.5, duration: 0.5, ease: 'power3.out' }, t)
            .to($(`${app}-name`), { autoAlpha: 1, duration: 0.25 }, t + 0.2);
        const close = (app: App, t: number) => tl
            .to($(`${app}-name`), { autoAlpha: 0, duration: 0.12 }, t)
            .to($(app), { width: icon, height: icon, duration: 0.45, ease: 'power3.inOut' }, t + 0.08)
            .to($(`${app}-logo`), { left: '50%', top: '50%', scale: 1, duration: 0.45, ease: 'power3.inOut' }, t + 0.08);
        const show = (name: string, t: number) => tl.fromTo($(name), { autoAlpha: 0, y: 14 * unit }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out', immediateRender: false }, t);
        const hide = (name: string, t: number) => tl.to($(name), { autoAlpha: 0, duration: 0.15 }, t);
        /** Something travels along a link, with a streak of light behind it. It only covers the part you can see between the tiles. */
        const send = (token: Parcel, app: App, back: boolean, t: number, index = 0) => {
            const path = LINKS[app].map(([x, y]) => ({ x: x * unit, y: y * unit }));
            const [start, end] = back ? [0.86, 0.14] : [0.14, 0.86];
            const [dot, lit] = [$(`token-${token}`)[index], $(`lit-${app}`)];
            const move = { duration: 0.85, ease: 'sine.inOut' };
            const light = (at: number) => (back ? -100 * at : STREAK - 100 * at);
            tl.set(dot, { autoAlpha: 1 }, t)
                .fromTo(dot, { scale: 0.6 }, { scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, t)
                .to(dot, { motionPath: { path, type: 'cubic', start, end }, immediateRender: false, ...move }, t)
                .set(dot, { autoAlpha: 0 }, t + 0.85)
                .set(lit, { autoAlpha: 1 }, t)
                .fromTo(lit, { strokeDashoffset: light(start) }, { strokeDashoffset: light(end), immediateRender: false, ...move }, t)
                .to(lit, { autoAlpha: 0, duration: 0.15 }, t + 0.8);
        };
        /** Tally takes it in: a small bump, and its marks ripple while it works. */
        const work = (t: number, times = 1) => tl
            .to($('tally'), { scale: 1.07, duration: 0.14, ease: 'power2.out' }, t).to($('tally'), { scale: 1, duration: 0.4, ease: 'back.out(2.500)' }, t + 0.14)
            .to($('bar'), { scaleY: 0.5, duration: 0.2, ease: 'sine.inOut', stagger: 0.07, yoyo: true, repeat: times * 2 - 1 }, t + 0.05);
        const say = (i: number, t: number, until: number) => {
            tl.fromTo($('say')[i], { autoAlpha: 0, y: 8 * unit }, { autoAlpha: 1, y: 0, duration: 0.25, immediateRender: false }, t).to($('say')[i], { autoAlpha: 0, duration: 0.18 }, until);
        };

        tl.set(apps.flatMap((a) => $(a)), { width: icon, height: icon })
            .set(apps.flatMap((a) => $(`${a}-logo`)), { left: '50%', top: '50%', scale: 1 })
            .set([...apps.flatMap((a) => $(`${a}-name`)), ...TOKENS.flatMap((n) => $(`token-${n}`)), ...$('say'), ...['mail-1', 'sent-1', 'mail-2', 'sent-2', 'bill', 'drafted', 'question', 'answer'].flatMap((n) => $(n))], { autoAlpha: 0 })
            .set($('bar'), { transformOrigin: '50% 50%', scaleY: 1 })
            .set(apps.flatMap((a) => $(`lit-${a}`)), { strokeDasharray: `${STREAK} 200`, autoAlpha: 0 });

        // An invoice: Tally makes the bill, and writes back.
        open('gmail', 0.4); show('mail-1', 0.65);
        hide('mail-1', 1.9); close('gmail', 1.9); send('email', 'gmail', false, 2.05);
        work(2.8, 2); say(0, 2.75, 3.5);
        send('bill', 'ramp', false, 3.6); say(1, 3.6, 5); open('ramp', 4.35); show('bill', 4.55); show('drafted', 5.05);
        send('email', 'gmail', true, 5.3); say(3, 5.25, 6.2); open('gmail', 6.05); show('sent-1', 6.3);
        // A question that isn't Tally's to answer: it asks Priya, then writes back.
        hide('sent-1', 7.4); show('mail-2', 7.55);
        hide('mail-2', 8.8); close('gmail', 8.8); send('email', 'gmail', false, 8.95);
        work(9.7, 2); say(0, 9.65, 10.4);
        send('ask', 'slack', false, 10.5); say(2, 10.5, 12.3); open('slack', 11.25); show('question', 11.45); show('answer', 12.35);
        send('ask', 'slack', true, 12.95); work(13.7);
        send('email', 'gmail', true, 13.95); say(3, 13.9, 14.85); open('gmail', 14.7); show('sent-2', 14.95);
        tl.addLabel('rest', 15.4);

        // Everything folds away, and the rest of the inbox streams through.
        const end = 17.4;
        ['sent-2', 'bill', 'drafted', 'question', 'answer'].forEach((n) => hide(n, end));
        apps.forEach((a, i) => close(a, end + 0.05 + i * 0.08));
        const rush = end + 0.75;
        [0, 1, 2].forEach((i) => send('email', 'gmail', false, rush + i * 0.24, i));
        work(rush + 0.65, 3);
        send('bill', 'ramp', false, rush + 0.8); send('ask', 'slack', false, rush + 1); send('bill', 'ramp', false, rush + 1.3, 1);
        send('email', 'gmail', true, rush + 1.55, 3); send('email', 'gmail', true, rush + 1.8, 4);
        tl.to({}, { duration: 0.3 });
    };
    const path = (app: App) => LINKS[app].map((p, i) => `${['M', 'C', '', ''][i]}${p.join(' ')}`).join(' ');
    return (
        <div className="st-cover st--kalshi">
            <Stage
                label="Tally, an AI agent, sits between Gmail, Ramp and Slack. Maya emails a $1,500 invoice, so Tally drafts the bill in Ramp and replies. Lena asks to extend her agreement, so Tally asks Priya in Slack, she says yes, and Tally replies to Lena."
                size={[960, 660]} phoneSize={[400, 275]} build={build} bare className="kh"
            >
                <svg className="kh-links" viewBox="0 0 960 660" fill="none" strokeLinecap="round" aria-hidden="true">
                    {(['gmail', 'ramp', 'slack'] as const).map((a) => <path key={a} d={path(a)} stroke="#064635" strokeOpacity="0.22" strokeWidth="5" />)}
                    {(['gmail', 'ramp', 'slack'] as const).map((a) => <path data-k={`lit-${a}`} key={a} d={path(a)} pathLength="100" stroke="#fff" strokeWidth="6" />)}
                </svg>
                {[0, 1, 2, 3, 4].map((i) => <Token name="email" key={i} />)}
                {[0, 1].map((i) => <Token name="bill" key={i} />)}
                <Token name="ask" />
                <Tile app="gmail" logo={<GmailMark size={60} />} name="Gmail">
                    <p data-k="mail-1"><b>Maya Chen</b>October invoice for $1,500</p>
                    <p data-k="sent-1"><b>Hi Maya,</b>Got it, thank you!<em><Tick size={20} />Sent</em></p>
                    <p data-k="mail-2"><b>Lena Ortiz</b>Can we extend my agreement?</p>
                    <p data-k="sent-2"><b>Hi Lena,</b>It’s extended!<em><Tick size={20} />Sent</em></p>
                </Tile>
                <Tile app="ramp" logo={<RampLogo height={25} />}>
                    <p data-k="bill">Maya Chen<strong>$1,500</strong></p>
                    <p data-k="drafted" className="is-foot"><em><Tick size={20} />Bill drafted</em></p>
                </Tile>
                <Tile app="slack" logo={<SlackLogo size={58} />} name="Slack">
                    <p data-k="question"><b>Tally</b>Extend Lena’s deal?</p>
                    <p data-k="answer" className="is-foot"><b>Priya</b><q>Yes, go ahead</q></p>
                </Tile>
                <div data-k="tally" className="kh-tally">
                    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" aria-hidden="true">
                        {[6, 10, 14, 18].map((x) => <path data-k="bar" key={x} d={`M${x} 5v14`} stroke="#fff" strokeWidth="2" />)}
                        <path d="M3.500 16.500 20.500 7.500" stroke="#00D395" strokeWidth="2.400" />
                    </svg>
                </div>
                <div className="kh-say">{['Reading', 'Making the bill', 'Asking Priya', 'Writing back'].map((s) => <span data-k="say" key={s}>{s}</span>)}</div>
            </Stage>
        </div>
    );
}
