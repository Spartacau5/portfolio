'use client';

import { Cursor, Stage, type Kit } from '@/app/components/story/Stage';
import { Mars } from './Scenes';

// The home page card: one invoice up close, and the question only a person can answer.
const ROWS: [item: string, invoice: string, po: string, off: boolean][] = [
    ['Hex bolts', '12 × $18.90', '10 × $18.90', true],
    ['Freight', '$85.00', '$45.00', true],
    ['Steel brackets', '150 × $4.25', '150 × $4.25', false],
    ['Gasket set', '40 × $9.15', '40 × $9.15', false],
];

/** The MARS planet with its ring spinning while it works. The planet then grows into a green tick. */
function Working() {
    return (
        <svg className="mc-spin" aria-hidden="true" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="13" stroke="#f3e3da" strokeWidth="2.5" data-k="track" />
            <circle data-k="ring" cx="16" cy="16" r="13" pathLength="100" stroke="#f2531b" strokeWidth="2.5" strokeLinecap="round" />
            <circle data-k="planet" cx="16" cy="16" r="6" fill="#f2531b" />
            <circle data-k="green-fill" cx="16" cy="16" r="4.8" fill="#2f7a4f" />
            <path data-k="tick" d="m10.5 16.6 3.8 3.8 7.4-8.2" pathLength="100" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function MeritonCard() {
    const build = ({ tl, $, phone, press }: Kit) => {
        const [red, green] = [$('red'), $('green')];
        tl.set([...red, ...green, ...$('over'), ...$('answered'), ...$('resolved'), ...$('tick')], { autoAlpha: 0 })
            .set([...$('buttons'), ...$('working'), ...$('track')], { autoAlpha: 1, y: 0 })
            .set($('ring'), { rotation: -90, svgOrigin: '16 16', strokeDasharray: '12 100' })
            .set($('planet'), { attr: { r: 6 } }).set($('green-fill'), { attr: { r: 4.8 }, autoAlpha: 0 })
            .set($('tick'), { strokeDasharray: '100 100', strokeDashoffset: 100 })
            .set($('teams'), { autoAlpha: 0, y: 40 })
            .set($('cursor'), { x: phone ? 330 : 860, y: phone ? 262 : 640, autoAlpha: 0 })
            .to(red, { autoAlpha: 1, duration: 0.35, stagger: 0.45 }, 0.9)
            .to($('over'), { autoAlpha: 1, duration: 0.3 }, 1.8)
            .to($('teams'), { autoAlpha: 1, y: 0, duration: 0.7 }, 2.7)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 4.2);
        press('yes', '>');
        // The buttons give way to the spinning ring...
        tl.addLabel('work', '+=0.05')
            .to([...$('buttons'), ...$('cursor')], { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, 'work')
            .to($('answered'), { autoAlpha: 1, duration: 0.35, ease: 'power1.inOut' }, 'work+=0.2')
            .to($('ring'), { rotation: 990, duration: 2.7, ease: 'sine.inOut' }, 'work+=0.2')
            .to($('ring'), { strokeDasharray: '62 100', duration: 0.75, ease: 'sine.inOut', repeat: 1, yoyo: true }, 'work+=0.3')
            .to($('planet'), { attr: { r: 4.8 }, duration: 0.45, ease: 'sine.inOut', repeat: 3, yoyo: true }, 'work+=0.2')
            // ...the ring closes, and the planet fills it and turns into the tick.
            .to($('ring'), { strokeDasharray: '100 100', duration: 0.9, ease: 'sine.inOut' }, 'work+=1.9')
            .addLabel('done', 'work+=2.65')
            .to($('green-fill'), { autoAlpha: 1, duration: 0.15, ease: 'none' }, 'done')
            .to($('green-fill'), { attr: { r: 14.5 }, duration: 0.5, ease: 'power2.inOut' }, 'done')
            .to($('working'), { autoAlpha: 0, y: -6, duration: 0.3, ease: 'power1.inOut' }, 'done')
            .fromTo($('resolved'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 'done+=0.2')
            .set($('tick'), { autoAlpha: 1 }, 'done+=0.35')
            .to($('tick'), { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }, 'done+=0.35')
            .to(green, { autoAlpha: 1, duration: 0.5, stagger: 0.12, ease: 'power1.inOut' }, 'done+=0.2')
            .to($('over'), { autoAlpha: 0, duration: 0.4, ease: 'power1.inOut' }, 'done+=0.2')
            .addLabel('rest', 'done+=0.95').to({}, { duration: 3 }, 'rest')
            .to([...$('teams'), ...red, ...green], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="A supplier invoice sits next to its PO. Two lines don't match, so MARS asks in Microsoft Teams: I found 2 extra boxes and a higher freight amount. Did you agree to these? The answer is yes, and MARS marks it resolved."
            size={[960, 660]} phoneSize={[400, 275]} build={build} bare className="mc"
        >
            <div className="mc-bill">
                <div className="mc-head">
                    <span><b>Solstice Industrial Supply</b><small>Invoice INV-100482</small></span>
                    <span data-k="over" className="st-tag is-danger">$77.80 over</span>
                </div>
                <p className="mc-cols"><span /><small>Invoice</small><small>PO</small></p>
                {ROWS.map(([item, invoice, po, off]) => (
                    <p key={item} className={off ? 'is-off' : ''}>
                        {off && <><i data-k="red" /><i data-k="green" className="is-green" /></>}
                        <span>{item}</span><span className="st-num">{invoice}</span><span className="st-num">{po}</span>
                    </p>
                ))}
            </div>
            <div data-k="teams" className="mc-teams">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="mc-app"><img src="/images/meriton/ms-teams.svg" alt="" /><span>Microsoft Teams</span><small>now</small></div>
                <div className="mc-from"><Mars size={34} /><b>MARS</b></div>
                <p>I found 2 extra boxes and a higher freight amount. Did you agree to these?</p>
                <div className="kt-swap">
                    <span data-k="buttons" className="mc-actions"><span data-k="yes" className="st-btn is-ink">Yes</span><span className="st-btn">No</span></span>
                    <span data-k="answered" className="mc-answer">
                        <Working />
                        <span className="kt-swap"><span data-k="working">Working on it…</span><span data-k="resolved" className="mc-resolved">Resolved</span></span>
                    </span>
                </div>
            </div>
            <Cursor />
        </Stage>
    );
}
