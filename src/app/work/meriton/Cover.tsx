'use client';

import { Cursor, Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { Mars } from './Scenes';

// The home page card: one invoice up close, and the question only a person can answer.
const ROWS: [item: string, billed: string, ordered: string, off: boolean][] = [
    ['Hex bolts', '12 × $18.90', '10 × $18.90', true],
    ['Freight', '$85.00', '$45.00', true],
    ['Steel brackets', '150 × $4.25', '150 × $4.25', false],
    ['Gasket set', '40 × $9.15', '40 × $9.15', false],
];

export function MeritonCard() {
    const build = ({ tl, $, phone, press }: Kit) => {
        const [red, green] = [$('red'), $('green')];
        tl.set([...red, ...green, ...$('over'), ...$('agreed'), ...$('answered')], { autoAlpha: 0 })
            .set($('buttons'), { autoAlpha: 1 })
            .set($('teams'), { autoAlpha: 0, y: 40 })
            .set($('cursor'), { x: phone ? 330 : 860, y: phone ? 262 : 640, autoAlpha: 0 })
            .to(red, { autoAlpha: 1, duration: 0.35, stagger: 0.45 }, 0.9)
            .to($('over'), { autoAlpha: 1, duration: 0.3 }, 1.8)
            .to($('teams'), { autoAlpha: 1, y: 0, duration: 0.7 }, 2.7)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 4.2);
        press('yes', '>');
        tl.set($('buttons'), { autoAlpha: 0 }).to($('answered'), { autoAlpha: 1, duration: 0.25 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.1')
            .to(green, { autoAlpha: 1, duration: 0.35, stagger: 0.2 }, '<0.2')
            .set($('over'), { autoAlpha: 0 }, '<0.3').to($('agreed'), { autoAlpha: 1, duration: 0.3 }, '<')
            .addLabel('rest', '+=0.3').to({}, { duration: 3 })
            .to([...$('teams'), ...red, ...green, ...$('agreed')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="A supplier invoice sits next to the order. Two lines don't match, so MARS asks sales in MS Teams. Sales says yes, agreed, and both lines are cleared."
            size={[960, 660]} phoneSize={[400, 275]} build={build} bare className="mc"
        >
            <div className="mc-bill">
                <div className="mc-head">
                    <span><b>Solstice Industrial Supply</b><small>Invoice INV-100482</small></span>
                    <span className="kt-swap">
                        <span data-k="over" className="st-tag is-danger">$77.80 over</span>
                        <span data-k="agreed" className="st-tag is-ok"><Tick />Explained</span>
                    </span>
                </div>
                <p className="mc-cols"><span /><small>Billed</small><small>Ordered</small></p>
                {ROWS.map(([item, billed, ordered, off]) => (
                    <p key={item} className={off ? 'is-off' : ''}>
                        {off && <><i data-k="red" /><i data-k="green" className="is-green" /></>}
                        <span>{item}</span><span className="st-num">{billed}</span><span className="st-num">{ordered}</span>
                    </p>
                ))}
            </div>
            <div data-k="teams" className="mc-teams">
                <div className="mc-from"><Mars size={34} /><b>MARS</b><small>in MS Teams</small></div>
                <p>Two extra boxes and higher freight. Did you agree to these?</p>
                <div className="kt-swap">
                    <span data-k="buttons" className="mc-actions"><span data-k="yes" className="st-btn is-ink">Yes, agreed</span><span className="st-btn">No</span></span>
                    <span data-k="answered" className="mt-ok"><Tick size={20} />You said yes</span>
                </div>
            </div>
            <Cursor />
        </Stage>
    );
}
