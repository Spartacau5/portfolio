'use client';

import { Cursor, Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { Wordmark } from './Logo';
import { poppins } from './font';

const IMG = '/images/vaapsi';

// eslint-disable-next-line @next/next/no-img-element
const Pic = ({ src, k, className }: { src: string; k?: string; className?: string }) => <img src={`${IMG}/${src}.webp`} alt="" data-k={k} className={className} />;

/** The guide's cover: the logo draws itself over the campaign photo. Also the home card. */
export function Hero({ card }: { card?: boolean }) {
    const build = ({ tl, $ }: Kit) => {
        const ink = $('ink');
        tl.fromTo($('photo'), { scale: 1.09 }, { scale: 1, duration: 9, ease: 'power1.out' }, 0)
            .fromTo(ink, { strokeDashoffset: 1, fillOpacity: 0, strokeOpacity: 1 }, { strokeDashoffset: 0, duration: 1.7, ease: 'power2.inOut', stagger: 0.12 }, 0.4)
            .to(ink, { fillOpacity: 1, duration: 0.6, ease: 'power1.out' }, 1.8)
            .addLabel('rest', 4)
            .to($('word'), { opacity: 0, duration: 0.6 }, 9)
            .to({}, { duration: 0.5 });
    };
    return (
        <Stage bare={card} className="vp-hero" size={card ? [800, 550] : [1200, 675]} phoneSize={card ? [400, 275] : [390, 460]} build={build}
            label="The Vaapsi logo draws itself in white over a campaign photo: two people in denim on a bright olive green set">
            <Pic src="campaign" k="photo" className="vp-fill" />
            <Wordmark />
        </Stage>
    );
}

/** The two a's step out of the name, get stitched, and become the icon. */
export function Loop() {
    const build = ({ tl, $, phone }: Kit) => {
        const [letters, word, stitch] = [$('letters'), $('word'), $('stitch')];
        const w = phone ? 300 : 760;
        tl.set(stitch, { opacity: 0 }, 0)
            .fromTo(word, { x: 0, y: 0, scale: 1 }, { x: w * 0.1223, y: w * 0.029, scale: phone ? 1.9 : 1.75, duration: 1.3, ease: 'power3.inOut' }, 1.6)
            .fromTo(letters, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: 'power1.out' }, 1.6)
            .to(stitch, { opacity: 1, duration: 0.3 }, 2.8)
            .fromTo(stitch, { strokeDashoffset: 0 }, { strokeDashoffset: -24, duration: 5.4, ease: 'none' }, 2.8)
            .addLabel('rest', 4.5)
            .to(stitch, { opacity: 0, duration: 0.4 }, 7.8)
            .to(word, { x: 0, y: 0, scale: 1, duration: 1.2, ease: 'power3.inOut' }, 8.2)
            .to(letters, { opacity: 1, duration: 0.7, ease: 'power1.in' }, 8.7)
            .to({}, { duration: 1.6 });
    };
    return (
        <Stage className="vp-loop" size={[1200, 560]} phoneSize={[390, 300]} build={build}
            label="The two a's in the middle of the Vaapsi logo grow into an infinity loop, and a running stitch travels around it">
            <Wordmark split />
        </Stage>
    );
}

const COLORS = [
    ['Story', [['Forest green', '#1F3B2E', '#F5E9D7'], ['Olive', '#6B7F44', '#FFFCF7']]],
    ['Shop', [['Natural', '#F5E9D7', '#1F3B2E'], ['Warm white', '#FFFCF7', '#A0522D'], ['Terracotta', '#C76F43', '#FFFCF7'], ['Rust', '#A0522D', '#F5E9D7']]],
] as const;

export function Colors() {
    return (
        <div className={`vp-colors ${poppins.className}`}>
            {COLORS.map(([use, list]) => (
                <div key={use} style={{ flexGrow: list.length }}>
                    <p>{use}</p>
                    <ul>
                        {list.map(([name, hex, ink]) => (
                            <li key={name} style={{ background: hex, color: ink }}><Wordmark /><span><strong>{name}</strong>{hex}</span></li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export function Type() {
    return (
        <div className={`vp-type ${poppins.className}`} role="img" aria-label="Poppins, the brand typeface, set large in capitals: Turn to style that thinks like you">
            <p>Turn to style<br />that thinks<br />like you</p>
            <div><span>Poppins</span><span className="is-light">Extra Light</span><span className="is-medium">Medium</span><span className="is-semi">Semi Bold</span><span className="is-bold">Bold</span></div>
        </div>
    );
}

/** The real store's opening, one capture for each way she points. */
export function Ring() {
    const build = ({ tl, $, phone }: Kit) => {
        const poses = $(phone ? 'pose-m' : 'pose');
        tl.set(poses, { opacity: 0 }, 0).set(poses[0], { opacity: 1 }, 0);
        poses.forEach((pose, i) => {
            if (i) tl.set(pose, { zIndex: i }, 0).to(pose, { opacity: 1, duration: 0.45, ease: 'power1.inOut' }, i * 2.3);
        });
        tl.addLabel('rest', 3.5).to(poses.slice(1), { opacity: 0, duration: 0.5 }, poses.length * 2.3);
    };
    return (
        <Stage className="vp-ring" size={[1440, 900]} phoneSize={[390, 690]} build={build}
            label="The Vaapsi home page. A model in denim stands inside a ring of five icons and points to each: read the label, think now shop later, refurbish to refresh, love Vaapsi pre-loved, and return to recycle">
            {[0, 1, 2, 3, 4, 5].map((i) => <Pic key={i} src={`ring-${i}`} k="pose" className="vp-fill is-wide" />)}
            {[0, 1, 2, 3, 4, 5].map((i) => <Pic key={`m${i}`} src={`ring-m-${i}`} k="pose-m" className="vp-fill is-phone" />)}
        </Stage>
    );
}

const JOURNEY = ['Made', 'First sold', 'Owned', 'Inspected', 'Relisted'];

/** Scan the label, and the garment's passport opens. */
export function Passport() {
    const build = ({ tl, $, phone }: Kit) => {
        tl.fromTo($('scan'), { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.7 }, 0.7)
            .fromTo($('beam'), { yPercent: 0, opacity: 0 }, { yPercent: 100, opacity: 1, duration: 0.8, ease: 'power1.inOut', yoyo: true, repeat: 1 }, 1.4)
            .to($('scan'), { opacity: 0, duration: 0.3 }, 3.1)
            .fromTo($('pass'), phone ? { yPercent: 115 } : { opacity: 0, x: -40 }, phone ? { yPercent: 0, duration: 0.8 } : { opacity: 1, x: 0, duration: 0.8 }, 3.1)
            .fromTo($('part'), { scaleX: 0 }, { scaleX: 1, duration: 0.7, stagger: 0.15, ease: 'power2.out' }, 3.7)
            .fromTo($('line'), { scaleY: 0 }, { scaleY: 1, duration: 1.7, ease: 'none' }, 4.2)
            .fromTo($('stop'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.38 }, 4.2)
            .addLabel('rest', 7)
            .to($('pass'), phone ? { yPercent: 115, duration: 0.6, ease: 'power2.in' } : { opacity: 0, duration: 0.5 }, 9.6)
            .to({}, { duration: 0.4 });
    };
    return (
        <Stage className={`vp-pass ${poppins.className}`} size={[1200, 647]} phoneSize={[390, 560]} build={build}
            label="A phone scans the QR code on a Vaapsi label. The garment's passport opens, with what it's made of, 80% cotton and 20% recycled cotton, and its journey from made to relisted">
            <Pic src="site-read-the-label" className="vp-pass-bg" />
            <div className="vp-scan" data-k="scan"><i /><i /><i /><i /><span><b data-k="beam" /></span></div>
            <div className="vp-card" data-k="pass">
                <div className="vp-card-top"><Pic src="jacket" /><div><small>The passport</small><strong>Denim jacket</strong></div></div>
                <div className="vp-made"><span data-k="part" style={{ flexGrow: 80 }} /><span data-k="part" style={{ flexGrow: 20 }} /></div>
                <div className="vp-made-key"><span>80% cotton</span><span>20% recycled cotton</span></div>
                <ol><i data-k="line" />{JOURNEY.map((j) => <li key={j} data-k="stop">{j}</li>)}</ol>
            </div>
        </Stage>
    );
}

/** The checkout's delivery choice. Prices and dates are the store's own sample order. */
export function NowOrWow() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set($('cursor'), { x: 520, y: 470 }, 0)
            .set([...$('wow-on'), ...$('saved')], { opacity: 0 }, 0).set($('now-on'), { opacity: 1 }, 0)
            .set($('total'), { textContent: '2,500' }, 0);
        press('wow-hit', '1.1');
        tl.to($('now-on'), { opacity: 0, duration: 0.2 }, 2.1).to($('wow-on'), { opacity: 1, duration: 0.2 }, 2.1)
            .fromTo($('total'), { textContent: 2500 }, { textContent: 2250, duration: 0.8, ease: 'power2.out', immediateRender: false, modifiers: { textContent: (n: number) => Math.round(Number(n)).toLocaleString('en-US') } }, 2.3)
            .fromTo($('saved'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, immediateRender: false }, 2.6)
            .addLabel('rest', 4.5)
            .to({}, { duration: 0.1 }, 6.8);
    };
    return (
        <Stage className={`vp-now ${poppins.className}`} size={[600, 520]} build={build}
            label="At checkout you choose Now, which arrives in 6 to 8 days, or Wow, which arrives in 4 to 5 weeks. Choosing Wow takes the total from 2,500 to 2,250 rupees">
            <div className="vp-order">
                <p>Choose your type.</p>
                <div className="vp-types">
                    <div><b data-k="now-on" /><h4><i />Now</h4><small>Arrives in</small><strong>6–8 days</strong></div>
                    <div><span className="vp-hit" data-k="wow-hit" /><b data-k="wow-on" /><h4><i />Wow<em>10% off</em></h4><small>Arrives in</small><strong>4–5 weeks</strong></div>
                </div>
                <div className="vp-total"><span>Total<small data-k="saved">You save ₹250</small></span><strong>₹<span data-k="total">2,500</span></strong></div>
            </div>
            <Cursor />
        </Stage>
    );
}

/** Mend something, and the points land like a sewn-on patch. */
export function Mend() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('photo'), { scale: 1 }, { scale: 1.06, duration: 7, ease: 'none' }, 0)
            .fromTo($('sent'), { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.9)
            .fromTo($('badge'), { opacity: 0, scale: 1.7, rotation: -24 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.55, ease: 'back.out(1.6)' }, 1.7)
            .fromTo($('ring'), { rotation: 0 }, { rotation: 90, duration: 5.3, ease: 'none' }, 1.7)
            .addLabel('rest', 4)
            .to([...$('badge'), ...$('sent')], { opacity: 0, duration: 0.4 }, 6.6);
    };
    return (
        <Stage className={`vp-mend ${poppins.className}`} size={[600, 520]} build={build}
            label="Hands stitch a patch onto worn jeans. The photo is sent in, and a badge worth 100 points lands on it like a sewn-on patch">
            <Pic src="site-refurbish" k="photo" className="vp-mend-bg" />
            <div className="vp-badge" data-k="badge"><i data-k="ring" /><strong>+100</strong><small>points</small></div>
            <div className="vp-sent" data-k="sent"><Tick size={18} />Fixed it. Photo sent.</div>
        </Stage>
    );
}

const PHONES = ['shop', 'own', 'home', 'way', 'product'];

export function Phones() {
    const build = ({ tl, $ }: Kit) => {
        $('phone').forEach((el, i) => {
            const drift = i % 2 ? 34 : -34;
            tl.fromTo(el, { y: -drift }, { y: drift, duration: 6, ease: 'sine.inOut' }, 0).to(el, { y: -drift, duration: 6, ease: 'sine.inOut' }, 6);
        });
        tl.addLabel('rest', 3);
    };
    return (
        <Stage className="vp-phones" size={[1200, 700]} phoneSize={[390, 480]} build={build}
            label="Five phone screens from the store: the shop, make it your own, the home page, the five ways, and a denim jacket">
            <Pic src="backdrop" className="vp-fill" />
            <div className="vp-phone-row">{PHONES.map((p) => <div key={p} data-k="phone"><Pic src={`phone-${p}`} /></div>)}</div>
        </Stage>
    );
}
