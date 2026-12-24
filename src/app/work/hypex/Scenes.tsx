'use client';

import { Stage, type Kit } from '@/app/components/story/Stage';
import { HYPEX_MOMENTS } from '@/app/lib/buddyLines';

// All the artwork is cut from the original designs. The words about how HYPEX works come from its landing page.

const IMG = '/images/hypex';
// eslint-disable-next-line @next/next/no-img-element
const Pic = ({ src, k, className }: { src: string; k?: string; className?: string }) => <img src={src} alt="" data-k={k} className={className} />;

/* ---- What HYPEX was, in three beats ---- */

const BEATS: [title: string, note: string][] = [
    ['One real pair, one card', 'A pair of 2011 Nike Mags, at $20,000.'],
    ['Split into 100 pieces', 'So you can own a bit of them for $200.'],
    ['Trade for the real thing', 'Collect and trade cards to get the actual sneakers.'],
];
const PIECES = 100;
const MINE = 44;
/** A scattered but steady order for the pieces to fill in. */
const ORDER = Array.from({ length: PIECES }, (_, i) => (i * 37 + 11) % PIECES).filter((i) => i !== MINE);

export function Idea() {
    const build = ({ tl, $ }: Kit) => {
        const [beats, cells] = [$('beat'), $('cell')];
        const on = (i: number, t: number) => tl.to(beats, { opacity: (k) => (k === i ? 1 : 0.35), duration: 0.35 }, t);
        tl.set(beats, { opacity: 0.35 }).set($('card'), { autoAlpha: 0, y: 40, rotate: -5 }).set(cells, { scale: 0, backgroundColor: '#d9cdf7' })
            .to($('card'), { autoAlpha: 1, y: 0, rotate: 0, duration: 0.9 }, 0.2)
            .to($('card'), { y: -12, duration: 1.8, ease: 'sine.inOut', repeat: 5, yoyo: true }, 1.1);
        on(0, 0.4);
        on(1, 3);
        tl.to(cells, { scale: 1, duration: 0.3, stagger: { each: 0.008, from: 'start' } }, 3.1)
            .to(cells[MINE], { backgroundColor: '#ff3fb4', scale: 1.35, duration: 0.35, ease: 'back.out(2)' }, 4.5);
        on(2, 6.4);
        tl.to(ORDER.map((i) => cells[i]), { backgroundColor: '#7a2cf0', duration: 0.2, stagger: 0.016 }, 6.6)
            .to(cells[MINE], { scale: 1, duration: 0.3 }, 8.2)
            .addLabel('rest', 8.6).to({}, { duration: 2.8 }, 8.6)
            .to([...$('card'), ...cells], { autoAlpha: 0, duration: 0.4 }, 11.4);
    };
    return (
        <Stage label={`How HYPEX worked. ${BEATS.map(([t, n]) => `${t}: ${n}`).join(' ')}`} size={[1000, 520]} phoneSize={[400, 660]} build={build}>
            <Pic src={`${IMG}/card.webp`} k="card" className="hx-card" />
            <div className="hx-grid">{Array.from({ length: PIECES }, (_, i) => <i key={i} data-k="cell" />)}</div>
            <ol className="hx-beats">{BEATS.map(([t, n]) => <li key={t} data-k="beat"><b>{t}</b>{n}</li>)}</ol>
        </Stage>
    );
}

/* ---- The mockup they handed over ---- */

export function Mockup() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('ref'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.3 }, 0.1)
            .fromTo($('ring'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, 1.6)
            .fromTo($('keep'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, 2.4)
            .addLabel('rest').to({}, { duration: 4 })
            .to([...$('ref'), ...$('keep')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Two screens from the mockup HYPEX gave me: a planet with neon rings, and a gray Nike AirMag floating in space. The sneaker is circled, with a note that says this one stays." size={[1000, 430]} phoneSize={[400, 600]} build={build} className="hx-dark">
            <div data-k="ref" className="hx-ref is-a"><Pic src="/images/reference1.avif" /></div>
            <div data-k="ref" className="hx-ref is-b"><Pic src="/images/reference2.avif" />
                <svg aria-hidden="true" viewBox="0 0 440 313" fill="none"><ellipse data-k="ring" cx="97" cy="142" rx="84" ry="90" pathLength="1" strokeDasharray="1" stroke="#ff3fb4" strokeWidth="5" strokeLinecap="round" transform="rotate(-14 97 142)" /></svg>
                <span data-k="keep" className="hx-keep">This one stays</span>
            </div>
        </Stage>
    );
}

/* ---- The sites I was looking at ---- */

export function Mood() {
    const build = ({ tl, $ }: Kit) => {
        const cols = $('col');
        const room = (el: HTMLElement) => -(el.offsetHeight - (el.parentElement?.clientHeight ?? 0));
        cols.forEach((col, i) => {
            const [a, b] = i === 1 ? [room(col), 0] : [0, room(col)];
            tl.fromTo(col, { y: a }, { y: b, duration: 13, ease: 'sine.inOut' }, 0).to(col, { y: a, duration: 13, ease: 'sine.inOut' }, 13);
        });
        tl.addLabel('rest', 5);
    };
    return (
        <Stage label="A wall of websites and games I collected for inspiration, drifting past: painted temples, giant robots, foil packs of trading cards and glowing machines." size={[1000, 500]} phoneSize={[400, 440]} build={build} className="hx-dark">
            {[0, 1, 2].map((i) => <div key={i} data-k="col" className={`hx-col c-${i}`}><Pic src={`${IMG}/mood-${i}.webp`} /></div>)}
        </Stage>
    );
}

/* ---- Two passes before the real one ---- */

export function Layout() {
    const build = ({ tl, $ }: Kit) => {
        const frames = $('frame');
        tl.set(frames, { autoAlpha: 0 });
        frames.forEach((f, i) => {
            tl.fromTo(f, { autoAlpha: 0, y: 70, scale: 0.94 }, { autoAlpha: 1, y: i * 40, scale: 1, duration: 0.6 }, 0.1 + i * 1.1);
        });
        tl.addLabel('rest', '>').to({}, { duration: 2.6 }).to(frames, { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Five plain layouts stack up, one after another: the headline, what HYPEX does, the cards, the ecosystem, and the team." size={[520, 510]} build={build}>
            {[1, 2, 3, 4, 5].map((i) => <div key={i} data-k="frame" className="hx-frame"><Pic src={`/images/lowfi${i}.avif`} /></div>)}
        </Stage>
    );
}

export function FirstVersion() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('screen'), { autoAlpha: 0, scale: 0.9, y: 20 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.28 }, 0.1)
            .addLabel('rest').to({}, { duration: 3.6 })
            .to($('screen'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Version one of the site, in dark purple: a floating sneaker, the team, sneaker cards you can own a piece of, a roadmap, and the partners." size={[520, 510]} build={build} say={HYPEX_MOMENTS.team} className="hx-dark">
            <div className="hx-screens">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} data-k="screen"><Pic src={`${IMG}/v1-${i}.webp`} /></div>)}</div>
        </Stage>
    );
}

/* ---- The final site ---- */

export function Final() {
    const build = ({ tl, $ }: Kit) => {
        const page = $('page')[0];
        const end = -(page.offsetHeight - (page.parentElement?.clientHeight ?? 0));
        tl.set(page, { y: 0 })
            .fromTo($('window'), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.1)
            .fromTo($('phone'), { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.18 }, 0.35)
            .fromTo($('orb'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.2, stagger: 0.12 }, 0.1)
            .addLabel('rest')
            .to($('orb'), { y: (i) => (i % 2 ? 34 : -34), duration: 3.2, ease: 'sine.inOut', repeat: 3, yoyo: true }, 1.4)
            .to($('phone'), { y: (i) => (i % 2 ? 14 : -14), duration: 3.2, ease: 'sine.inOut', repeat: 3, yoyo: true }, 1.5)
            .to(page, { y: end, duration: 4.4, ease: 'sine.inOut' }, 2.6)
            .to(page, { y: 0, duration: 3.4, ease: 'sine.inOut' }, 9)
            .to([...$('window'), ...$('phone'), ...$('orb')], { autoAlpha: 0, duration: 0.5 }, 14.2);
    };
    return (
        <Stage label="The final HYPEX site on a desktop and two phones. Glowing purple shapes flow behind sneaker cards that float in space, under the line: metaverse for sneaker lovers." size={[1100, 660]} phoneSize={[400, 520]} build={build} say={HYPEX_MOMENTS.final} className="hx-space">
            {[0, 1, 2, 3].map((i) => <i key={i} data-k="orb" className={`hx-orb o-${i}`} />)}
            <div data-k="window" className="hx-window"><div data-k="page"><Pic src={`${IMG}/final.webp`} /></div></div>
            <div data-k="phone" className="hx-phone is-left"><Pic src={`${IMG}/final-m1.webp`} /></div>
            <div data-k="phone" className="hx-phone is-right"><Pic src={`${IMG}/final-m2.webp`} /></div>
        </Stage>
    );
}
