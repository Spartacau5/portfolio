'use client';

import type { ReactNode } from 'react';
import { Stage, type Kit } from '@/app/components/story/Stage';
import { CASE_LINES } from '@/app/lib/buddyLines';

// The grades, ideas and moves all come from the workshop boards.

/* ---- The opening: ideas on sticky notes become the product ---- */

type Note = { idea: string; color: string; wide: [x: number, y: number]; phone: [x: number, y: number]; tilt: number };
// Each idea lands on the part of the dashboard it turned into (the widget with the same place in the list).
const NOTES: Note[] = [
    { idea: 'Mobility cards', color: '#d6c6fb', wide: [118, 168], phone: [28, 146], tilt: -5 },
    { idea: 'Expense tools', color: '#ffb8e6', wide: [290, 392], phone: [150, 226], tilt: 4 },
    { idea: 'EV charging', color: '#b9f0c4', wide: [462, 176], phone: [252, 132], tilt: 3 },
    { idea: 'Driver activity', color: '#bfe3ff', wide: [634, 398], phone: [40, 372], tilt: -4 },
    { idea: 'Parking insights', color: '#d6c6fb', wide: [806, 166], phone: [226, 398], tilt: 5 },
    { idea: 'Fleet software', color: '#ffb8e6', wide: [962, 384], phone: [0, 0], tilt: -3 },
];
// The home page card is a different shape, so its notes start in different spots.
const CARD_WIDE: [number, number][] = [[66, 190], [236, 428], [404, 200], [574, 434], [744, 190], [896, 420]];
const CARD_PHONE: [number, number][] = [[18, 74], [92, 172], [162, 78], [232, 174], [304, 76], [0, 0]];
const DRIVERS: [initials: string, color: string][] = [
    ['MR', '#d8c7b4'], ['TB', '#c9d6e2'], ['LK', '#f0d2b8'], ['GF', '#e9e4e2'], ['FD', '#dcefd9'], ['AS', '#e3e3e3'], ['HS', '#eefc7a'], ['DV', '#fbdcc6'],
    // The taller home page card has room for one more row.
    ['JO', '#d9d3f0'], ['NP', '#cfe8e4'], ['EB', '#f6d5de'], ['CW', '#e8e2c8'],
];
const DOTS: [x: number, y: number, r: number, color: string][] = [
    [330, 92, 44, '#f2909a'], [462, 118, 14, '#f2909a'], [560, 60, 5, '#e0607c'], [372, 34, 8, '#2c9a5f'], [448, 70, 7, '#2c9a5f'], [250, 60, 5, '#f4cc1d'], [276, 38, 5, '#f4cc1d'], [520, 170, 22, '#f2909a'], [410, 150, 4, '#2c9a5f'], [596, 128, 9, '#2c9a5f'],
];

/** `card` is the same scene, laid out for the home page card. */
export function Hero({ card }: { card?: boolean }) {
    const build = ({ tl, $, at, phone }: Kit) => {
        const [notes, names, widgets, dots] = [$('note'), $('name'), $('widget'), $('dot')];
        const size = phone ? (card ? 82 : 116) : 166;
        // The phone dashboard leaves out what doesn't fit.
        const used = NOTES.map((_, i) => i).filter((i) => widgets[i].offsetWidth > 0);

        tl.set(notes, { autoAlpha: 0 }).set(names, { autoAlpha: 1 }).set([...widgets, ...$('cost')], { autoAlpha: 0 }).set(dots, { scale: 0, transformOrigin: '50% 50%' })
            .set($('line'), { strokeDashoffset: 1 }).set($('title'), { autoAlpha: 0, y: 12 }).set($('app'), { autoAlpha: 0, y: 90 })
            .to($('title')[0], { autoAlpha: 1, y: 0 }, 0.2);
        used.forEach((i, n) => {
            const { wide, phone: small, tilt, color } = NOTES[i];
            const [x, y] = card ? (phone ? CARD_PHONE : CARD_WIDE)[i] : phone ? small : wide;
            tl.set(notes[i], { x, y, width: size, height: size, rotation: tilt, scale: 1.25, backgroundColor: color, borderRadius: 4 }, 0)
                .to(notes[i], { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }, 0.5 + n * 0.2);
        });

        // The product comes up behind them, and every note settles into its place.
        const start = card ? 3 : 2.5;
        tl.to($('app'), { autoAlpha: 1, y: 0, duration: 0.9 }, start)
            .to($('title')[0], { autoAlpha: 0, y: -12, duration: 0.3 }, start + 0.5)
            .to($('title')[1], { autoAlpha: 1, y: 0 }, start + 0.8);
        used.forEach((i, n) => {
            const t = start + 0.6 + n * 0.28;
            const widget = widgets[i];
            tl.to(notes[i], { ...at('widget', 0, 0, i), width: widget.offsetWidth, height: widget.offsetHeight, rotation: 0, borderRadius: 12, duration: 0.85, ease: 'power3.inOut' }, t)
                .to(names[i], { autoAlpha: 0, duration: 0.25 }, t + 0.35)
                .to(notes[i], { backgroundColor: i === 0 ? '#16864a' : '#ffffff', duration: 0.35 }, t + 0.5)
                .to(widget, { autoAlpha: 1, duration: 0.2 }, t + 0.66)
                .to(notes[i], { autoAlpha: 0, duration: 0.25 }, t + 0.72);
        });
        const landed = start + 0.6 + used.length * 0.28 + 0.6;
        tl.to($('cost'), { autoAlpha: 1, duration: 0.3 }, start + 1.5)
            .to(dots, { scale: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(1.8)' }, landed - 0.3)
            .to($('line'), { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, landed - 0.3)
            .addLabel('rest', landed + 1.4).to({}, { duration: 4 }, landed + 1.4)
            .to([...$('app'), ...$('title').slice(1)], { autoAlpha: 0, duration: 0.5 });
    };
    return (
        <Stage
            label="Sticky notes from the workshops: mobility cards, expense tools, EV charging, driver activity, parking insights and fleet software. Each one flies into place and becomes part of the final product, a dashboard for ParkMobile business customers."
            size={card ? [1100, 756] : [1200, 660]} phoneSize={card ? [400, 275] : [400, 600]} build={build} bare={card} className={`ar-open${card ? ' is-cover' : ''}`}
        >
            <p data-k="title" className="ar-title">25+ customer interviews and 3 internal workshops…</p>
            <p data-k="title" className="ar-title">…became the 2-year roadmap of a $1 billion mobility platform</p>
            <div data-k="app" className="ar-app">
                <div className="ar-app-bar"><i>P</i>ParkMobile</div>
                <div className="ar-app-side">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
                <p className="ar-app-hello">Good afternoon, <em>Mika!</em></p>
                <span className="ar-app-button">Export Data</span>
                <div data-k="widget" className="ar-w is-card">
                    <b>Tired of chasing receipts?</b><p>With Mobility Cards, your team can park, charge and expense within limits you set.</p>
                    <span className="ar-bank"><i /><small>ParkMobile</small><small>4000 1234 5678 9010</small></span>
                </div>
                <div data-k="cost" className="ar-w is-cost"><span>Avg Parking Cost<em>+14%</em></span><strong>$6<small>/hour</small></strong></div>
                <div data-k="widget" className="ar-w is-spend"><span>Total Spend<em>+14%</em></span><strong>$428</strong></div>
                <div data-k="widget" className="ar-w is-ev"><span>EV Charging<em>+12%</em></span><strong>40<small>%</small></strong>
                    <svg aria-hidden="true" viewBox="0 0 90 40" fill="none"><path data-k="line" pathLength={1} strokeDasharray="1" d="M2 34c10 2 12-6 22-6s10 4 18 0 10-18 20-16 8 8 14 4 6-10 12-12" stroke="#2c9a5f" strokeWidth="2.500" strokeLinecap="round" /></svg>
                </div>
                <div data-k="widget" className="ar-w is-map">
                    <svg aria-hidden="true" viewBox="0 0 640 250" preserveAspectRatio="xMidYMid slice" fill="none">
                        <path d="M0 0h640v250H0z" fill="#f3f4f3" /><path d="M0 0h232c-8 34-40 52-34 84s36 40 22 78-52 44-60 88H0zM300 0h92c12 22 2 44-22 50s-62-14-70-50z" fill="#dfe5e6" />
                        <path d="M232 250c30-60 96-70 140-104s70-110 268-120M372 146c60 20 150 10 268 60M330 92 300 250M462 118l40 132M330 92c50-10 90-50 100-92" stroke="#dcdfdd" strokeWidth="3" />
                        <path d="M560 0c-16 40 12 62 0 96s30 60 22 92 10 40 6 62" stroke="#c3c8c5" strokeWidth="2.500" />
                        {DOTS.map(([x, y, r, color], i) => <circle key={i} data-k="dot" cx={x} cy={y} r={r} fill={color} fillOpacity={r > 12 ? 0.8 : 1} />)}
                    </svg>
                    <b>Driver Activity</b>
                </div>
                <div data-k="widget" className="ar-w is-odd"><p><b>Unusual parking.</b> 3% of trips were outside normal travel times</p><strong>3%</strong></div>
                <div data-k="widget" className="ar-w is-drivers"><b>Drivers <small>22</small></b><p>{DRIVERS.slice(0, card ? 12 : 8).map(([who, color]) => <i key={who} style={{ background: color }}>{who}</i>)}</p></div>
            </div>
            {NOTES.map(({ idea }) => <div key={idea} data-k="note" className="ar-note"><span data-k="name">{idea}</span></div>)}
        </Stage>
    );
}

/* ---- Grading the platform, before and after ---- */

const BEFORE = ['C+', 'F', 'C−', 'C', 'D−', 'D+', 'D'];
const AFTER = ['A', 'A', 'A−', 'A', 'A−', 'A+', 'A'];

export function Grades({ after }: { after?: boolean }) {
    const build = ({ tl, $ }: Kit) => {
        const [notes, olds, news] = [$('note'), $('old'), $('new')];
        const tilt = (i: number) => [-3, 2, -1.5, 3, -2, 1.5, -2.5][i];
        tl.set(notes, { rotation: tilt, rotationY: 0, backgroundColor: '#fde29a' }).set(olds, { autoAlpha: 1 }).set(news, { autoAlpha: 0 })
            .set($('avg-old'), { autoAlpha: after ? 1 : 0 }).set($('new-avg'), { autoAlpha: 0, x: -16 })
            .fromTo(notes, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: after ? 0.03 : 0.2 }, 0.2)
            .fromTo($('avg'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, after ? 0.4 : 2);
        if (after) {
            notes.forEach((note, i) => {
                const t = 1.7 + i * 0.22;
                tl.to(note, { rotationY: 90, duration: 0.18, ease: 'power1.in' }, t)
                    .set(note, { backgroundColor: '#b7efbf' }, t + 0.18).set(olds[i], { autoAlpha: 0 }, t + 0.18).set(news[i], { autoAlpha: 1 }, t + 0.18)
                    .to(note, { rotationY: 0, duration: 0.24, ease: 'power2.out' }, t + 0.18);
            });
            tl.to($('new-avg'), { autoAlpha: 1, x: 0, duration: 0.5 }, 3.5);
        } else tl.to($('avg-old'), { autoAlpha: 1, duration: 0.3 }, 2.2);
        tl.addLabel('rest', '+=0.1').to({}, { duration: after ? 4.5 : 3.2 }).to([...notes, ...$('avg'), ...$('new-avg')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label={after ? 'The same seven people grade the vision. Their average goes from a D plus to an A minus.' : 'Seven sticky notes with grades: C plus, F, C minus, C, D minus, D plus and D. The average is a D plus.'}
            size={[1000, 440]} phoneSize={after ? [400, 500] : [400, 520]} build={build} say={after ? CASE_LINES.arriveStat : undefined} className={`ar-grades${after ? ' is-after' : ''}`}
        >
            <div className="ar-notes">
                {BEFORE.map((g, i) => <span key={g} data-k="note"><b data-k="old">{g}</b><b data-k="new">{AFTER[i]}</b></span>)}
            </div>
            <div data-k="avg" className="ar-avg">
                <small>{after ? 'The platform they had' : 'Average grade'}</small>
                <strong><span data-k="avg-old">D+</span></strong>
            </div>
            {after && <div data-k="new-avg" className="ar-avg is-new"><small>The platform we planned</small><strong>A−</strong></div>}
        </Stage>
    );
}

/* ---- What people at Arrive wrote in Slack when the vision was shared, word for word ---- */

const REACTIONS: [quote: ReactNode, role: string][] = [
    [<>I think it’s incredible. It’s really a positive piece that has been missing — both in terms of aligning within product, what we want to do and why. <mark>This made me get much more excited about the work I’m doing</mark>, seeing the potential we can create.</>, 'Head of B2B'],
    [<>This is sooo crazy… and so important to share. I want to work with Craft too 😄 — great work and a lot to do for sure 🚀. <mark>This got me so excited</mark>, you know how much marketing materials and enablement this will create.</>, 'Head of B2B Marketing'],
];

export function Reactions() {
    return (
        <div className="st-panel ar-said">
            {REACTIONS.map(([quote, role]) => (
                <figure key={role}>
                    <blockquote>“{quote}”</blockquote>
                    <figcaption><b>{role}, Arrive</b> on Slack, after seeing the vision</figcaption>
                </figure>
            ))}
        </div>
    );
}

/* ---- The first version: one customer's whole journey, then the product managers' notes on it ---- */

/** Rough screens, like the grey ones in the real first version. */
const SKETCHES: ReactNode[] = [
    <g key="site"><rect x="12" y="12" width="62" height="9" /><rect x="12" y="28" width="48" height="5" /><rect x="12" y="38" width="54" height="5" /><rect className="is-main" x="12" y="54" width="34" height="13" rx="6.5" /><rect x="88" y="12" width="50" height="72" rx="5" /></g>,
    <g key="plans"><rect x="12" y="20" width="38" height="60" rx="5" /><rect className="is-main" x="56" y="12" width="38" height="74" rx="5" /><rect x="100" y="20" width="38" height="60" rx="5" /></g>,
    <g key="form"><rect x="28" y="12" width="94" height="5" rx="2.5" /><rect className="is-main" x="28" y="12" width="38" height="5" rx="2.5" /><rect x="28" y="28" width="94" height="14" rx="4" /><rect x="28" y="48" width="94" height="14" rx="4" /><rect className="is-main" x="88" y="70" width="34" height="14" rx="4" /></g>,
    <g key="cards">{[12, 32, 52, 72].map((y, i) => <g key={y}><circle cx="19" cy={y + 6} r="6" /><rect x="32" y={y + 3} width="44" height="6" /><rect className={i % 2 ? '' : 'is-main'} x="110" y={y} width="28" height="12" rx="6" /></g>)}</g>,
    <g key="chart"><path d="M12 62 40 46l24 9 28-28 22 8 24-20" /><rect x="12" y="74" width="36" height="12" rx="3" /><rect x="57" y="74" width="36" height="12" rx="3" /><rect x="102" y="74" width="36" height="12" rx="3" /></g>,
];
/** The notes are what the product managers wrote, shortened. */
const JOURNEY: [title: string, note: string, sticky?: string][] = [
    ['Website', 'See what it can do'],
    ['Browse', 'Find the right plan', 'Free trial on one package'],
    ['Onboard', 'Pay and connect your tools', 'Flexible billing'],
    ['Configure', 'Add drivers and give them cards', 'Physical or virtual cards?'],
    ['Analyze', 'See spending and how to save', 'Parking heatmap'],
];

export function Journey() {
    const build = ({ tl, $, phone }: Kit) => {
        const [steps, links, notes, caps] = [$('step'), $('link'), $('sticky'), $('cap')];
        tl.set(caps, { autoAlpha: 0 }).set(links, { [phone ? 'scaleY' : 'scaleX']: 0 })
            .set(notes, { autoAlpha: 0, y: -26, rotation: (i: number) => [5, -7, 6, -5][i], scale: 1.12 })
            .set(steps, { autoAlpha: 0, y: 16 })
            .to(caps[0], { autoAlpha: 1, duration: 0.3 }, 0.2);
        steps.forEach((step, i) => {
            const t = 0.4 + i * 0.75;
            tl.to(step, { autoAlpha: 1, y: 0 }, t);
            if (links[i]) tl.to(links[i], { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'power2.inOut' }, t + 0.4);
        });
        tl.to(caps[0], { autoAlpha: 0, duration: 0.25 }, 4.1).to(caps[1], { autoAlpha: 1, duration: 0.3 }, 4.35)
            .to(notes, { autoAlpha: 1, y: 0, scale: 1, rotation: (i: number) => [-3, 2, -2, 3][i], duration: 0.45, stagger: 0.5, ease: 'back.out(1.6)' }, 4.6)
            .addLabel('rest', '+=0.1').to({}, { duration: 3.6 })
            .to([...steps, ...links, ...notes, caps[1]], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="The first version of the vision follows one customer through five steps: website, browse, onboard, configure and analyze. Product managers then stick notes on it, like a free trial, flexible billing, virtual cards and a parking heatmap." size={[1000, 460]} phoneSize={[400, 610]} build={build} className="ar-journey">
            {JOURNEY.map(([title, note, says], i) => (
                <div key={title} className={`ar-stop s-${i}`}>
                    <div data-k="step" className="ar-step">
                        <svg aria-hidden="true" viewBox="0 0 150 98">{SKETCHES[i]}</svg>
                        <span><b>{title}</b><small>{note}</small></span>
                    </div>
                    {i < JOURNEY.length - 1 && <i data-k="link" className="ar-link" />}
                    {says && <span data-k="sticky" className="ar-sticky">{says}</span>}
                </div>
            ))}
            <span data-k="cap" className="st-cap">The first version: one customer, start to finish</span>
            <span data-k="cap" className="st-cap">Then product managers add what’s missing</span>
        </Stage>
    );
}

/* ---- One board, sorted twice ---- */

type Spot = [column: number, row: number];
const COLUMNS = ['Must have', 'Should have', 'Nice to have', 'Not for now'];
// The last value is the region behind a move, where the two saw it differently.
const IDEAS: [name: string, sales: Spot, leaders: Spot, region?: 'US' | 'EU'][] = [
    ['Fleet software', [0, 0], [0, 0]],
    ['Mobility cards', [0, 1], [0, 1]],
    ['Expense tools', [0, 2], [0, 2]],
    ['Telematics', [1, 0], [1, 0]],
    ['Automatic tolls', [1, 1], [1, 1]],
    ['Parking limits', [1, 2], [3, 0], 'US'],
    ['Driver activity', [1, 3], [1, 2]],
    ['EV charging', [2, 0], [0, 3], 'EU'],
    ['Driver upload', [2, 1], [3, 1], 'EU'],
    ['Parking insights', [2, 2], [2, 0]],
];

export function Board() {
    const build = ({ tl, $, phone }: Kit) => {
        const [ideas, caps, regions] = [$('idea'), $('cap'), $('region')]; // regions: limits, EV, upload
        const place = ([c, r]: Spot) => (phone
            ? { x: c % 2 ? 206 : 16, y: (c < 2 ? 62 : 338) + r * 50 }
            : { x: 40 + c * 233, y: 104 + r * 66 });
        const say = (i: number, t: number | string) => tl.to(caps, { autoAlpha: 0, duration: 0.2 }, t).to(caps[i], { autoAlpha: 1, duration: 0.3 }, '>');
        const [limits, ev, upload] = [ideas[5], ideas[7], ideas[8]];
        tl.set([...caps, ...regions], { autoAlpha: 0 }).set($('late'), { autoAlpha: 0 }).set(ideas, { backgroundColor: '#ffffff', color: '#1f1424' })
            .set(ideas, { x: (i: number) => (phone ? 60 + (i % 3) * 50 : 300 + (i % 4) * 66), y: (i: number) => (phone ? 180 : 170) + (i % 5) * 34, rotation: (i: number) => ((i * 37) % 17) - 8 })
            .fromTo(ideas, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.04 }, 0.1)
            .fromTo($('col'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.9);
        ideas.forEach((el, i) => tl.to(el, { ...place(IDEAS[i][1]), rotation: 0, duration: 0.7, ease: 'power3.inOut' }, 1.2 + i * 0.09));
        say(0, 1.2);
        say(1, 3.5);
        tl.to(ev, { backgroundColor: '#6d2496', color: '#ffffff', duration: 0.3 }, 3.8).to(ev, { ...place([0, 3]), duration: 0.8, ease: 'power3.inOut' }, 4)
            .to([ideas[8], ideas[9]], { y: '-=' + (phone ? 50 : 66), duration: 0.5 }, 4.4);
        tl.to(regions[1], { autoAlpha: 1, duration: 0.3 }, 4.6);
        say(2, 5.9);
        tl.to($('late'), { autoAlpha: 1, duration: 0.3 }, 6.1)
            .to([limits, upload], { backgroundColor: '#e6dcea', color: '#5d5163', duration: 0.3 }, 6.2)
            .to(limits, { ...place([3, 0]), duration: 0.8, ease: 'power3.inOut' }, 6.4)
            .to(upload, { ...place([3, 1]), duration: 0.8, ease: 'power3.inOut' }, 6.55)
            .to(ideas[6], { ...place([1, 2]), duration: 0.5 }, 6.9).to(ideas[9], { ...place([2, 0]), duration: 0.5 }, 7)
            .to([regions[0], regions[2]], { autoAlpha: 1, duration: 0.3 }, 7.2);
        say(3, 8.6);
        tl.addLabel('rest', 9.4).to({}, { duration: 3.4 }, 9.2)
            .to([...ideas, ...$('col'), ...$('late'), ...caps], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Sales sorts ten ideas into must have, should have and nice to have. Sales leaders then move EV charging up to must have, and set parking limits and driver upload aside. Both regions end up with one list. Tags show which region was behind each move." size={[1000, 480]} phoneSize={[400, 580]} build={build} say={CASE_LINES.arriveFavorite} className="ar-board">
            {COLUMNS.map((c, i) => <div key={c} data-k={i < 3 ? 'col' : 'late'} className={`ar-col c-${i}`}><b>{c}</b></div>)}
            {IDEAS.map(([name, , , region]) => <span key={name} data-k="idea" className="ar-idea">{name}{region && <i data-k="region">{region}</i>}</span>)}
            <span data-k="cap" className="st-cap">Sales sorts ten ideas in FigJam</span>
            <span data-k="cap" className="st-cap">Leaders move EV charging up. In Europe, it’s a must</span>
            <span data-k="cap" className="st-cap">Parking limits and driver upload can wait</span>
            <span data-k="cap" className="st-cap">One list, with clear priorities for both regions</span>
        </Stage>
    );
}
