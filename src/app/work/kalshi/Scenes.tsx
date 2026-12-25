'use client';

import type { ReactNode } from 'react';
import type { Cue } from '@/app/components/story/Commentary';
import { Cursor, Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { Glyph, GmailMark, RampLogo, SlackLogo, TallyMark, type GlyphName } from './marks';
import { TallyFace, feel, type Mood } from './TallyFace';

// Small loops of Tally's own components. Every name, amount and line of copy comes from the prototype.

/* ---- The opening: one invoice, handled ---- */

const HERO_ROWS: [initials: string, name: string, subject: string, what: string, tag: string][] = [
    ['TG', 'Theo Grant', 'Automatic reply', 'Automatic reply. Filed, no response sent', 'Not AP'],
    ['CE', 'Creator Economy Summit', 'Last chance: early-bird passes', 'Not an AP email. Filed, no reply sent', 'Not AP'],
    ['HL', 'Harper Lane', 'Invoice HL-0917', 'Draft created in Ramp, and Harper was told', 'Handled'],
];
const HERO_DOING = ['Reading the email…', 'Drafting the bill in Ramp…', 'Replying to Maya…', 'Draft created in Ramp, and Maya was told'];

export function Hero() {
    const build = ({ tl, $ }: Kit) => {
        const [doing, cards] = [$('doing'), $('card')];
        const say = (i: number, t: number) => {
            tl.set(doing, { autoAlpha: 0 }, t).fromTo(doing[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, t);
            feel(tl, $('face'), (['read', 'work', 'work', 'done'] as const)[i], t);
        };
        tl.set(cards, { autoAlpha: 0, y: 26 }).set($('link'), { scaleX: 0 }).set($('done'), { autoAlpha: 0 }).set($('busy'), { autoAlpha: 1 });
        say(0, 0);
        tl.to(cards[0], { autoAlpha: 1, y: 0, duration: 0.6 }, 0.5);
        say(1, 1.8);
        tl.to($('link')[0], { scaleX: 1, duration: 0.35 }, 1.9).to(cards[1], { autoAlpha: 1, y: 0, duration: 0.6 }, 2.1);
        say(2, 3.4);
        tl.to($('link')[1], { scaleX: 1, duration: 0.35 }, 3.5).to(cards[2], { autoAlpha: 1, y: 0, duration: 0.6 }, 3.7);
        say(3, 4.7);
        tl.set($('busy'), { autoAlpha: 0 }, 4.7).to($('done'), { autoAlpha: 1, duration: 0.25 }, 4.7)
            .addLabel('rest', '+=0.2').to({}, { duration: 2.8 })
            .to([...cards, ...$('link')], { autoAlpha: 0, duration: 0.4 });
        tl.set($('link'), { autoAlpha: 1 }, 0);
    };
    const cards: [icon: ReactNode, title: string, note: string][] = [
        [<GmailMark key="g" size={20} />, 'An invoice arrives', 'Maya Chen, $1,500'],
        [<RampLogo key="r" height={13} />, 'Tally drafts a bill in Ramp', '$1,500, ready to approve'],
        [<TallyFace key="t" size={30} />, 'Tally replies to Maya', 'Received and submitted'],
    ];
    return (
        <Stage
            label="Tally, an AI agent for Kalshi's accounts payable inbox. An invoice arrives from Maya, Tally drafts the bill in Ramp, then replies to Maya."
            size={[1200, 660]} phoneSize={[400, 600]} build={build} className="kt-open"
        >
            <div className="kt-open-app">
                <div className="kt-open-side">
                    <span className="kt-open-logo"><b>Kalshi</b> AP Inbox</span>
                    <b>Autopilot</b><span>Partners</span><span>Queries</span><span>Settings</span>
                </div>
                <div className="kt-open-main">
                    <div className="kt-open-head">
                        <TallyFace name="face" size={38} /><strong>Tally</strong>
                        <span className="kt-open-tools"><span><GmailMark size={13} />Gmail</span><RampLogo height={12} /><span><SlackLogo size={13} />Slack</span><em>Connected</em></span>
                    </div>
                    <div className="kt-open-row is-now">
                        <span className="st-face">MC</span>
                        <span className="grow"><b>Maya Chen Studio</b><small>October invoice · MC-1042</small></span>
                        <span className="kt-open-what">{HERO_DOING.map((d) => <span key={d} data-k="doing">{d}</span>)}</span>
                        <span className="kt-swap"><span data-k="busy" className="st-tag kt-open-busy">In progress</span><span data-k="done" className="st-tag"><Tick />Handled</span></span>
                    </div>
                    {HERO_ROWS.map(([initials, name, subject, what, tag]) => (
                        <div key={name} className="kt-open-row">
                            <span className="st-face">{initials}</span>
                            <span className="grow"><b>{name}</b><small>{subject}</small></span>
                            <span className="kt-open-what"><span>{what}</span></span>
                            <span className="kt-swap"><span className={`st-tag${tag === 'Handled' ? '' : ' is-none'}`}>{tag === 'Handled' && <Tick />}{tag}</span></span>
                        </div>
                    ))}
                </div>
            </div>
            <span className="kt-open-tally"><TallyFace name="face" size={92} /></span>
            <i data-k="link" className="kt-open-link l-0" /><i data-k="link" className="kt-open-link l-1" />
            {cards.map(([icon, title, note], i) => (
                <div key={title} data-k="card" className={`kt-open-card c-${i}`}>
                    <span className="kt-open-icon">{icon}</span>
                    <span><b>{title}</b><small>{note}</small></span>
                </div>
            ))}
        </Stage>
    );
}

/* ---- The problem: what actually lands ---- */

const DAY: [initials: string, name: string, subject: string, tag: string, tone: string][] = [
    ['MC', 'Maya Chen', 'October invoice · MC-1042', 'Invoice', ''],
    ['HL', 'Harper Lane', 'HL-0917 updated', 'Duplicate', 'is-warn'],
    ['SB', 'Sam Brooks', 'October invoice', 'Missing info', 'is-warn'],
    ['LO', 'Lena Ortiz', 'Agreement ending + LO-118', 'Needs the owner', 'is-warn'],
    ['JL', 'Jordan Lee', 'Invoice NP-021 for Nina Patel', 'New partner', 'is-warn'],
    ['NP', 'Nina Patel', 'About my W-9', 'Missing tax form', 'is-warn'],
    ['MC', 'Maya Chen', 'URGENT: updated bank details', 'Fraud', 'is-danger'],
    ['AR', 'Alex Rivera', 'Where do I update my address?', 'Help question', 'is-warn'],
];
const ROW = 54;

// Then the same inbox, sorted by a person. Which email, and what they have to go and do first.
const BY_HAND: [mail: number, first: string, then: string][] = [
    [0, 'Opening Ramp', 'Finding the contract'],
    [1, 'Who runs this one?', 'Asking in Slack'],
    [3, 'Looking up the steps', 'Writing them out'],
];
const HAND_LANE_PHONE = (n: number) => 520 + n * 68;
const MORE = ['Any update on this?', 'Invoice LO-118', 'Did you get my form?'];

export function DayInAP({ say }: { say?: string }) {
    const build = ({ tl, $, phone }: Kit) => {
        const rows = $('row');
        tl.set($('box'), { autoAlpha: 1 }).set($('hand'), { autoAlpha: 0 }).set(rows, { y: -ROW, autoAlpha: 0 })
            .set($('tag'), { autoAlpha: 0, scale: 0.8, transformOrigin: '100% 50%' })
            .set($('count'), { textContent: '0' })
            .set([...$('never'), ...$('cost')], { autoAlpha: 0, y: 14 })
            .set($('hour'), { scaleX: 0, transformOrigin: '0 50%' })
            // The job, what lands, what it takes: one after the other, evenly spaced.
            .fromTo($('fact'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.1)
            .to($('never'), { autoAlpha: 1, y: 0, duration: 0.6 }, 1)
            .to($('cost'), { autoAlpha: 1, y: 0, duration: 0.6 }, 1.9)
            .to($('hour'), { scaleX: 1, duration: 0.22, stagger: 0.16, ease: 'power1.out' }, 2.2);
        // Each email pushes the rest down, a little faster every time.
        let at = 1.1;
        rows.forEach((row, i) => {
            if (i) tl.to(rows.slice(0, i), { y: (n: number) => (i - n) * ROW, duration: 0.4 }, at);
            tl.to(row, { y: 0, autoAlpha: 1, duration: 0.4 }, at)
                .set($('count'), { textContent: String(i + 1) }, at + 0.1)
                .to($('badge'), { scale: 1.18, duration: 0.1 }, at + 0.1)
                .to($('badge'), { scale: 1, duration: 0.2 }, at + 0.2)
                .to($('tag')[i], { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, at + 0.35);
            at += Math.max(0.42, 0.8 - i * 0.08);
        });
        // A short hold: part two has to start before people scroll on.
        tl.addLabel('rest', '+=0.1').to({}, { duration: 1.4 })
            .to([...rows, ...$('never'), ...$('fact'), ...$('cost'), ...$('box')], { autoAlpha: 0, duration: 0.4 });

        // Part two: someone sorts that inbox by hand. Slowly, and another email lands each time.
        const chips = $('chip');
        const more = $('more');
        const home = (n: number) => (phone ? { x: 78, y: 46 + n * 38 } : { x: 48, y: 88 + n * 55 });
        const desk = phone ? { x: 78, y: 352 } : { x: 323, y: 150 };
        const lane = (n: number) => (phone ? { x: 140, y: HAND_LANE_PHONE(n) } : { x: 690, y: LANE_TOP[n] + 32 });
        tl.set($('slot'), { x: (n: number) => home(n).x, y: (n: number) => home(n).y })
            .set(chips, { x: (n: number) => home(n).x, y: (n: number) => home(n).y, autoAlpha: 1 })
            .set(more, { x: (n: number) => home(BY_HAND[n][0]).x - 30, y: (n: number) => home(BY_HAND[n][0]).y, autoAlpha: 0 })
            .set($('mark'), { autoAlpha: 1 })
            .set([...$('dot'), ...$('doing'), ...$('tally-up')], { autoAlpha: 0 })
            .set($('left'), { textContent: String(MAIL.length) })
            .set($('dial'), { strokeDasharray: 1, strokeDashoffset: 1 })
            .to($('hand'), { autoAlpha: 1, duration: 0.45 });
        BY_HAND.forEach(([mail], n) => {
            const t = `hand-${n}`;
            tl.addLabel(t, n ? '-=0.1' : '+=0.3')
                .to(chips[mail], { ...desk, duration: 0.8, ease: 'power2.inOut' }, t)
                .set($('left'), { textContent: String(MAIL.length - 1) }, `${t}+=0.3`)
                .fromTo($('dial'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.3, ease: 'none', immediateRender: false }, `${t}+=0.8`)
                .to($('doing')[n * 2], { autoAlpha: 1, duration: 0.2 }, `${t}+=0.8`)
                .to($('doing')[n * 2], { autoAlpha: 0, duration: 0.15 }, `${t}+=1.9`)
                .to($('doing')[n * 2 + 1], { autoAlpha: 1, duration: 0.2 }, `${t}+=2.05`)
                // Before this one is done, the next has already landed.
                .to(more[n], { ...home(mail), autoAlpha: 1, duration: 0.4 }, `${t}+=1.7`)
                .set($('left'), { textContent: String(MAIL.length) }, `${t}+=1.8`)
                .to($('doing')[n * 2 + 1], { autoAlpha: 0, duration: 0.15 }, `${t}+=3.15`)
                .set($('dial'), { strokeDashoffset: 1 }, `${t}+=3.2`)
                .set(chips[mail].querySelector('[data-k="mark"]'), { autoAlpha: 0 }, `${t}+=3.2`)
                .set(chips[mail].querySelector('[data-k="dot"]'), { autoAlpha: 1 }, `${t}+=3.2`)
                .to(chips[mail], { ...lane(MAIL[mail][2]), duration: 0.9, ease: 'power2.inOut' }, `${t}+=3.2`);
        });
        tl.to($('tally-up'), { autoAlpha: 1, duration: 0.4 }, '+=0.1').to({}, { duration: 3 })
            .to($('hand'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="A day in accounts payable. The job is to keep every partner paid on time, and answered. One shared inbox fills up with an invoice, a duplicate, missing information, a question only the owner can answer, a new partner, a missing tax form, a fraudulent email and a help question. It's never just invoices. It takes the team 4 to 5 hours a day. Then a person sorts the same inbox by hand, stopping to look something up for each email. Every time one is sorted, another arrives, so three are done and seven are still waiting."
            size={[1000, 580]} phoneSize={[400, 890]} build={build} say={say} className="kt-day"
        >
            <div className="kt-day-text">
                <div data-k="fact"><small>The job</small><p>Keep every partner paid on time, and answered.</p></div>
                <div data-k="never"><small>What lands</small><p className="is-big">It&apos;s never just&nbsp;invoices.</p></div>
            </div>
            <div data-k="cost" className="kt-day-cost">
                <small>What it takes</small>
                <p><b>4 to 5 hours daily</b></p>
                <div>{Array.from({ length: 8 }, (_, i) => <i key={i}>{i < 5 && <i data-k="hour" className={i === 4 ? 'is-some' : undefined} />}</i>)}</div>
                <small>From Kalshi’s accounts payable team</small>
            </div>
            <div data-k="box" className="st-card kt-day-inbox">
                <div className="kt-day-head"><GmailMark size={17} /><strong>Accounts payable</strong><span data-k="badge" className="kt-day-count"><span data-k="count">0</span></span></div>
                <div className="kt-day-list">
                    {DAY.map(([initials, name, subject, tag, tone]) => (
                        <div key={subject} data-k="row" className="kt-day-row">
                            <span className="st-face">{initials}</span>
                            <span className="grow"><b>{name}</b><small>{subject}</small></span>
                            <span data-k="tag" className={`st-tag ${tone}`}>{tag}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div data-k="hand" className="kt-hand">
                <span className="kt-heading">One inbox<span data-k="left" className="kt-day-count">7</span></span>
                {MAIL.map(([before]) => <span key={before} data-k="slot" className="kt-slot" />)}
                {LANES.map((l, i) => (
                    <span key={l.title} className={`kt-lane lane-${i}`}><strong>{l.title}</strong><small>{l.byHand ?? l.note}</small></span>
                ))}
                {LANES.map((l, i) => <span key={l.title} className="kt-lane-slot" style={{ top: HAND_LANE_PHONE(i) }} />)}
                <span className="kt-desk" />
                <span className="kt-person">
                    <svg aria-hidden="true" viewBox="0 0 124 124" fill="none" strokeWidth="4">
                        <path d="M62 2H90a32 32 0 0 1 32 32V90a32 32 0 0 1-32 32H34A32 32 0 0 1 2 90V34A32 32 0 0 1 34 2Z" stroke="#d3dcd1" />
                        <path data-k="dial" d="M62 2H90a32 32 0 0 1 32 32V90a32 32 0 0 1-32 32H34A32 32 0 0 1 2 90V34A32 32 0 0 1 34 2Z" stroke="#e0a02f" pathLength={1} />
                    </svg>
                    <b>AP</b>
                </span>
                <span className="kt-doing">
                    <b>AP team, manually</b>
                    <span>{BY_HAND.flatMap(([, first, then]) => [first, then]).map((d) => <small key={d} data-k="doing">{d}</small>)}</span>
                </span>
                {MAIL.map(([before, , lane]) => (
                    <span key={before} data-k="chip" className={`kt-chip ${LANES[lane].tone}`}>
                        <span><span className="kt-swap"><span data-k="mark"><GmailMark size={15} /></span><i data-k="dot" /></span>{before}</span>
                    </span>
                ))}
                {MORE.map((m) => <span key={m} data-k="more" className="kt-chip"><span><GmailMark size={15} />{m}</span></span>)}
                <span data-k="tally-up" className="st-cap">Three sorted. Still seven waiting.</span>
            </div>
        </Stage>
    );
}

/* ---- Whose email is it? ---- */

const LANES: { title: string; note: string; byHand?: string; tone: string }[] = [
    { title: 'Accounts payable', note: 'Theirs to handle', tone: '' },
    { title: 'The partnership owner', note: 'Only they know', tone: 'is-ask' },
    { title: 'General FAQ', note: 'Tally answers', byHand: 'Someone looks it up', tone: 'is-help' },
    { title: 'Not for them', note: 'Nothing to do', tone: 'is-none' },
];
// What lands, what Tally does with it, and whose it is.
const MAIL: [string, string, number][] = [
    ['Invoice MC-1042', 'Bill drafted, Maya told', 0],
    ['Should I keep posting?', 'Priya answers in Slack', 1],
    ['Has this been paid??', 'Told Alex: Nov 7', 0],
    ['How do I update my address?', 'Sent the right Ramp link', 2],
    ['Invoice from someone new', 'Elena confirms who to pay', 1],
    ['Last chance: early-bird', 'Filed, no reply', 3],
    ['HL-0917, sent again', 'Duplicate caught', 0],
];
const LANE_MOOD: Mood[] = ['work', 'ask', 'work', 'unsure'];
const LANE_TOP = [40, 226, 364, 454];
const LANE_TOP_PHONE = [420, 548, 636, 685];

export function InboxSorts({ say }: { say?: string }) {
    const build = ({ tl, $, phone }: Kit) => {
        const chips = $('chip');
        const from = (i: number) => (phone ? { x: 78, y: 46 + i * 38 } : { x: 48, y: 88 + i * 55 });
        const gate = phone ? { x: 78, y: 344 } : { x: 330, y: 258 };
        const slot = (i: number) => {
            const lane = MAIL[i][2];
            const nth = MAIL.slice(0, i).filter((m) => m[2] === lane).length;
            return phone ? { x: 146, y: LANE_TOP_PHONE[lane] + nth * 39 } : { x: 690, y: LANE_TOP[lane] + 32 + nth * 48 };
        };
        tl.set($('slot'), { x: (i: number) => from(i).x, y: (i: number) => from(i).y })
            .set(chips, { x: (i: number) => from(i).x, y: (i: number) => from(i).y, autoAlpha: 0 })
            .set($('after'), { autoAlpha: 0 })
            .to(chips, { autoAlpha: 1, stagger: 0.09, duration: 0.35 }, 0.2);
        feel(tl, $('face'), 'ready', 0);
        chips.forEach((chip, i) => {
            const start = 1.2 + i * 0.8;
            // The flap opens for each email, and the face shows what Tally made of it.
            feel(tl, $('face'), 'read', start);
            feel(tl, $('face'), LANE_MOOD[MAIL[i][2]], start + 0.5);
            const label = chip.querySelector('[data-k="before"]');
            const after = chip.querySelector('[data-k="after"]');
            tl.to(chip, { ...gate, scale: 0.82, duration: 0.5, ease: 'power2.in' }, start)
                .to($('core'), { scale: 1.08, duration: 0.14 }, start + 0.45)
                .fromTo($('ring'), { scale: 1, autoAlpha: 0.7 }, { scale: 1.7, autoAlpha: 0, duration: 0.8 }, start + 0.45)
                .to($('core'), { scale: 1, duration: 0.3 }, start + 0.59)
                .set(label, { autoAlpha: 0 }, start + 0.53)
                .set(after, { autoAlpha: 1 }, start + 0.53)
                .to(chip, { ...slot(i), scale: 1, duration: 0.65, ease: 'power3.out' }, start + 0.55);
        });
        feel(tl, $('face'), 'done', '>');
        tl.addLabel('rest').to({}, { duration: 3.2 }).to(chips, { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="Seven emails wait in one inbox. Tally sorts each one by whose it is: accounts payable, the partnership owner, a general question, or not for them. Then it helps with each."
            size={[1000, 576]} phoneSize={[400, 750]} build={build} say={say} className="kt-sorts"
        >
            <span className="kt-heading is-in">One inbox</span>
            {MAIL.map(([before]) => <span key={before} data-k="slot" className="kt-slot" />)}
            <span data-k="ring" className="kt-ring" />
            <span data-k="core" className="kt-core"><TallyFace name="face" size={112} /></span>
            {LANES.map((l, i) => (
                <span key={l.title} className={`kt-lane lane-${i} ${l.tone}`}><strong>{l.title}</strong><small>{l.note}</small></span>
            ))}
            {MAIL.map(([before, after, lane]) => (
                <span key={before} data-k="chip" className={`kt-chip ${LANES[lane].tone}`}>
                    <span data-k="before"><GmailMark size={15} />{before}</span>
                    <span data-k="after"><i />{after}</span>
                </span>
            ))}
        </Stage>
    );
}

/* ---- Why it isn't an add-on ---- */

export function OwnPlace({ cues }: { cues?: readonly Cue[] }) {
    const build = ({ tl, $, phone }: Kit) => {
        const cx = phone ? 200 : 500;
        const caps = $('cap');
        tl.set([...$('update'), ...$('broken'), ...caps, ...$('own'), ...$('tool'), ...$('wire'), ...$('dot'), ...$('addon'), ...$('tag'), ...$('off')], { autoAlpha: 0 })
            .set($('wire'), { strokeDasharray: 1, strokeDashoffset: 1 })
            .set($('addon'), { x: 0, y: 0, rotation: 0 }).set($('shift'), { y: 0 }).set($('had'), { autoAlpha: 1, x: 0 })
            // 1. What they had: tags in use, the AI waiting for someone to set it up.
            .fromTo($('gmail'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 0.1)
            .to(caps[0], { autoAlpha: 1 }, 0.3)
            .fromTo($('tag'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, stagger: 0.16, duration: 0.3 }, 0.9)
            .fromTo($('off'), { autoAlpha: 0, x: 8 }, { autoAlpha: 1, x: 0, stagger: 0.25, duration: 0.3 }, 1.8)
            // 2. Another add-on: Gmail moves something, and it no longer fits.
            .to([...$('had'), ...$('tag'), caps[0]], { autoAlpha: 0, duration: 0.3 }, 6.2)
            .fromTo($('addon'), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0 }, 6.5)
            .to(caps[1], { autoAlpha: 1 }, 6.6)
            .to($('update'), { autoAlpha: 1, duration: 0.3 }, 8)
            .to($('shift'), { y: 22, duration: 0.45, ease: 'power2.inOut' }, 8.6)
            .to($('addon'), { rotation: 5, x: 10, y: 14, transformOrigin: '100% 0%', duration: 0.5, ease: 'back.out(2.5)' }, 8.75)
            .to($('broken'), { autoAlpha: 1, duration: 0.25 }, 8.9)
            // 3. Its own place, connected to all three.
            .to([...$('gmail'), caps[1]], { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 12.6)
            .fromTo($('own'), { autoAlpha: 0, scale: 0.86, transformOrigin: `${cx}px 50%` }, { autoAlpha: 1, scale: 1, duration: 0.6 }, 13)
            .to(caps[2], { autoAlpha: 1 }, 13.2)
            .set($('wire'), { autoAlpha: 1 }, 13.6)
            .to($('wire'), { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 13.6)
            .fromTo($('tool'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.3 }, 13.6)
            .addLabel('rest', '+=0.2').to({}, { duration: 7.6 })
            .to([...$('own'), ...$('tool'), caps[2], ...$('wire')], { autoAlpha: 0, duration: 0.4 });
        // An email comes in from Gmail, then Tally acts on it in Ramp and Slack. Wires run outwards from Tally.
        const first = phone ? 3 : 0;
        const travel = (i: number, inwards: boolean, t: number) => {
            const wire = $('wire')[first + i] as unknown as SVGPathElement;
            const dot = $('dot')[first + i];
            const length = wire.getTotalLength();
            const place = (p: number) => {
                const { x, y } = wire.getPointAtLength(length * (inwards ? 1 - p : p));
                dot.setAttribute('cx', String(x));
                dot.setAttribute('cy', String(y));
            };
            const along = { p: 0 };
            tl.set(dot, { autoAlpha: 1 }, t)
                .fromTo(along, { p: 0 }, { p: 1, duration: 1, ease: 'power1.inOut', immediateRender: false, onUpdate: () => place(along.p) }, t)
                .set(dot, { autoAlpha: 0 }, t + 1);
        };
        [15, 17.4, 19.8].forEach((t) => {
            travel(0, true, t);
            feel(tl, $('face'), 'read', t + 0.4);
            feel(tl, $('face'), 'work', t + 1.15);
            feel(tl, $('face'), 'done', t + 2.05);
            tl.to($('badge'), { scale: 1.14, duration: 0.15 }, t + 0.95).to($('badge'), { scale: 1, duration: 0.25 }, t + 1.1);
            travel(1, false, t + 1.15);
            travel(2, false, t + 1.15);
        });
    };
    const wires = (phone: boolean) => (phone ? ['M200 330 V383 H84 V436', 'M200 330 V436', 'M200 330 V383 H316 V436'] : ['M340 210 H252', 'M660 160 H748', 'M660 260 H748']);
    const rows: [number, string][] = [[88, 'Invoice'], [64, 'Question'], [76, 'Invoice'], [52, 'Tax form'], [70, 'Question']];
    return (
        <Stage
            label="Three options. What the team had: Gmelius inside Gmail, sorting emails, with its AI features not set up. Another add-on: Gmail changes its layout and the add-on stops working. What I built: Tally in its own workspace, already connected to Gmail, Ramp and Slack."
            size={[1000, 470]} phoneSize={[400, 560]} build={build} cues={cues} className="kt-own"
        >
            <div data-k="gmail" className="st-card kt-own-gmail">
                <div className="kt-own-bar"><GmailMark size={18} /><b>Gmail</b><span data-k="update" className="st-tag is-warn">New layout</span></div>
                <div data-k="shift" className="kt-own-lines">{rows.map(([w, tag]) => <div key={w}><i style={{ width: `${w}%` }} /><span data-k="tag" className="st-tag">{tag}</span></div>)}</div>
                <div data-k="had" className="kt-own-addon">
                    <b>Gmelius</b>
                    <p>Sorting and tags<span className="st-tag">In use</span></p>
                    <p>Drafting with AI<span data-k="off" className="st-tag is-warn">Not set up</span></p>
                    <p>AI assistants<span data-k="off" className="st-tag is-warn">Not set up</span></p>
                </div>
                <div data-k="addon" className="kt-own-addon">
                    <b>Another add-on</b><i /><i /><i />
                    <span data-k="broken" className="st-tag is-danger">Stopped working</span>
                </div>
            </div>
            {[false, true].map((p) => (
                <svg key={String(p)} aria-hidden="true" className={`kt-own-wires${p ? ' for-phone' : ''}`} fill="none" stroke="#00b67a" strokeWidth="2">
                    {wires(p).map((d) => <path key={d} data-k="wire" d={d} pathLength={1} />)}
                    {wires(p).map((d) => <circle key={d} data-k="dot" r="6" fill="#00b67a" stroke="#fff" strokeWidth="2.5" />)}
                </svg>
            ))}
            <div data-k="own" className="kt-own-tally">
                <span data-k="badge" className="kt-own-face"><TallyFace name="face" size={78} /></span>
                <b>Tally</b><small>Reads, checks, and does the work</small>
            </div>
            <span data-k="tool" className="st-card kt-own-tool t-0"><span><GmailMark size={18} />Gmail</span><small>Emails in, replies out</small></span>
            <span data-k="tool" className="st-card kt-own-tool t-1"><span><RampLogo height={15} /></span><small>Bills and payments</small></span>
            <span data-k="tool" className="st-card kt-own-tool t-2"><span><SlackLogo size={18} />Slack</span><small>Questions for people</small></span>
            {['What they had', 'Another add-on', 'A workspace of its own'].map((t) => (
                <span key={t} data-k="cap" className="st-cap" style={{ bottom: 28 }}>{t}</span>
            ))}
        </Stage>
    );
}

/* ---- A familiar inbox, with Tally's work on the side ---- */

const PANEL_MAIL = [
    ['MC', 'Maya Chen', 'October invoice · MC-1042'],
    ['SB', 'Sam Brooks', 'Signed W-9 attached'],
    ['HL', 'Harper Lane', 'Invoice HL-0917'],
    ['LO', 'Lena Ortiz', 'Agreement ending'],
];
const PANEL_STEPS = [
    ['Read the email and the PDF', 'Match it to Maya in Ramp', 'Draft the bill in Ramp', 'Tell Maya it arrived'],
    ['Read the email and the form', 'Check for an invoice number', 'Check the signature'],
];

export function SidePanel({ say }: { say?: string }) {
    const build = ({ tl, $, phone }: Kit) => {
        const away = phone ? { y: 40, x: 0 } : { x: 60, y: 0 };
        const steps = [$('step-0'), $('step-1')];
        const ticks = [$('ok-0'), $('ok-1')];
        tl.set([...$('panel'), ...$('nothing'), ...$('turn'), ...steps.flat(), ...ticks.flat(), $('mail')[1]], { autoAlpha: 0 })
            .set($('spot'), { y: 0 }).set($('panel'), away)
            .fromTo($('list'), { autoAlpha: 0 }, { autoAlpha: 1 }, 0.1)
            .fromTo($('mail')[0], { autoAlpha: 0 }, { autoAlpha: 1 }, 0.3)
            .to($('panel'), { autoAlpha: 1, x: 0, y: 0, duration: 0.6 }, 1.2);
        const run = (n: 0 | 1, start: number) => {
            steps[n].forEach((s, i) => {
                const t = start + i * 0.75;
                tl.to(s, { autoAlpha: 1, duration: 0.25 }, t).to(ticks[n][i], { autoAlpha: 1, duration: 0.2 }, t + 0.5);
            });
            return start + steps[n].length * 0.75 + 0.1;
        };
        let t = run(0, 1.9);
        tl.fromTo($('nothing'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, t);
        t += 2.2;
        tl.to([$('mail')[0], ...steps[0], ...ticks[0], ...$('nothing')], { autoAlpha: 0, duration: 0.25 }, t)
            .to($('spot'), { y: 64, duration: 0.35 }, t)
            .to($('mail')[1], { autoAlpha: 1, duration: 0.3 }, t + 0.25);
        t = run(1, t + 0.7);
        tl.fromTo($('turn'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, t)
            .addLabel('rest', '>0.1').to({}, { duration: 3.4 })
            .to([...$('panel'), ...$('list'), $('mail')[1]], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="A familiar inbox: a list of emails, and the open one beside it. Tally's panel slides in on the right and ticks off each step as it does it. On Maya's invoice there is nothing for you to do. On Sam's, Tally stops and asks you to check a signature."
            size={[1000, 560]} phoneSize={[400, 660]} build={build} say={say}
        >
            <div className="st-card kt-side">
                <div data-k="list" className="kt-side-list">
                    <i data-k="spot" className="kt-side-spot" />
                    {PANEL_MAIL.map(([initials, name, subject]) => (
                        <div key={name}><span className="st-face">{initials}</span><span><b>{name}</b><small>{subject}</small></span></div>
                    ))}
                </div>
                <div data-k="mail" className="kt-side-mail">
                    <b>October invoice · MC-1042</b><small>Maya Chen</small>
                    <p>Hi team,</p><p>Attaching invoice MC-1042 for the October posts. The total is $1,500.</p><p>Please confirm you received it.</p>
                    <span className="kt-arrive-file"><Glyph name="bill" size={16} />MC-1042.pdf</span>
                </div>
                <div data-k="mail" className="kt-side-mail">
                    <b>Signed W-9 attached</b><small>Sam Brooks</small>
                    <p>Hi,</p><p>Here&apos;s the invoice again with a number on it, and the form with my signature.</p>
                    <span className="kt-arrive-file"><Glyph name="bill" size={16} />W-9.pdf</span>
                </div>
            </div>
            <div data-k="panel" className="st-card kt-side-panel">
                <div className="kt-side-head"><TallyMark size={18} /><strong>Tally</strong></div>
                <div className="kt-side-steps">
                    {PANEL_STEPS.map((list, n) => (
                        <ol key={n}>
                            {list.map((s, i) => (
                                <li key={s} data-k={`step-${n}`}>
                                    <span className="kt-swap"><i className="kt-spin" /><span data-k={`ok-${n}`} className={n === 1 && i === 2 ? 'is-warn' : ''}><Tick size={18} /></span></span>{s}
                                </li>
                            ))}
                        </ol>
                    ))}
                </div>
                <div className="kt-side-foot">
                    <p data-k="nothing" className="is-ok">Nothing for you to do.</p>
                    <div data-k="turn" className="is-turn"><p><b>Your turn</b>Does this signature look right?</p><span className="st-btn is-ink">Approve signature</span></div>
                </div>
            </div>
        </Stage>
    );
}

/* ---- One email, read ---- */

export function Arrives({ say }: { say?: string }) {
    const build = ({ tl, $ }: Kit) => {
        tl.set($('asks'), { autoAlpha: 0, y: 20 }).set($('ask'), { autoAlpha: 0, x: -8 })
            .fromTo($('mark'), { backgroundSize: '0% 100%' }, { backgroundSize: '0% 100%', duration: 0.01 }, 0)
            .fromTo($('mail'), { autoAlpha: 0, y: -26 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.2);
        $('mark').forEach((m, i) => tl.to(m, { backgroundSize: '100% 100%', duration: 0.45, ease: 'power2.inOut' }, 1.3 + i * 0.55));
        tl.to($('asks'), { autoAlpha: 1, y: 0 }, 3.7)
            .to($('ask'), { autoAlpha: 1, x: 0, stagger: 0.4 }, 4.1)
            .addLabel('rest', '+=0.2').to({}, { duration: 3.4 })
            .to([...$('mail'), ...$('asks')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Maya emails an invoice. Tally highlights the invoice number, the amount and her request, and finds two asks: send it to Ramp, and confirm receipt." size={[520, 560]} build={build} say={say}>
            <div data-k="mail" className="st-card kt-arrive">
                <div className="kt-arrive-head"><span className="st-face">MC</span><span className="grow"><b>Maya Chen</b><small>October invoice · MC-1042</small></span><GmailMark size={17} /></div>
                <div className="kt-arrive-body">
                    <p>Hi team,</p>
                    <p>Attaching invoice <mark data-k="mark">MC-1042</mark> for the October posts. The total is <mark data-k="mark">$1,500</mark>.</p>
                    <p><mark data-k="mark">Please confirm you received it.</mark></p>
                    <span className="kt-arrive-file"><Glyph name="bill" size={16} />MC-1042.pdf</span>
                </div>
            </div>
            <div data-k="asks" className="st-card kt-asks">
                <div className="kt-asks-head"><TallyMark size={16} />Two asks in this email</div>
                <div data-k="ask"><i>1</i>Send MC-1042 to Ramp</div>
                <div data-k="ask"><i>2</i>Confirm receipt with Maya</div>
            </div>
        </Stage>
    );
}

/* ---- The turn: from recommending to doing ---- */

export function Turn({ say }: { say?: string }) {
    const build = ({ tl, $, press }: Kit) => {
        tl.set($('new'), { autoAlpha: 0, y: 26 })
            .set($('done'), { autoAlpha: 0 })
            .set($('sent'), { autoAlpha: 0 })
            .set($('bar'), { scaleX: 0, transformOrigin: '0 50%' })
            .set($('cap-new'), { autoAlpha: 0 })
            .set($('cursor'), { x: 360, y: 470, autoAlpha: 1 })
            .fromTo($('old'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, 0.1);
        press('go', '+=0.7', 0);
        tl.set($('ask')[0], { autoAlpha: 0 }).set($('sent')[0], { autoAlpha: 1 });
        press('go', '+=0.25', 1);
        tl.set($('ask')[1], { autoAlpha: 0 }).set($('sent')[1], { autoAlpha: 1 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.5')
            .to([...$('old'), ...$('cap-old')], { autoAlpha: 0, y: -18, duration: 0.4, ease: 'power2.in' })
            .to($('new'), { autoAlpha: 1, y: 0, duration: 0.6 })
            .to($('cap-new'), { autoAlpha: 1 }, '<');
        [0, 1].forEach((i) => {
            tl.to($('bar')[i], { scaleX: 1, duration: 0.7, ease: 'power1.inOut' }, '+=0.2')
                .to($('spin')[i], { autoAlpha: 0, duration: 0.15 })
                .to($('done')[i], { autoAlpha: 1, duration: 0.2 }, '<');
        });
        tl.set($('working'), { autoAlpha: 0 }).set($('handled'), { autoAlpha: 1 })
            .addLabel('rest').to({}, { duration: 3 })
            .to([...$('new'), ...$('cap-new')], { autoAlpha: 0, duration: 0.4 });
    };
    const rows: [string, string, string, 'bill' | 'ask'][] = [
        ['Send MC-1042 to Ramp', 'Matched, with no duplicate', 'Send to Ramp', 'bill'],
        ['Confirm receipt with Maya', 'Goes out once the draft exists', 'Reply', 'ask'],
    ];
    return (
        <Stage label="First version: Tally recommends two steps and a person clicks each one. Final version: the same two steps finish by themselves." size={[520, 560]} build={build} say={say}>
            <div data-k="old" className="st-card kt-old">
                <div className="st-row kt-old-head"><span className="kt-mark"><TallyMark size={17} /></span><strong>Tally recommends</strong></div>
                {rows.map(([title, note, action, icon], i) => (
                    <div key={title} className="kt-step">
                        <span className="kt-icon"><Glyph name={icon} /></span>
                        <span className="grow"><b>{title}</b><small>{note}</small></span>
                        <span className="kt-swap">
                            <span data-k="ask"><span data-k="go" className={`st-btn${i === 0 ? ' is-main' : ''}`}>{action}</span></span>
                            <span data-k="sent" className="kt-sent"><Tick /> Done</span>
                        </span>
                    </div>
                ))}
            </div>
            <div data-k="new" className="st-card kt-new">
                <div className="kt-open">
                    <div className="st-row">
                        <span className="kt-badge"><TallyMark size={18} /></span>
                        <span className="kt-state"><b data-k="working">Working</b><b data-k="handled" style={{ visibility: 'hidden' }}>Handled automatically</b></span>
                    </div>
                    <div className="kt-say">
                        <p data-k="working">On it: send MC-1042 to Ramp, then let Maya know.</p>
                        <p data-k="handled" style={{ visibility: 'hidden' }}>Draft created in Ramp and Maya was told it was received. Nothing needed from you.</p>
                    </div>
                </div>
                <div className="kt-bars"><i><i data-k="bar" /></i><i><i data-k="bar" /></i></div>
                {['Send MC-1042 to Ramp', 'Confirm receipt with Maya'].map((t) => (
                    <div key={t} className="kt-done">
                        <span className="kt-swap"><i data-k="spin" className="kt-spin" /><span data-k="done"><Tick size={18} /></span></span>
                        <span>{t}</span>
                    </div>
                ))}
            </div>
            <span data-k="cap-old" className="st-cap" style={{ bottom: 40 }}>First version. Two clicks, every time.</span>
            <span data-k="cap-new" className="st-cap" style={{ bottom: 40 }}>Now. No clicks.</span>
            <Cursor />
        </Stage>
    );
}

/* ---- The scam: one letter off ---- */

const REAL = 'mayachen';
const FAKE = 'mayachenn';

export function Lookalike({ say }: { say?: string }) {
    const build = ({ tl, $ }: Kit) => {
        tl.set([...$('held'), ...$('why')], { autoAlpha: 0, y: 10 })
            .set($('fake'), { autoAlpha: 0, y: 14 })
            .fromTo($('real'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0 }, 0.2)
            .to($('fake'), { autoAlpha: 1, y: 0 }, 0.7);
        FAKE.split('').forEach((_, i) => {
            const pair = [$('r')[i], $('f')[i]].filter(Boolean);
            tl.to(pair, { backgroundColor: i < REAL.length ? '#d7f2e4' : '#fbd3ce', color: i < REAL.length ? '#0c1110' : '#c0352b', duration: 0.12 }, 1.4 + i * 0.16);
        });
        tl.to($('f')[REAL.length], { scale: 1.28, duration: 0.2 }).to($('f')[REAL.length], { scale: 1, duration: 0.3 })
            .to($('held'), { autoAlpha: 1, y: 0 }, '+=0.1')
            .to($('why'), { autoAlpha: 1, y: 0 }, '<0.2')
            .addLabel('rest').to({}, { duration: 3.4 })
            .to([...$('real'), ...$('fake'), ...$('held'), ...$('why')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Two email addresses compared letter by letter. The second has one extra n, so Tally holds the email and sends no reply." size={[440, 440]} build={build} say={say}>
            <div className="st-card kt-look">
                <div data-k="real"><small>On file</small><p>{REAL.split('').map((c, i) => <span key={i} data-k="r">{c}</span>)}<em>.example</em></p></div>
                <div className="st-line" />
                <div data-k="fake"><small>This email</small><p>{FAKE.split('').map((c, i) => <span key={i} data-k="f">{c}</span>)}<em>.example</em></p></div>
            </div>
            <div className="kt-held">
                <span data-k="held" className="st-tag is-danger"><Glyph name="quarantine" size={16} />Quarantined</span>
                <span data-k="why" className="st-sub">No reply sent</span>
            </div>
        </Stage>
    );
}

/* ---- When it needs a person: the email, the question, the answer ---- */

export function LenaAsks() {
    const build = ({ tl, $ }: Kit) => {
        tl.set([...$('rule'), ...$('pass')], { autoAlpha: 0 }).set($('wire'), { scaleX: 0 }).set($('mark'), { backgroundSize: '0% 100%' })
            .fromTo($('mail'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 0.2)
            .to($('mark'), { backgroundSize: '100% 100%', duration: 0.6, ease: 'power2.inOut' }, 1.1)
            .to($('rule'), { autoAlpha: 1, duration: 0.3 }, 1.8)
            .to($('wire'), { scaleX: 1, duration: 0.3 }, 2.1)
            .to($('pass'), { autoAlpha: 1, duration: 0.3 }, 2.3);
        feel(tl, $('face'), 'read', 0.1);
        feel(tl, $('face'), 'unsure', 1.8);
        feel(tl, $('face'), 'ask', 2.4);
        tl
            .addLabel('rest', '+=0.1').to({}, { duration: 7.9 })
            .to([...$('mail'), ...$('rule'), ...$('pass')], { autoAlpha: 0, duration: 0.4 })
            .to($('wire'), { scaleX: 0, duration: 0.4 }, '<');
    };
    return (
        <Stage label="Lena emails to ask if her agreement can be extended. Tally sees that this needs a decision, and passes it to Priya in Slack." size={[440, 440]} build={build}>
            <div data-k="mail" className="st-card kt-arrive kt-lena">
                <div className="kt-arrive-head"><span className="st-face">LO</span><span className="grow"><b>Lena Ortiz</b><small>Agreement ending</small></span><GmailMark size={18} /></div>
                <div className="kt-arrive-body">
                    <p>Hi,</p>
                    <p>My agreement ends this week. <mark data-k="mark">Can we extend it?</mark> I&apos;d like to know if I should keep posting.</p>
                    <p>Lena</p>
                </div>
            </div>
            <div className="kt-pass">
                <TallyFace name="face" size={40} />
                <span data-k="rule" className="st-tag is-warn">Needs a person</span>
                <i data-k="wire" />
                <span data-k="pass" className="kt-src"><SlackLogo size={14} /> Asking Priya</span>
            </div>
        </Stage>
    );
}

export function AskInSlack() {
    const build = ({ tl, $, press }: Kit) => {
        // Tally is typing while the email beside this one gets read.
        tl.set($('answer'), { autoAlpha: 0, y: 12 }).set($('sent'), { autoAlpha: 0 }).set($('send'), { autoAlpha: 1 }).set($('ask'), { autoAlpha: 0, y: 14 })
            .set($('cursor'), { x: 330, y: 390, autoAlpha: 0 })
            .fromTo($('typing'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.8)
            .to($('typing'), { autoAlpha: 0, duration: 0.15 }, 2)
            .to($('ask'), { autoAlpha: 1, y: 0 }, 2.1)
            .to($('answer'), { autoAlpha: 1, y: 0 }, 3.6)
            .to($('cursor'), { autoAlpha: 1, duration: 0.3 }, 4.4);
        feel(tl, $('face'), 'ask', 0);
        tl.addLabel('approve', 4.7);
        press('send', 'approve');
        feel(tl, $('face'), 'done', '>');
        tl.set($('send'), { autoAlpha: 0 }).set($('sent'), { autoAlpha: 1 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.3')
            .addLabel('rest').to({}, { duration: 3.4 })
            .to([...$('ask'), ...$('answer')], { autoAlpha: 0, duration: 0.4 }, 10.6);
    };
    return (
        <Stage label="In Slack, Tally tells Priya that Lena wants to extend, with a reply already drafted. Priya approves it with one click." size={[440, 440]} build={build}>
            <div className="st-card kt-slack">
                <div className="kt-slack-bar"><SlackLogo size={15} /> Priya Shah</div>
                <div data-k="typing" className="kt-typing"><TallyFace mood="work" size={36} /><small>Tally is typing…</small></div>
                <div data-k="ask" className="kt-slack-msg">
                    <TallyFace name="face" size={36} />
                    <div>
                        <b>Tally</b>
                        <p>Lena&apos;s agreement ends this week, and Lena would like to extend it. Is that OK with you?</p>
                        <div className="kt-draft">
                            <small>Reply to Lena, if you approve</small>
                            <p>Your agreement is extended through December.</p>
                            <span className="kt-swap"><span data-k="send" className="st-btn is-ink">Approve and send</span><span data-k="sent" className="kt-sent"><Tick /> Approved</span></span>
                        </div>
                    </div>
                </div>
                <div data-k="answer" className="kt-slack-msg"><span className="st-face">PS</span><div><b>Priya</b><p>Yes, let&apos;s extend it. Thanks!</p></div></div>
            </div>
            <Cursor />
        </Stage>
    );
}

export function Reply() {
    const build = ({ tl, $, at, phone }: Kit) => {
        const lines = $('line');
        // Lena's answer sits just under the reply, so the thread scrolls up by whatever it needs.
        const below = at('mail', 0, 1).y + 14;
        const up = below + $('thanks')[0].offsetHeight + 40 - (phone ? 410 : 430);
        tl.set($('thread'), { y: 0 }).set($('thanks'), { top: below, autoAlpha: 0, y: 22 }).set($('smile'), { scale: 0 });
        tl.set([...lines, ...$('src')], { autoAlpha: 0, y: 8 }).set($('sent'), { autoAlpha: 0 }).set($('mark'), { backgroundSize: '0% 100%' })
            .fromTo($('mail'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, 0.1)
            .to($('src')[0], { autoAlpha: 1, y: 0 }, 0.5)
            .to(lines, { autoAlpha: 1, y: 0, stagger: 0.5 }, 1)
            .to($('mark'), { backgroundSize: '100% 100%', duration: 0.7, ease: 'power2.inOut' }, 2.2)
            .to($('sent'), { autoAlpha: 1, duration: 0.3 }, 3.3);
        feel(tl, $('face'), 'work', 0);
        feel(tl, $('face'), 'done', 3.3);
        tl
            .to($('src')[1], { autoAlpha: 1, y: 0 }, 3.5)
            .to($('src'), { autoAlpha: 0, duration: 0.3 }, 5.2)
            .to($('thread'), { y: -up, duration: 0.8, ease: 'power2.inOut' }, 5.4)
            .to($('thanks'), { autoAlpha: 1, y: 0, duration: 0.5 }, 6)
            .to($('smile'), { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 6.6)
            .addLabel('rest', '+=0.1').to({}, { duration: 3.6 })
            .to([...$('mail'), ...$('thanks')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Tally's reply to Lena: the agreement is approved and extended through December, so please keep posting. Lena writes back to say thank you." size={[560, 430]} phoneSize={[430, 410]} build={build}>
            <div data-k="thread" className="kt-thread">
            <div data-k="mail" className="st-card kt-mail">
                <div className="st-row kt-mail-head"><TallyFace name="face" size={38} /><span className="grow"><b>Accounts Payable</b><small>to Lena Ortiz</small></span><span data-k="sent" className="kt-sent"><Tick /> Sent</span></div>
                <div className="kt-mail-body">
                    <p data-k="line">Hi Lena,</p>
                    <p data-k="line">Good news. <mark data-k="mark">Your agreement is approved and extended through December.</mark></p>
                    <p data-k="line">Please keep posting next week, as planned.</p>
                    <p data-k="line">Accounts Payable</p>
                </div>
            </div>
            <div data-k="thanks" className="st-card kt-mail kt-thanks">
                <span className="st-face">LO</span>
                <span><b>Lena Ortiz</b><p>That&apos;s great news, thank you! <i data-k="smile">😊</i></p></span>
            </div>
            </div>
            <div className="kt-sources">
                <span data-k="src" className="kt-src"><SlackLogo size={14} /> Priya approved</span>
                <span data-k="src" className="kt-src"><GmailMark size={14} /> Same email thread</span>
            </div>
        </Stage>
    );
}

/* ---- Five checks: one invoice that adds up, and one that doesn't ---- */

// The question, then what Tally finds on the first invoice and on the second.
const GATES: [icon: GlyphName, question: string, good: string, bad: string][] = [
    ['partner', 'Is it really them?', 'Known sender, tax form on file', 'Known sender, tax form on file'],
    ['bill', 'Can Tally read all of it?', 'Every field read from the PDF', 'Every field read from the PDF'],
    ['needs', 'Does it add up?', '10 × $150 is $1,500', '10 × $50 is $500, not $5,000'],
    ['checks', 'Does it match Kalshi’s records?', 'Agrees with Ramp and the contract', 'On hold until the total is fixed'],
    ['history', 'Is every step on record?', 'Saved: what was checked, who decided', 'Saved, with the reason it stopped'],
];
const BILLS = [
    { who: 'Maya Chen Studio', from: 'billing@mayachen.example', no: 'MC-1042', rate: '$150', total: '$1,500' },
    { who: 'Lane Media', from: 'harper@lanemedia.example', no: 'HL-0921', rate: '$50', total: '$5,000' },
];
const STOP = 2;

export function SafeChecks({ say }: { say?: string }) {
    const build = ({ tl, $, phone }: Kit) => {
        const bills = $('bill');
        const lights = [0, 1].flatMap((p) => GATES.flatMap((_, i) => $(`lit-${p}-${i}`)));
        const tilt = phone ? 0 : 60;
        tl.set([...$('tick'), ...$('warn'), ...$('good'), ...$('bad'), ...$('verdict'), ...lights, ...$('beam')], { autoAlpha: 0 })
            .set($('fill'), { scaleY: 0, transformOrigin: '50% 0' })
            .set($('ring'), { autoAlpha: 0, scale: 1 })
            .set(bills, { autoAlpha: 0, x: -tilt, y: phone ? -20 : 0 });

        const run = (pass: 0 | 1, start: number) => {
            const found = $(pass ? 'bad' : 'good');
            tl.to(bills[pass], { autoAlpha: 1, x: 0, y: 0, duration: 0.55 }, start);
            GATES.forEach((_, i) => {
                const t = start + 0.7 + i * 0.95;
                const stopped = pass === 1 && i === STOP;
                const waiting = pass === 1 && i === STOP + 1;
                const lit = $(`lit-${pass}-${i}`);
                if (!waiting) {
                    tl.fromTo($('ring')[i], { autoAlpha: 0.9, scale: 1 }, { autoAlpha: 0, scale: 1.7, duration: 0.7 }, t);
                    if (i === 1) {
                        // Reading: a light passes down the whole page.
                        tl.set($('beam')[pass], { top: '0%', autoAlpha: 1 }, t)
                            .to($('beam')[pass], { top: '100%', duration: 0.7, ease: 'power1.inOut' }, t)
                            .to($('beam')[pass], { autoAlpha: 0, duration: 0.15 }, t + 0.6);
                    }
                    if (lit.length) tl.to(lit, { autoAlpha: 1, duration: 0.25 }, t);
                    tl.to($(stopped ? 'warn' : 'tick')[i], { autoAlpha: 1, duration: 0.2 }, t + 0.45);
                }
                tl.fromTo(found[i], { autoAlpha: 0, y: 5 }, { autoAlpha: 1, y: 0, duration: 0.35 }, t + 0.45);
                // What was being looked at lets go, except the line that doesn't add up.
                if (lit.length && !stopped) tl.to(lit, { autoAlpha: 0, duration: 0.3 }, t + 0.85);
                if (i < GATES.length - 1 && !(pass === 1 && i >= STOP)) tl.to($('fill')[i], { scaleY: 1, duration: 0.4, ease: 'power1.inOut' }, t + 0.6);
            });
            const end = start + 0.7 + GATES.length * 0.95;
            tl.fromTo($('verdict')[pass], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45 }, end);
            return end + 0.45;
        };

        const first = run(0, 0.2);
        tl.addLabel('rest', first);
        const swap = first + 1.8;
        tl.to([bills[0], $('verdict')[0]], { autoAlpha: 0, x: phone ? 0 : 40, duration: 0.35, ease: 'power2.in' }, swap)
            .to([...$('good'), ...$('tick')], { autoAlpha: 0, duration: 0.3 }, swap)
            .to($('fill'), { scaleY: 0, duration: 0.35 }, swap);
        const second = run(1, swap + 0.4);
        tl.to({}, { duration: 3.2 }, second)
            .to([bills[1], $('verdict')[1], ...$('bad'), ...$('tick'), ...$('warn'), ...$('fill')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="Two invoices go through the same five checks: who sent it, whether it can be read, whether it adds up, whether it matches the record, and whether every step is saved. The first passes and Tally sends it to Ramp. The second says 10 posts at $50 is $5,000, so Tally stops and asks a person."
            size={[1000, 560]} phoneSize={[400, 810]} build={build} say={say}
        >
            <div className="kt-safe-bills">
                {BILLS.map((bill, p) => (
                    <div key={bill.no} data-k="bill" className="st-card kt-bill">
                        <div className="kt-bill-from">
                            <span data-k={`lit-${p}-0`} className="kt-lit" />
                            <GmailMark size={15} /><span>{bill.from}</span>
                        </div>
                        <div className="kt-bill-page">
                            <i data-k="beam" className="kt-beam" />
                            <div className="kt-bill-top">
                                <div><small>Invoice</small><b>{bill.who}</b></div>
                                <div><small>Number</small><b>{bill.no}</b></div>
                            </div>
                            <div className={`kt-bill-sum${p === 1 ? ' is-off' : ''}`}>
                                <span data-k={`lit-${p}-${STOP}`} className="kt-lit" />
                                <div><small>Sponsored posts</small><span>10 × {bill.rate}</span></div>
                                <div><small>Total</small><b>{bill.total}</b></div>
                            </div>
                            <div className="kt-bill-deal">
                                {p === 0 && <span data-k="lit-0-3" className="kt-lit" />}
                                <Glyph name="invoice" size={17} /><span>Contract: 10 posts at {bill.rate}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <ol className="kt-gates">
                {GATES.map(([icon, question, good, bad], i) => (
                    <li key={question}>
                        <span className="kt-gate-dot">
                            <i data-k="ring" className="kt-gate-ring" />
                            <Glyph name={icon} size={19} />
                            <span data-k="tick" className="kt-gate-mark"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 9.500 3.300 3.300L14 5.800" /></svg></span>
                            <span data-k="warn" className="kt-gate-mark is-warn"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round"><path d="M9 4v6M9 13.600v.010" /></svg></span>
                        </span>
                        {i < GATES.length - 1 && <span className="kt-gate-wire"><i data-k="fill" /></span>}
                        <b>{question}</b>
                        <span className="kt-gate-found">
                            <span data-k="good">{good}</span>
                            <span data-k="bad" className={i === STOP ? 'is-warn' : undefined}>{bad}</span>
                        </span>
                    </li>
                ))}
            </ol>
            <div className="kt-verdicts">
                <span data-k="verdict" className="kt-verdict"><RampLogo height={13} /> All five pass. Tally sends it.</span>
                <span data-k="verdict" className="kt-verdict is-warn"><Glyph name="partner" size={18} /> Tally stops. A person takes a look.</span>
            </div>
        </Stage>
    );
}
