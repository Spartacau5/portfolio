'use client';

import { Cursor, Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { MICROSOFT_MOMENTS } from '@/app/lib/buddyLines';

// Every Bridgit screen is captured from the prototype we tested. A camera moves over them, so the words stay readable.

const IMG = '/images/microsoft';
const SCREEN = [1728, 1117] as const;

/** The screens, stacked in the order they show up. */
function Screens({ names, eager }: { names: string[]; eager?: boolean }) {
    return (
        <div data-k="window" className="br-window">
            <div data-k="world" className="br-world">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {names.map((n) => <img key={n} data-k="screen" src={`${IMG}/${n}.webp`} alt="" width={SCREEN[0]} height={SCREEN[1]} loading={eager ? 'eager' : 'lazy'} />)}
            </div>
            <Cursor />
        </div>
    );
}

type Look = [x: number, y: number, width: number];

/** Points are in the screen's own pixels, so a click lands on the same button however far we're zoomed in. */
function camera({ tl, $ }: Kit, start: Look) {
    const [box, world, screens] = [$('window')[0], $('world')[0], $('screen')];
    const [w, h] = [box.clientWidth, box.clientHeight];
    const frame = ([x, y, width]: Look) => {
        const scale = Math.max(w / width, h / SCREEN[1]);
        const keep = (v: number, view: number, size: number) => Math.min(Math.max(v * scale - view / 2, 0), size * scale - view);
        return { x: -keep(x, w, SCREEN[0]), y: -keep(y, h, SCREEN[1]), scale };
    };
    let now = frame(start);
    tl.set(world, { ...now, transformOrigin: '0 0' }, 0)
        .set(screens, { autoAlpha: (i) => (i ? 0 : 1) }, 0)
        .set($('cursor'), { x: w * 0.7, y: h * 0.8, autoAlpha: 0 }, 0)
        .fromTo(box, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0);
    return {
        look: (to: Look, at: number, duration = 1.2) => {
            now = frame(to);
            tl.to(world, { ...now, duration, ease: 'power2.inOut' }, at);
        },
        show: (i: number, at: number) => tl.to(screens[i], { autoAlpha: 1, duration: 0.35, ease: 'none' }, at),
        press: (x: number, y: number, at: number) => tl
            .to($('cursor'), { x: x * now.scale + now.x, y: y * now.scale + now.y, autoAlpha: 1, duration: 0.8, ease: 'power2.inOut' }, at)
            .to($('cursor'), { scale: 0.8, duration: 0.1 }, at + 0.85)
            .to($('cursor'), { scale: 1, duration: 0.2 }, at + 0.95),
        hide: (at: number) => tl.to($('cursor'), { autoAlpha: 0, duration: 0.3 }, at),
        end: (at: number) => tl.to(box, { autoAlpha: 0, duration: 0.45 }, at),
    };
}

/* ---- The opening: one lesson, built around one kid ---- */

export function Hero() {
    const build = (kit: Kit) => {
        const { tl, phone } = kit;
        const cam = camera(kit, phone ? [300, 330, 560] : [864, 558, 1728]);
        if (!phone) cam.look([520, 420, 1100], 1);
        cam.press(320, 452, phone ? 1 : 2);
        cam.show(1, 3.2);
        cam.look(phone ? [410, 700, 560] : [640, 640, 1100], 3.3, 1);
        cam.press(616, 765, 4.6);
        cam.show(2, 5.8);
        cam.hide(5.8);
        cam.look(phone ? [1440, 820, 500] : [1300, 760, 860], 5.8);
        cam.show(3, 7.8);
        cam.look(phone ? [1440, 560, 500] : [1300, 560, 860], 7.8, 0.9);
        cam.press(1289, 786, 9.4);
        cam.show(4, 10.7);
        cam.hide(10.7);
        cam.look(phone ? [1440, 420, 500] : [1300, 420, 820], 10.8, 1.1);
        tl.addLabel('rest', 12.2);
        cam.look(phone ? [1440, 900, 500] : [1300, 860, 820], 14, 1.8);
        cam.end(17.6);
    };
    return (
        <Stage
            label="Bridgit in use. A teacher opens Emma's session, asks for a lesson that uses things she's interested in, like art, picks how hard and how long it should be, and gets one built around Emma's own drawings."
            size={[1200, 740]} phoneSize={[400, 480]} build={build} className="br-soft br-hero"
        >
            <Screens eager names={['day', 'emma', 'ask', 'options', 'result']} />
        </Stage>
    );
}

/* ---- Why it's hard: a day, and a week ---- */

export function Day() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('room'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.75, ease: 'power2.out' }, 0.2)
            .fromTo($('plan'), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.75 }, 0.65)
            .addLabel('rest').to({}, { duration: 3.4 })
            .to([...$('room'), ...$('plan')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="One day for a speech pathologist: six classrooms in a row, with only 15 to 20 minutes to plan for each one." size={[640, 500]} phoneSize={[400, 440]} build={build}>
            <div className="br-day">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                    <p key={n}><span data-k="room">Classroom {n}</span><em data-k="plan">15&ndash;20 min to plan</em></p>
                ))}
            </div>
        </Stage>
    );
}

export function Hours() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('hour'), { scale: 0, backgroundColor: '#6d3df5' }, { scale: 1, duration: 0.3, stagger: 0.07, ease: 'back.out(1.7)' }, 0.2)
            .fromTo($('all'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.4)
            .to($('hour').slice(3), { backgroundColor: '#ffc94d', duration: 0.25, stagger: 0.05 }, 2.6)
            .fromTo($('unpaid'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 2.8)
            .addLabel('rest').to({}, { duration: 3.8 })
            .to([...$('hour'), ...$('all'), ...$('unpaid')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Teachers spend 15 hours a week planning outside of class. 12 of those hours are unpaid." size={[500, 508]} build={build}>
            <div className="br-hours">{Array.from({ length: 15 }, (_, i) => <i key={i} data-k="hour" />)}</div>
            <p data-k="all" className="br-hours-all"><b>15 hours</b>a week, outside of class</p>
            <p data-k="unpaid" className="br-hours-unpaid"><b>12 of them</b>unpaid</p>
        </Stage>
    );
}

/* ---- The workshop ---- */

const NEEDS: [name: string, notes: string[]][] = [
    ['Admin and planning', ['Constantly responding to emails', 'Frees up time for students']],
    ['Communication', ['Parents could have more needs']],
    ['Personal lessons', []],
    ['Student achievement', ['More play-based learning']],
];

export function Wand() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('need'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 }, 0.2)
            .fromTo($('sticky'), { autoAlpha: 0, y: -70, rotate: 10 }, { autoAlpha: 1, y: 0, rotate: (i) => [-3, 2, -2, 3][i % 4], duration: 0.55, stagger: 0.7, ease: 'back.out(1.3)' }, 1.4)
            .fromTo($('star'), { autoAlpha: 0, scale: 2.6, rotate: -60 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.8)' }, 4.6)
            .addLabel('rest').to({}, { duration: 4 })
            .to([...$('need'), ...$('star')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="A workshop board asks: if you could wave a magic wand, which of these problems would you choose to address? Sticky notes land on four needs, and a star lands on admin and planning." size={[1000, 500]} phoneSize={[400, 640]} build={build} say={MICROSOFT_MOMENTS.wand}>
            <p className="br-ask">If you could wave a magic wand, which of these problems would you choose to address?</p>
            <div className="br-needs">
                {NEEDS.map(([name, notes], i) => (
                    <div key={name} data-k="need">
                        <b>{name}</b>
                        {notes.map((n) => <span key={n} data-k="sticky">{n}</span>)}
                        {i === 0 && <svg data-k="star" aria-hidden="true" width="58" height="58" viewBox="0 0 24 24"><path d="m12 1.800 3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z" fill="#ffc21f" /></svg>}
                    </div>
                ))}
            </div>
        </Stage>
    );
}

/* ---- The three rules ---- */

export function Rules() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('rule'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.15 }, 0.1)
            .fromTo($('safe'), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.45 }, 0.9)
            .fromTo($('fill'), { scaleX: 0.2 }, { scaleX: 0.72, duration: 0.8, ease: 'power2.inOut' }, 2.6)
            .fromTo($('knob'), { left: '20%' }, { left: '72%', duration: 0.8, ease: 'power2.inOut' }, 2.6)
            .fromTo($('you'), { boxShadow: '0 0 0 0px rgba(109,61,245,0)' }, { boxShadow: '0 0 0 6px rgba(109,61,245,0.22)', duration: 0.4, repeat: 3, yoyo: true }, 3.9)
            .addLabel('rest').to({}, { duration: 3 })
            .to($('rule'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Three rules. Safety first: a student's data never trains AI and never leaves the school community. Adaptable: the teacher sets how hard the lesson is. Assistive: the teacher edits the notes before anything is added." size={[1000, 400]} phoneSize={[400, 690]} build={build}>
            <div className="br-rules">
                <div data-k="rule">
                    <div className="br-rule-art is-list">{['Never trains AI', 'No third parties', 'Stays in the school'].map((t) => <span key={t} data-k="safe"><Tick size={20} />{t}</span>)}</div>
                    <b>Safety first</b><p>These are kids, so privacy comes before features.</p>
                </div>
                <div data-k="rule">
                    <div className="br-rule-art"><small>Difficulty</small><div className="br-slide"><i data-k="fill" /><u data-k="knob" /></div><p className="br-ends"><span>Easy</span><span>Hard</span></p></div>
                    <b>Adaptable</b><p>Every specialist works differently, so it bends to them.</p>
                </div>
                <div data-k="rule">
                    <div className="br-rule-art is-buttons"><span className="st-btn">Edit notes</span><span data-k="you" className="st-btn is-main">Add to session</span></div>
                    <b>Assistive</b><p>It writes the first draft. The teacher decides.</p>
                </div>
            </div>
        </Stage>
    );
}

/* ---- Bridgit, one piece at a time ---- */

const STEP: [number, number] = [520, 470];

export function OnePlace() {
    const build = (kit: Kit) => {
        const cam = camera(kit, [420, 400, 650]);
        cam.look([1230, 400, 650], 2.4, 1.5);
        cam.press(395, 30, 6.1);
        cam.look([420, 330, 650], 5, 1.1);
        cam.show(1, 7.3);
        cam.hide(7.4);
        kit.tl.addLabel('rest', 2);
        cam.look([900, 560, 1200], 7.7, 1.6);
        cam.end(12);
    };
    return <Stage label="Bridgit's dashboard. Today's schedule sits next to the task list, and the calendar shows the whole week." size={STEP} build={build} className="br-soft"><Screens names={['day', 'week']} /></Stage>;
}

export function Notes() {
    const build = (kit: Kit) => {
        const cam = camera(kit, [800, 530, 660]);
        cam.press(710, 560, 1);
        cam.show(1, 2.3);
        cam.hide(2.3);
        cam.show(2, 4);
        cam.look([720, 480, 720], 4);
        kit.tl.addLabel('rest', 5.6);
        cam.look([1040, 760, 720], 6, 1.6);
        cam.press(1272, 928, 7.9);
        cam.show(3, 9.1);
        cam.hide(9.3);
        cam.look([860, 560, 760], 9.1);
        cam.end(12.4);
    };
    return <Stage label="A teacher uploads a photo, recording or document. Bridgit turns it into tidy notes, and the teacher adds them to Emma's session." size={STEP} build={build} say={MICROSOFT_MOMENTS.notes} className="br-soft"><Screens names={['import', 'processing', 'notes', 'saved']} /></Stage>;
}

export function Lesson() {
    const build = (kit: Kit) => {
        const cam = camera(kit, [1440, 430, 500]);
        cam.show(1, 2.8);
        cam.look([720, 560, 740], 2.8);
        kit.tl.addLabel('rest', 4.4);
        cam.look([720, 720, 740], 5.4, 1.8);
        cam.end(9.6);
    };
    return <Stage label="Bridgit suggests using Emma's drawings to start a conversation, then updates the lesson. Everything it changed is marked in green." size={STEP} build={build} className="br-soft"><Screens names={['result', 'lesson']} /></Stage>;
}

export function Loop() {
    const build = (kit: Kit) => {
        const cam = camera(kit, [930, 800, 560]);
        kit.tl.addLabel('rest', 1.4);
        cam.look([930, 540, 620], 3, 1.2);
        cam.press(1024, 480, 4.5);
        cam.hide(6.2);
        cam.end(8);
    };
    return <Stage label="Emma's session shows notes from her main teacher: a visual learner who needs structure. The specialist's own notes have a button to share them back." size={STEP} build={build} className="br-soft"><Screens names={['saved']} /></Stage>;
}

/* ---- What they told us ---- */

const QUOTES: [who: string, words: string][] = [
    ['ESL teacher', 'This is looking like something that would have really assisted me. I love that the schedule is right there.'],
    ['Speech pathologist', 'I wish this was actually on the app store.'],
    ['Principal', 'Love it, love it, can’t wait to see it on the market.'],
];

export function Quotes() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('quote'), { autoAlpha: 0, y: 30, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 1.1 }, 0.2)
            .addLabel('rest').to({}, { duration: 5 })
            .to($('quote'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label={QUOTES.map(([who, words]) => `${who}: ${words}`).join(' ')} size={[1000, 460]} phoneSize={[400, 560]} build={build}>
            {QUOTES.map(([who, words], i) => <div key={who} data-k="quote" className={`st-card br-quote q-${i}`}><small>{who}</small><p>{words}</p></div>)}
        </Stage>
    );
}
