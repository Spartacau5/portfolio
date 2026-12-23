'use client';

import { Fragment, type ReactNode } from 'react';
import { Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { Mars } from './Scenes';

// MARS's six agents. The invoice, the order, the amounts and the audit steps all come from the prototype.

type Agent = { name: string; does: string; takes: string; gives: string; icon: ReactNode };

const AGENTS: Agent[] = [
    { name: 'Inbox', does: 'Watches the inbox and pulls out the invoices. Packing slips get skipped.', takes: 'An email', gives: '1 invoice, as a PDF', icon: <path d="M3 6h18v12H3zM3 7l9 6.500L21 7" /> },
    { name: 'Parsing', does: 'Reads the PDF and turns it into data the other agents can use.', takes: 'The PDF', gives: '4 lines and a total', icon: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" /> },
    { name: 'Comparison', does: 'Finds the purchase order and checks the invoice against it, line by line.', takes: 'The data and PO-55321', gives: '2 lines match, 2 don’t', icon: <path d="M4 5h6v14H4zM14 5h6v14h-6zM12 3v18" /> },
    { name: 'Discrepancy', does: 'Works out how far off each line is, and which ones need a reason.', takes: '2 lines that don’t match', gives: '$77.80 to explain', icon: <path d="M5 21V4h13l-3 4.500 3 4.500H5" /> },
    { name: 'MS Teams', does: 'Finds who made the deal, and asks them in MS Teams.', takes: 'The open question', gives: 'An answer from Priya', icon: <path d="M4 5h16v11H11l-4 4v-4H4zM8 9.500h8M8 12.500h5" /> },
    { name: 'Audit', does: 'Writes down who did what and when, from the first email to the approval.', takes: 'Every step before it', gives: 'One record per invoice', icon: <path d="M10 6h10M10 12h10M10 18h10M3.500 6l1.500 1.500L7.500 4.500M3.500 12l1.500 1.500 2.500-3M3.500 18l1.500 1.500 2.500-3" /> },
];

const Icon = ({ children, size = 24 }: { children: ReactNode; size?: number }) => (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

/* ---- Each agent at work ---- */

const FIELDS = [['supplier', 'Solstice Industrial Supply'], ['invoice', 'INV-100482'], ['order', 'PO-55321'], ['lines', '4'], ['total', '$1,385.66']];
const LINES: [item: string, billed: string, ordered: string, same: boolean][] = [
    ['Steel brackets', '150', '150', true],
    ['Hex bolts', '12', '10', false],
    ['Gasket set', '40', '40', true],
    ['Freight', '$85.00', '$45.00', false],
];
const TRAIL = ['Email received', 'Invoice extracted', 'PO-55321 linked', 'Sent to sales in MS Teams', 'Priya explained it'];
const EACH = 3.8;

export function SixAgents() {
    const build = ({ tl, $ }: Kit) => {
        const [tiles, says, demos, wires] = [$('tile'), $('say'), $('demo'), $('wire')];
        tl.set([...says, ...demos], { autoAlpha: 0 }).set(wires, { scaleX: 0 })
            .set(tiles, { backgroundColor: '#ffffff', color: '#75726c' });
        AGENTS.forEach((_, i) => {
            const t = i * EACH;
            const part = (name: string) => $(name).filter((el) => demos[i].contains(el));
            if (i) {
                tl.to(tiles[i - 1], { backgroundColor: '#fff1ea', color: '#b33e0f', duration: 0.3 }, t)
                    .to([says[i - 1], demos[i - 1]], { autoAlpha: 0, duration: 0.2 }, t)
                    .to(wires[i - 1], { scaleX: 1, duration: 0.35, ease: 'power2.inOut' }, t);
            }
            tl.to(tiles[i], { backgroundColor: '#f2531b', color: '#ffffff', duration: 0.3 }, t + (i ? 0.25 : 0))
                .fromTo(says[i], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, t + 0.25)
                .fromTo(demos[i], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 }, t + 0.25)
                .fromTo(part('bit'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.22 }, t + 0.85)
                .fromTo(part('end'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, t + 2.1);
        });
        tl.fromTo($('scan'), { y: 0, autoAlpha: 1 }, { y: 190, duration: 1.2, ease: 'power1.inOut' }, EACH + 0.6)
            .to($('scan'), { autoAlpha: 0, duration: 0.15 }, EACH + 1.8)
            .addLabel('rest', AGENTS.length * EACH - 0.4)
            .to([says[5], demos[5]], { autoAlpha: 0, duration: 0.4 }, AGENTS.length * EACH + 0.6);
    };
    const demos: ReactNode[] = [
        <div key="inbox" className="ma-mail">
            <div className="ma-row"><span className="st-face">SI</span><span><b>Solstice Industrial Supply</b><small>Invoice INV-100482</small></span></div>
            <p>Please see invoice INV-100482 attached.</p>
            <span data-k="bit" className="ma-file"><Icon size={22}>{AGENTS[1].icon}</Icon><span><b>invoice.pdf</b><small>1 page</small></span></span>
            <span data-k="end" className="st-tag is-ok"><Tick />Invoice found</span>
        </div>,
        <div key="parsing" className="ma-parse">
            <div className="ma-page"><i /><i /><i /><i /><i /><i /><i /><span data-k="scan" className="ma-scan" /></div>
            <dl>{FIELDS.map(([k, v]) => <div key={k} data-k="bit"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>,
        <div key="comparison" className="ma-table">
            <p className="is-head"><span /><small>Billed</small><small>Ordered</small><i /></p>
            {LINES.map(([item, billed, ordered, same]) => (
                <p key={item}><span>{item}</span><span>{billed}</span><span>{ordered}</span><i data-k="bit" className={same ? 'is-same' : ''}>{same ? '=' : '≠'}</i></p>
            ))}
        </div>,
        <div key="discrepancy" className="ma-gaps">
            <p data-k="bit"><span><b>Hex bolts</b><small>2 extra boxes</small></span><strong>+$37.80</strong></p>
            <p data-k="bit"><span><b>Freight</b><small>Higher than agreed</small></span><strong>+$40.00</strong></p>
            <span data-k="end" className="st-tag is-danger">$77.80 over. Needs a reason</span>
        </div>,
        <div key="teams" className="ma-chat">
            <div data-k="bit"><Mars size={36} /><p>Two extra boxes and higher freight. Did you agree to these?</p></div>
            <div data-k="end" className="is-priya"><p>Yes, agreed.</p><span className="st-face">PN</span></div>
        </div>,
        <ol key="audit" className="ma-log">{TRAIL.map((t) => <li key={t} data-k="bit"><Tick size={20} />{t}</li>)}</ol>,
    ];
    return (
        <Stage
            label="Six agents pass one invoice along. The inbox agent finds it, the parsing agent reads it, the comparison agent checks it against the order, the discrepancy agent flags $77.80, the MS Teams agent asks Priya, and the audit agent records every step."
            size={[1000, 580]} phoneSize={[400, 640]} build={build} className="ma-six"
        >
            <div className="ma-rail">
                {AGENTS.map((a, i) => (
                    <Fragment key={a.name}>
                        {i > 0 && <span className="ma-wire"><i data-k="wire" /></span>}
                        <span className="ma-stop"><span data-k="tile" className="ma-tile"><Icon>{a.icon}</Icon></span><b>{a.name}</b></span>
                    </Fragment>
                ))}
            </div>
            <div className="st-card ma-bench">
                <div className="ma-says">
                    {AGENTS.map((a) => (
                        <div key={a.name} data-k="say">
                            <h4>{a.name} agent</h4>
                            <p>{a.does}</p>
                            <dl><div><dt>Takes in</dt><dd>{a.takes}</dd></div><div><dt>Hands over</dt><dd>{a.gives}</dd></div></dl>
                        </div>
                    ))}
                </div>
                <div className="ma-demos">{demos.map((d, i) => <div key={AGENTS[i].name} data-k="demo">{d}</div>)}</div>
            </div>
        </Stage>
    );
}

/* ---- The record it leaves behind ---- */

const RECORD: [what: string, detail: string, who: string][] = [
    ['Email received', 'Invoice INV-100482', 'Inbox agent'],
    ['Invoice extracted', '4 lines, $1,385.66', 'Parsing agent'],
    ['2 differences flagged', '$77.80 over PO-55321', 'Discrepancy agent'],
    ['Difference accepted', '“Two extra boxes, by phone”', 'Priya, sales'],
    ['Invoice approved', 'Matched and sent for posting', 'Alex, finance'],
];

export function AuditTrail() {
    const build = ({ tl, $ }: Kit) => {
        const steps = $('step');
        tl.set(steps, { autoAlpha: 0, y: 12 }).set($('thread'), { scaleY: 0 })
            .fromTo($('card'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0 }, 0.2);
        steps.forEach((step, i) => {
            tl.to(step, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.8 + i * 0.75)
                .to($('thread'), { scaleY: i / (steps.length - 1), duration: 0.4 }, 0.7 + i * 0.75);
        });
        tl.addLabel('rest', '+=0.2').to({}, { duration: 3.2 }).to($('card'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="The record for one invoice, from the email arriving to finance approving it. Each step says whether an agent or a person did it." size={[520, 560]} build={build}>
            <div data-k="card" className="st-card ma-record">
                <div className="ma-record-head"><b>INV-100482</b><small>Audit trail</small></div>
                <span className="ma-thread"><i data-k="thread" /></span>
                {RECORD.map(([what, detail, who]) => (
                    <div key={what} data-k="step" className={`ma-step${who.includes('agent') ? '' : ' is-person'}`}><i /><span><b>{what}</b><small>{detail}</small></span><em>{who}</em></div>
                ))}
            </div>
        </Stage>
    );
}
