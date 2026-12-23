'use client';

import { Cursor, Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { MERITON_VIEWS } from '@/app/lib/buddyLines';

// Small loops of MARS's own components. Every name, amount and line of copy comes from the prototype.

function MarsMark({ size = 24 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 86 86">
            <ellipse cx="43" cy="50" fill="none" rx="38" ry="12" stroke="#8f8a82" strokeWidth="5" transform="rotate(-16 43 50)" />
            <circle cx="43" cy="43" fill="#f2531b" r="26" />
            <circle cx="33" cy="36" fill="#d64500" opacity=".6" r="5" />
            <circle cx="52" cy="52" fill="#d64500" opacity=".5" r="3.6" />
            <path d="M 12 54 A 38 12 -16 0 0 74 40" fill="none" stroke="#f6f5f2" strokeWidth="5" />
        </svg>
    );
}

export const Mars = ({ size = 34 }: { size?: number }) => (
    <span className="mt-mars" style={{ width: size, height: size }}><MarsMark size={size * 0.72} /></span>
);

/* ---- The opening: one invoice, explained ---- */

const HERO_DOING = ['Reading the invoice…', 'Comparing it with the order…', 'Asking Priya in MS Teams…', 'Priya explained both differences'];
const HERO_ROWS: [initials: string, name: string, number: string, what: string, tag: string, tone: string][] = [
    ['NO', 'Northstar Office Supplies', 'NS-3002', 'PO-30020 suggested, 93% match', 'Confirm PO', 'is-warn'],
    ['CM', 'Cascade Materials Co.', 'CMC-88213', 'Waiting on Marcus Webb', 'With sales', 'is-none'],
    ['NO', 'Northstar Office Supplies', 'NS-3001', '2 lines over the limit', 'Needs review', 'is-warn'],
];

const Sheet = () => (
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" />
    </svg>
);

export function Hero() {
    const build = ({ tl, $ }: Kit) => {
        const [doing, cards] = [$('doing'), $('card')];
        const say = (i: number, t: number) => {
            tl.set(doing, { autoAlpha: 0 }, t).fromTo(doing[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, t);
        };
        tl.set(cards, { autoAlpha: 0, y: 26 }).set($('link'), { scaleX: 0, autoAlpha: 1 }).set($('done'), { autoAlpha: 0 }).set($('busy'), { autoAlpha: 1 });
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
    };
    const cards = [
        { key: 'in', icon: <Sheet />, title: 'An invoice arrives', note: 'Solstice, $1,385.66' },
        { key: 'mars', icon: <MarsMark size={38} />, title: 'MARS finds a mismatch', note: '$77.80 over the order' },
        { key: 'priya', icon: <b>PN</b>, title: 'Sales explains it', note: 'Priya answers in MS Teams' },
    ];
    return (
        <Stage
            label="MARS, an AI workspace for Meriton's supplier invoices. An invoice arrives, MARS finds it is $77.80 over the order, and Priya in sales explains why in MS Teams."
            size={[1200, 660]} phoneSize={[400, 600]} build={build} className="kt-open mt-open"
        >
            <div className="kt-open-app">
                <div className="kt-open-side">
                    <span className="kt-open-logo"><Mars size={26} /><b>MARS</b></span>
                    <b>Invoices</b><span>Inbox</span><span>Queries</span><span>Audit</span>
                </div>
                <div className="kt-open-main">
                    <div className="kt-open-head">
                        <strong>Invoices</strong>
                        <span className="kt-open-tools"><span>MS Teams</span><em>Connected</em></span>
                    </div>
                    <div className="kt-open-row is-now">
                        <span className="st-face">SI</span>
                        <span className="grow"><b>Solstice Industrial Supply</b><small>INV-100482</small></span>
                        <span className="kt-open-what">{HERO_DOING.map((d) => <span key={d} data-k="doing">{d}</span>)}</span>
                        <span className="kt-swap"><span data-k="busy" className="st-tag kt-open-busy">Checking</span><span data-k="done" className="st-tag is-ok"><Tick />Explained</span></span>
                    </div>
                    {HERO_ROWS.map(([initials, name, number, what, tag, tone]) => (
                        <div key={number} className="kt-open-row">
                            <span className="st-face">{initials}</span>
                            <span className="grow"><b>{name}</b><small>{number}</small></span>
                            <span className="kt-open-what"><span>{what}</span></span>
                            <span className={`st-tag ${tone}`}>{tag}</span>
                        </div>
                    ))}
                </div>
            </div>
            <i data-k="link" className="kt-open-link l-0" /><i data-k="link" className="kt-open-link l-1" />
            {cards.map(({ key, icon, title, note }, i) => (
                <div key={key} data-k="card" className={`kt-open-card c-${i}`}>
                    <span className="kt-open-icon">{icon}</span>
                    <span><b>{title}</b><small>{note}</small></span>
                </div>
            ))}
        </Stage>
    );
}

/* ---- The problem: one small difference, over email ---- */

const THREAD: [from: string, text: string][] = [
    ['Finance', 'This invoice is $77.80 over. Do you know why?'],
    ['Sales', 'Which order? Can you send it over?'],
    ['Finance', 'Attached. It’s the bolts and the freight.'],
    ['Sales', 'Not one of mine. Try Priya?'],
    ['Finance', 'Hi Priya, forwarding this one to you.'],
    ['Supplier', 'Hi, any update on our payment?'],
];

export function EmailChase() {
    const build = ({ tl, $, phone }: Kit) => {
        const mails = $('mail');
        const step = phone ? 76 : 82;
        tl.set(mails, { autoAlpha: 0, y: 24 }).set($('late'), { autoAlpha: 0 }).set($('count'), { autoAlpha: 0 })
            .fromTo($('bill'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 0.1);
        mails.forEach((mail, i) => {
            tl.set(mail, { top: i * step }, 0).to(mail, { autoAlpha: 1, y: 0 }, 1 + i * 1.15)
                .set($('count'), { autoAlpha: 0 }, 1 + i * 1.15).set($('count')[i], { autoAlpha: 1 }, 1 + i * 1.15);
        });
        tl.to($('late'), { autoAlpha: 1, duration: 0.3 }, 7.4)
            .addLabel('rest').to({}, { duration: 3.2 })
            .to([...mails, ...$('bill')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="An invoice is $77.80 over what was ordered. Finance and sales send five emails trying to find out why, and then the supplier writes in asking about payment." size={[1000, 576]} phoneSize={[400, 660]} build={build}>
            <div data-k="bill" className="mt-chase-bill">
                <small>Solstice, INV-100482</small>
                <strong className="st-num">$77.80 over</strong>
                <span className="kt-swap">{THREAD.map(([, text], i) => <span key={text} data-k="count">{i + 1} {i ? 'emails' : 'email'}</span>)}</span>
                <span data-k="late" className="st-tag is-danger">Still not paid</span>
            </div>
            <div className="mt-chase">
                {THREAD.map(([from, text]) => (
                    <div key={text} data-k="mail" className={`mt-mail is-${from.toLowerCase()}`}><small>{from}</small><p>{text}</p></div>
                ))}
            </div>
        </Stage>
    );
}

/* ---- One invoice, two views ---- */

export function TwoViews() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set($('sales'), { autoAlpha: 0, y: 18 }).set($('wire'), { scaleX: 0, scaleY: 1, autoAlpha: 1 }).set([...$('answered'), ...$('ready')], { autoAlpha: 0 })
            .set([...$('buttons'), ...$('waiting')], { autoAlpha: 1 }).set($('cursor'), { x: 960, y: 540, autoAlpha: 0 })
            .fromTo($('finance'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 0.2)
            .to($('wire'), { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 5.2)
            .to($('sales'), { autoAlpha: 1, y: 0 }, 5.5)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 8.2);
        press('yes', '>');
        tl.set($('buttons'), { autoAlpha: 0 }).to($('answered'), { autoAlpha: 1, duration: 0.25 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.2')
            .set($('waiting'), { autoAlpha: 0 }, 10.6).to($('ready'), { autoAlpha: 1, duration: 0.3 }, 10.6)
            .addLabel('rest').to({}, { duration: 4.4 })
            .to([...$('finance'), ...$('sales'), ...$('wire')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="The same invoice in two views. Finance sees every line. Sales sees one question in MS Teams. When sales says yes, finance can approve." size={[1000, 500]} phoneSize={[400, 730]} build={build} cues={MERITON_VIEWS} className="mt-views">
            <div data-k="finance" className="st-card mt-view is-finance">
                <small>Finance, in MARS</small>
                <b>Solstice Industrial Supply</b>
                <p className="is-head"><span /><small>Billed</small><small>Ordered</small></p>
                {LINES.map(([item, billed, ordered, same]) => (
                    <p key={item} className={same ? '' : 'is-off'}><span>{item}</span><span className="st-num">{billed}</span><span className="st-num">{ordered}</span></p>
                ))}
                <div className="mt-view-foot kt-swap">
                    <span data-k="waiting" className="st-tag is-warn">Waiting on sales</span>
                    <span data-k="ready" className="mt-ready"><span className="mt-ok"><Tick />Agreed by Priya</span><span className="st-btn is-main">Approve</span></span>
                </div>
            </div>
            <span data-k="wire" className="mt-view-wire" />
            <div data-k="sales" className="st-card mt-view is-sales">
                <small>Sales, in MS Teams</small>
                <div className="st-row"><Mars size={30} /><b>MARS</b></div>
                <p className="ask">Two extra boxes and higher freight. Did you agree to these?</p>
                <div className="mt-view-foot kt-swap">
                    <span data-k="buttons" className="mt-actions"><span data-k="yes" className="st-btn is-ink">Yes, agreed</span><span className="st-btn">No</span></span>
                    <span data-k="answered" className="mt-ok"><Tick />You said yes</span>
                </div>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- The idea: the documents show what. Only a person knows why. ---- */

const LINES: [item: string, billed: string, ordered: string, same: boolean][] = [
    ['Steel brackets', '150 × $4.25', '150 × $4.25', true],
    ['Hex bolts', '12 × $18.90', '10 × $18.90', false],
    ['Gasket set', '40 × $9.15', '40 × $9.15', true],
    ['Freight', '$85.00', '$45.00', false],
];

export function Mismatch() {
    const build = ({ tl, $ }: Kit) => {
        const odd = [1, 3];
        tl.set([...$('ok'), ...$('ask'), ...$('answer'), ...$('total'), ...$('solved')], { autoAlpha: 0 })
            .set([...$('ask'), ...$('answer')], { y: 16 })
            .set($('wire'), { scaleY: 0, transformOrigin: '50% 0' })
            .fromTo($('sheet'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.15 }, 0.1);
        LINES.forEach(([, , , same], i) => {
            const at = 1.1 + i * 0.6;
            const cells = $('cell').filter((c) => c.dataset.row === String(i));
            tl.to(cells, { backgroundColor: same ? '#eaf4ee' : '#fbe4de', duration: 0.25 }, at)
                .to($('ok')[i], { autoAlpha: 1, duration: 0.2 }, at + 0.15);
            if (same) tl.to(cells, { backgroundColor: 'rgba(255,255,255,0)', duration: 0.5 }, at + 0.8);
        });
        tl.to($('total'), { autoAlpha: 1 }, 3.7)
            .to($('wire'), { scaleY: 1, duration: 0.45, ease: 'power2.inOut' }, 4.2)
            .to($('ask'), { autoAlpha: 1, y: 0 }, 4.5)
            .to($('answer'), { autoAlpha: 1, y: 0 }, 6.2)
            .to($('cell').filter((c) => odd.includes(Number(c.dataset.row))), { backgroundColor: '#eaf4ee', color: '#2f7a4f', duration: 0.4 }, 7)
            .to($('total'), { autoAlpha: 0, duration: 0.2 }, 7)
            .to($('solved'), { autoAlpha: 1, duration: 0.3 }, 7.15)
            .addLabel('rest').to({}, { duration: 3 })
            .to([...$('sheet'), ...$('ask'), ...$('answer'), ...$('solved'), ...$('wire'), ...$('ok')], { autoAlpha: 0, duration: 0.4 });
    };
    const sheet = (title: string, note: string, col: 1 | 2) => (
        <div data-k="sheet" className={`st-card mt-sheet is-${col}`}>
            <small>{title}</small><b>{note}</b>
            {LINES.map((l, i) => (
                <p key={l[0]} data-k="cell" data-row={i}><span>{l[0]}</span><span className="st-num">{l[col]}</span></p>
            ))}
        </div>
    );
    return (
        <Stage label="An invoice and a purchase order compared line by line. Two lines differ by $77.80 in total. Priya, in sales, explains why, and the difference is settled." size={[1000, 600]} phoneSize={[400, 760]} build={build}>
            {sheet('Invoice', 'What the supplier billed', 1)}
            {sheet('Purchase order', 'What was agreed', 2)}
            <div className="mt-marks">
                {LINES.map(([item, , , same]) => <span key={item} data-k="ok" className={same ? 'is-same' : ''}>{same ? '=' : '≠'}</span>)}
            </div>
            <span className="mt-total"><span data-k="total" className="st-tag is-danger">$77.80 over</span><span data-k="solved" className="st-tag is-ok"><Tick /> Explained</span></span>
            <span data-k="wire" className="mt-wire" />
            <div data-k="ask" className="mt-say is-mars"><Mars /><p>Were these differences agreed?</p></div>
            <div data-k="answer" className="mt-say is-priya"><p>Yes. We added two boxes by phone, and freight went up.</p><span className="st-face">PN</span></div>
        </Stage>
    );
}

/* ---- The question, in MS Teams ---- */

export function TeamsCard() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set($('done'), { autoAlpha: 0 }).set($('actions'), { autoAlpha: 1 })
            .set($('cursor'), { x: 420, y: 540, autoAlpha: 0 })
            .fromTo($('msg'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 0.2)
            .fromTo($('line'), { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.25 }, 0.7)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 2.2);
        press('approve', '>');
        tl.set($('actions'), { autoAlpha: 0 }).set($('done'), { autoAlpha: 1 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.4')
            .addLabel('rest').to({}, { duration: 3 })
            .to($('msg'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="A MARS card in MS Teams shows what differs on an invoice. Priya presses Approve, and the card now says who approved it." size={[520, 560]} build={build}>
            <div data-k="msg" className="mt-msg">
                <div className="st-row"><Mars /><b>MARS</b><small>in MS Teams</small></div>
                <p>Were these differences on INV-100482 agreed with Solstice Industrial Supply?</p>
                <div className="mt-card">
                    <div className="mt-card-head"><span><b>Solstice Industrial Supply</b><small>INV-100482 · Due tomorrow</small></span><b className="st-num">$1,385.66</b></div>
                    <div data-k="line" className="mt-line"><span>Hex bolts M8 (box of 100)<small>Billed 12, ordered 10</small></span><b>+$37.80</b></div>
                    <div data-k="line" className="mt-line"><span>Freight surcharge<small>Billed $85.00, ordered at $45.00</small></span><b>+$40.00</b></div>
                    <div data-k="line" className="mt-line is-net"><span>Over the PO</span><b>+$77.80</b></div>
                    <div className="mt-foot">
                        <span data-k="actions" className="mt-actions"><span data-k="approve" className="st-btn is-ink">Approve</span><span className="st-btn">Correct</span></span>
                        <span data-k="done" className="mt-ok"><Tick size={18} /> Approved by Priya Nair</span>
                    </div>
                </div>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- A likely match ---- */

export function PoMatch() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set([...$('found'), ...$('why')], { autoAlpha: 0, y: 12 })
            .set($('linked'), { autoAlpha: 0 }).set($('link'), { autoAlpha: 1 })
            .set($('cursor'), { x: 350, y: 400, autoAlpha: 0 })
            .fromTo($('asked'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, 0.2)
            .to($('digit')[0], { color: '#b8361b', backgroundColor: '#fbe4de', duration: 0.25 }, 1.1)
            .to($('found'), { autoAlpha: 1, y: 0 }, 1.7)
            .to($('digit')[1], { color: '#2f7a4f', backgroundColor: '#dcefe3', duration: 0.25 }, 2.2)
            .to($('why'), { autoAlpha: 1, y: 0, stagger: 0.25 }, 2.4)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 3.2);
        press('link', '>');
        tl.set($('link'), { autoAlpha: 0 }).set($('linked'), { autoAlpha: 1 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.3')
            .addLabel('rest').to({}, { duration: 3 })
            .to([...$('asked'), ...$('found')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="The invoice names PO-30029, which does not exist. MARS suggests PO-30020 from the same supplier with the same six lines, and a person links it." size={[520, 560]} build={build} className="mt-po">
            <div data-k="asked" className="mt-asked"><small>On the invoice. Not on file</small><p>PO-3002<span data-k="digit">9</span></p></div>
            <div data-k="found" className="st-card mt-found">
                <div className="st-row"><small className="grow">Suggested by MARS</small><span className="st-tag is-ok">93%</span></div>
                <p>PO-3002<span data-k="digit">0</span></p>
                <ul><li data-k="why"><Tick /> Same supplier</li><li data-k="why"><Tick /> 6 of 6 lines match</li></ul>
                <span className="kt-swap"><span data-k="link" className="st-btn is-main">Link PO-30020</span><span data-k="linked" className="mt-ok"><Tick size={18} /> Linked</span></span>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- One file, four invoices ---- */

const SPLIT: [string, string][] = [['NS-3001', '$3,714.06'], ['NS-3002', '$6,046.30'], ['NS-3003', '$2,661.33'], ['NS-3004', '$3,090.54']];

export function SplitPdf() {
    const build = ({ tl, $ }: Kit) => {
        const end = (i: number) => ({ x: i % 2 ? 268 : 40, y: i < 2 ? 40 : 262 });
        tl.set($('page'), { x: 154, y: (i: number) => 150 - i * 7, rotation: (i: number) => (i - 1.5) * 1.6, autoAlpha: 0 })
            .set($('read'), { autoAlpha: 0 }).set($('scan'), { yPercent: -100, autoAlpha: 0 })
            .fromTo($('file'), { autoAlpha: 0 }, { autoAlpha: 1 }, 0.2)
            .to($('page'), { autoAlpha: 1, stagger: 0.07, duration: 0.3 }, 0.2)
            .to($('file'), { autoAlpha: 0, duration: 0.2 }, 1.5)
            .to($('page'), { x: (i) => end(i).x, y: (i) => end(i).y, rotation: 0, duration: 0.9, ease: 'power3.inOut', stagger: 0.08 }, 1.5)
            .set($('scan'), { autoAlpha: 1 }, 2.7)
            .to($('scan'), { yPercent: 330, duration: 0.8, ease: 'power1.inOut', stagger: 0.35 }, 2.7)
            .to($('read'), { autoAlpha: 1, stagger: 0.35, duration: 0.25 }, 3.4)
            .to($('scan'), { autoAlpha: 0, stagger: 0.35, duration: 0.15 }, 3.4)
            .addLabel('rest', '+=0.2').to({}, { duration: 3 })
            .to($('page'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="One PDF with four pages separates into four invoices. MARS reads the number and total on each." size={[520, 560]} build={build}>
            <span data-k="file" className="st-cap" style={{ top: 412 }}>1 PDF, 4 pages</span>
            {SPLIT.map(([number, total]) => (
                <div key={number} data-k="page" className="st-card mt-page">
                    <small>Northstar Office Supplies</small>
                    <i /><i /><i style={{ width: '62%' }} />
                    <div data-k="read"><b>{number}</b><strong className="st-num">{total}</strong></div>
                    <span data-k="scan" className="mt-scan" />
                </div>
            ))}
            <span className="st-cap" style={{ bottom: 32 }}>Nobody opens it, splits it or types it in.</span>
        </Stage>
    );
}

/* ---- When the right person is away ---- */

export function Reassign() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set($('after'), { autoAlpha: 0 }).set($('before'), { autoAlpha: 1 })
            .set($('cursor'), { x: 350, y: 390, autoAlpha: 0 })
            .fromTo($('card'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0 }, 0.2)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 1.4);
        press('priya', '>');
        tl.to($('before'), { autoAlpha: 0, duration: 0.2 }).to($('after'), { autoAlpha: 1, duration: 0.3 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '<')
            .addLabel('rest').to({}, { duration: 3 })
            .to($('card'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="J. Alvarez is away, so a question is stuck. The sales manager gives it to Priya Nair in one click." size={[440, 440]} build={build}>
            <div data-k="card" className="st-card mt-stuck">
                <div data-k="before">
                    <span className="mt-alert">!</span>
                    <b>J. Alvarez is away until Oct 20</b>
                    <small>No reply in 49 hours. Invoice overdue.</small>
                    <div className="st-line" />
                    <small>Reassign to</small>
                    <span className="mt-people"><span data-k="priya" className="mt-person"><i>PN</i>Priya Nair</span><span className="mt-person"><i>MW</i>Marcus Webb</span></span>
                </div>
                <div data-k="after" className="is-after">
                    <span className="st-face">PN</span>
                    <b>Priya Nair has it now</b>
                    <small>With the invoice, the PO and the question.</small>
                </div>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- How it's built ---- */

const PARTS: [string, string][] = [
    ['AI reads', 'Splits the file, then pulls out every line and total.'],
    ['MARS checks', 'Each line against the purchase order, within the limit finance set.'],
    ['MARS asks', 'It works out who made the deal, and drafts the question.'],
];

export function HowMarsWorks() {
    return (
        <div className="st-panel st-arch">
            <div className="st-arch-grid">
                <div className="st-arch-side">
                    <div className="st-arch-box"><div className="head">An invoice</div><p>By email, or dropped in as a PDF</p></div>
                </div>
                <div className="st-arch-box st-arch-core" style={{ '--n': PARTS.length } as React.CSSProperties}>
                    <div className="head"><Mars size={26} /> MARS</div>
                    {PARTS.map(([title, text], i) => (
                        <div key={title} className="st-arch-step" style={{ '--i': i } as React.CSSProperties}><strong>{title}</strong><span>{text}</span></div>
                    ))}
                </div>
                <div className="st-arch-side">
                    <div className="st-arch-box"><div className="head">Sales, in MS Teams</div><p>Explains what the documents can&apos;t</p></div>
                    <div className="st-arch-box"><div className="head">Finance, in MARS</div><p>Sees the answer and approves the invoice</p></div>
                </div>
            </div>
            <p className="st-arch-foot"><strong>One record for every invoice</strong><span>The invoice, the PO, the question and the answer stay together. The backend runs on Azure.</span></p>
        </div>
    );
}
