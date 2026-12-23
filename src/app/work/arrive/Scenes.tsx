'use client';

import { Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { CASE_LINES } from '@/app/lib/buddyLines';

// The grades, ideas and moves all come from the workshop boards.

/* ---- The opening: two plans become one road ---- */

const STOPS: [title: string, note: string][] = [
    ['Browse', 'Find the right plan'], ['Onboard', 'Set up your team'], ['Configure', 'Go beyond parking'], ['Analyze', 'Park smarter'],
];
const ROADS = {
    wide: { box: '0 0 1200 660', w: 62, us: 'M-60 180H200C360 180 340 330 500 330H1270', eu: 'M-60 480H200C360 480 340 330 500 330H1270' },
    phone: { box: '0 0 400 600', w: 44, us: 'M84 -40V70C84 160 200 130 200 220V650', eu: 'M316 -40V70C316 160 200 130 200 220V650' },
};

const Car = ({ color }: { color: string }) => (
    <svg data-k="car" aria-hidden="true" className="ar-car" width="64" height="32" viewBox="0 0 64 32">
        <rect x="1" y="2" width="62" height="28" rx="10" fill={color} />
        <path d="M42 6c4 1 6 5 6 10s-2 9-6 10l-5-3V9z" fill="#2c1038" opacity=".75" />
        <path d="M15 7c-3 2-4 5-4 9s1 7 4 9l4-3V10z" fill="#2c1038" opacity=".5" />
        <path d="M58 6v5M58 21v5" stroke="#fff6c9" strokeWidth="3" strokeLinecap="round" />
    </svg>
);

/** Points along a road, so a car can follow it and turn with it. */
function along(path: SVGPathElement, from: number, to: number, n = 40) {
    const length = path.getTotalLength();
    return Array.from({ length: n + 1 }, (_, i) => {
        const d = length * (from + ((to - from) * i) / n);
        const [a, b] = [path.getPointAtLength(Math.max(0, d - 2)), path.getPointAtLength(Math.min(length, d + 2))];
        return { x: (a.x + b.x) / 2 - 32, y: (a.y + b.y) / 2 - 16, rotation: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
    });
}

export function Hero() {
    const build = ({ tl, $, phone }: Kit) => {
        const paths = $(phone ? 'road-phone' : 'road-wide') as unknown as SVGPathElement[];
        const [cars, cards] = [$('car'), $('stop')];
        tl.set(cards, { autoAlpha: 0, y: 18 }).set($('one'), { autoAlpha: 0 }).set($('sign'), { autoAlpha: 1 }).set(cars, { autoAlpha: 1 });
        cars.forEach((car, i) => {
            const points = along(paths[i], 0, 1);
            tl.set(car, points[0], 0)
                .to(car, { keyframes: points.slice(1).map((p) => ({ ...p, duration: 5.4 / 40, ease: 'none' })) }, 0.3 + i * 0.7);
        });
        cards.forEach((card, i) => tl.to(card, { autoAlpha: 1, y: 0, duration: 0.5 }, 2.9 + i * 0.75));
        tl.to($('one'), { autoAlpha: 1, duration: 0.5 }, 5.4)
            .addLabel('rest', 5.3 + 1.2).to({}, { duration: 3.4 }, 6.2)
            .to([...cards, ...$('one')], { autoAlpha: 0, duration: 0.4 });
    };
    const road = (key: 'wide' | 'phone') => {
        const { box, w, us, eu } = ROADS[key];
        return (
            <svg className={`ar-road is-${key}`} viewBox={box} aria-hidden="true" fill="none">
                {[us, eu].map((d, i) => <path key={d} data-k={`road-${key}`} data-i={i} d={d} stroke="#2c1038" strokeWidth={w} />)}
                {[us, eu].map((d) => <path key={d} d={d} stroke="#ffd9fb" strokeOpacity=".7" strokeWidth="3" strokeDasharray="16 16" />)}
            </svg>
        );
    };
    return (
        <Stage
            label="Two roads, a US plan and an EU plan, join into one. Along the shared road are four stops: browse, onboard, configure and analyze."
            size={[1200, 660]} phoneSize={[400, 600]} build={build} className="ar-open"
        >
            {road('wide')}{road('phone')}
            <span data-k="sign" className="ar-sign s-0">US plan</span>
            <span data-k="sign" className="ar-sign s-1">EU plan</span>
            <Car color="#ff9df3" /><Car color="#ffd66b" />
            {STOPS.map(([title, note], i) => <div key={title} data-k="stop" className={`ar-stop p-${i}`}><i>{i + 1}</i><span><b>{title}</b><small>{note}</small></span></div>)}
            <span data-k="one" className="ar-one">One two-year roadmap</span>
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
            .set($('avg-old'), { autoAlpha: after ? 1 : 0 }).set([...$('avg-new'), ...$('said')], { autoAlpha: 0 })
            .fromTo(notes, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: after ? 0.03 : 0.2 }, 0.2)
            .fromTo($('avg'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, after ? 0.4 : 2);
        if (after) {
            notes.forEach((note, i) => {
                const t = 1.7 + i * 0.22;
                tl.to(note, { rotationY: 90, duration: 0.18, ease: 'power1.in' }, t)
                    .set(note, { backgroundColor: '#b7efbf' }, t + 0.18).set(olds[i], { autoAlpha: 0 }, t + 0.18).set(news[i], { autoAlpha: 1 }, t + 0.18)
                    .to(note, { rotationY: 0, duration: 0.24, ease: 'power2.out' }, t + 0.18);
            });
            tl.to($('avg-old'), { autoAlpha: 0, duration: 0.2 }, 3.5).to($('avg-new'), { autoAlpha: 1, duration: 0.3 }, 3.6)
                .to($('said'), { autoAlpha: 1, duration: 0.4 }, 4.2);
        } else tl.to($('avg-old'), { autoAlpha: 1, duration: 0.3 }, 2.2);
        tl.addLabel('rest', '+=0.1').to({}, { duration: after ? 4.5 : 3.2 }).to([...notes, ...$('avg'), ...$('said')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label={after ? 'The same seven people grade the vision. Their average goes from a D plus to an A minus.' : 'Seven sticky notes with grades: C plus, F, C minus, C, D minus, D plus and D. The average is a D plus.'}
            size={[1000, 440]} phoneSize={after ? [400, 640] : [400, 520]} build={build} say={after ? CASE_LINES.arriveStat : undefined} className={`ar-grades${after ? ' is-after' : ''}`}
        >
            <div className="ar-notes">
                {BEFORE.map((g, i) => <span key={g} data-k="note"><b data-k="old">{g}</b><b data-k="new">{AFTER[i]}</b></span>)}
            </div>
            <div data-k="avg" className="ar-avg">
                <small>Average grade</small>
                <strong className="kt-swap"><span data-k="avg-old">D+</span><span data-k="avg-new">A−</span></strong>
            </div>
            {after && <div data-k="said" className="ar-said"><p>“This made me get much more excited about the work I’m doing.”</p><small>Head of B2B, Arrive</small></div>}
        </Stage>
    );
}

/* ---- What came up in each workshop ---- */

const ROOMS = ['Product', 'Sales', 'Leadership'];
const THREADS: [idea: string, rooms: [boolean, boolean, boolean]][] = [
    ['Let people set it up themselves', [true, true, true]],
    ['Go beyond parking', [true, true, true]],
    ['Be strict about what comes first', [true, true, true]],
    ['Work with tools people already use', [false, true, true]],
    ['Support EV charging', [false, true, true]],
    ['Say what to do, not just the numbers', [false, true, true]],
];

export function Threads() {
    const build = ({ tl, $ }: Kit) => {
        const [rows, heads, marks] = [$('row'), $('room'), $('mark')];
        tl.set(marks, { autoAlpha: 0, scale: 0.4 }).set(heads, { color: '#756a7b', backgroundColor: 'rgba(245,232,251,0)' })
            .fromTo($('table'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 0.1)
            .fromTo(rows, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.08 }, 0.3);
        heads.forEach((head, i) => {
            const t = 1.3 + i * 1.5;
            tl.to(head, { color: '#6d2496', backgroundColor: '#f5e8fb', duration: 0.3 }, t)
                .to(marks.filter((m) => m.dataset.room === String(i)), { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(2)' }, t + 0.2);
        });
        tl.addLabel('rest', '+=0.1').to({}, { duration: 3.4 }).to($('table'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Six ideas and the three workshops they came up in. Three came up in all of them. The other three came up with both sales and leadership." size={[1000, 540]} phoneSize={[400, 560]} build={build}>
            <div data-k="table" className="st-card ar-table">
                <p className="is-head"><span>What came up</span>{ROOMS.map((r) => <b key={r} data-k="room">{r}</b>)}</p>
                {THREADS.map(([idea, rooms]) => (
                    <p key={idea} data-k="row"><span>{idea}</span>{rooms.map((yes, i) => <i key={i}>{yes && <span data-k="mark" data-room={i}><Tick size={26} /></span>}</i>)}</p>
                ))}
            </div>
        </Stage>
    );
}

/* ---- One board, sorted twice ---- */

type Spot = [column: number, row: number];
const COLUMNS = ['Must have', 'Should have', 'Nice to have', 'Not for now'];
const IDEAS: [name: string, sales: Spot, leaders: Spot][] = [
    ['Fleet software', [0, 0], [0, 0]],
    ['Mobility cards', [0, 1], [0, 1]],
    ['Expense tools', [0, 2], [0, 2]],
    ['Telematics', [1, 0], [1, 0]],
    ['Automatic tolls', [1, 1], [1, 1]],
    ['Parking limits', [1, 2], [3, 0]],
    ['Driver activity', [1, 3], [1, 2]],
    ['EV charging', [2, 0], [0, 3]],
    ['Driver upload', [2, 1], [3, 1]],
    ['Parking insights', [2, 2], [2, 0]],
];

export function Board() {
    const build = ({ tl, $, phone }: Kit) => {
        const [ideas, caps] = [$('idea'), $('cap')];
        const place = ([c, r]: Spot) => (phone
            ? { x: c % 2 ? 206 : 16, y: (c < 2 ? 62 : 338) + r * 50 }
            : { x: 40 + c * 233, y: 104 + r * 66 });
        const say = (i: number, t: number | string) => tl.to(caps, { autoAlpha: 0, duration: 0.2 }, t).to(caps[i], { autoAlpha: 1, duration: 0.3 }, '>');
        const [limits, ev, upload] = [ideas[5], ideas[7], ideas[8]];
        tl.set(caps, { autoAlpha: 0 }).set($('late'), { autoAlpha: 0 }).set(ideas, { backgroundColor: '#ffffff', color: '#1f1424' })
            .set(ideas, { x: (i: number) => (phone ? 60 + (i % 3) * 50 : 300 + (i % 4) * 66), y: (i: number) => (phone ? 180 : 170) + (i % 5) * 34, rotation: (i: number) => ((i * 37) % 17) - 8 })
            .fromTo(ideas, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.04 }, 0.1)
            .fromTo($('col'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.9);
        ideas.forEach((el, i) => tl.to(el, { ...place(IDEAS[i][1]), rotation: 0, duration: 0.7, ease: 'power3.inOut' }, 1.2 + i * 0.09));
        say(0, 1.2);
        say(1, 4.4);
        tl.to(ev, { backgroundColor: '#6d2496', color: '#ffffff', duration: 0.3 }, 4.7).to(ev, { ...place([0, 3]), duration: 0.8, ease: 'power3.inOut' }, 4.9)
            .to([ideas[8], ideas[9]], { y: '-=' + (phone ? 50 : 66), duration: 0.5 }, 5.3);
        say(2, 7.4);
        tl.to($('late'), { autoAlpha: 1, duration: 0.3 }, 7.6)
            .to([limits, upload], { backgroundColor: '#e6dcea', color: '#5d5163', duration: 0.3 }, 7.7)
            .to(limits, { ...place([3, 0]), duration: 0.8, ease: 'power3.inOut' }, 7.9)
            .to(upload, { ...place([3, 1]), duration: 0.8, ease: 'power3.inOut' }, 8.05)
            .to(ideas[6], { ...place([1, 2]), duration: 0.5 }, 8.4).to(ideas[9], { ...place([2, 0]), duration: 0.5 }, 8.5)
            .addLabel('rest', 9.4).to({}, { duration: 3.4 }, 9.2)
            .to([...ideas, ...$('col'), ...$('late'), ...caps], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Sales sorts ten ideas into must have, should have and nice to have. Sales leaders then move EV charging up to must have, and set parking limits and driver upload aside." size={[1000, 480]} phoneSize={[400, 580]} build={build} say={CASE_LINES.arriveFavorite} className="ar-board">
            {COLUMNS.map((c, i) => <div key={c} data-k={i < 3 ? 'col' : 'late'} className={`ar-col c-${i}`}><b>{c}</b></div>)}
            {IDEAS.map(([name]) => <span key={name} data-k="idea" className="ar-idea">{name}</span>)}
            <span data-k="cap" className="st-cap">Sales sorts ten ideas</span>
            <span data-k="cap" className="st-cap">Leaders move EV charging up. In Europe, it’s a must</span>
            <span data-k="cap" className="st-cap">These two can wait</span>
        </Stage>
    );
}
