'use client';

import type { ReactNode } from 'react';
import { Cursor, Stage, Tick, type Kit } from '@/app/components/story/Stage';
import { CASE_LINES } from '@/app/lib/buddyLines';

// Small loops of the SalesOS components. The copy, filters, company names and counts come from the designs.

const Search = ({ size = 20 }: { size?: number }) => (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round"><circle cx="8.500" cy="8.500" r="5.500" /><path d="m13 13 4 4" /></svg>
);
const Spark = () => (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="#0b5fff"><path d="M8 3c.8 4 2 5.200 6 6-4 .8-5.200 2-6 6-.8-4-2-5.200-6-6 4-.8 5.200-2 6-6zM15.500 1.500c.3 1.800.9 2.400 2.700 2.700-1.800.3-2.400.9-2.700 2.700-.3-1.800-.9-2.400-2.700-2.700 1.800-.3 2.400-.9 2.700-2.700z" /></svg>
);
const Thumb = ({ down }: { down?: boolean }) => (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinejoin="round" style={down ? { transform: 'rotate(180deg)' } : undefined}><path d="M3 11h4v9H3zM7 11l4-8c1.700 0 2.500 1 2.500 2.500V9H19c1.300 0 2.200 1.100 2 2.400l-1.200 7c-.2.900-1 1.600-2 1.600H7" /></svg>
);

/* ---- The opening: a sentence becomes a list ---- */

const SENTENCE: [text: string, key?: boolean][] = [
    ['Show me'], ['companies'], ['interested in'], ['cybersecurity', true], ['with at least'], ['$100k in revenue', true],
];
const FOUND: [name: string, city: string][] = [
    ['Digitology', 'New York City, New York'], ['Media Tetra', 'Montpelier, Vermont'], ['Stream-Verse', 'San Antonio, Texas'], ['Median', 'Houston, Texas'], ['Digitya', 'San Diego, California'],
];

export function Hero() {
    const build = ({ tl, $, at }: Kit) => {
        const [words, keys, chips, slots, rows] = [$('word'), $('key'), $('chip'), $('slot'), $('row')];
        tl.set([...words, ...rows, ...$('found')], { autoAlpha: 0 }).set(chips, { autoAlpha: 0 })
            .set(keys, { backgroundColor: 'rgba(11,95,255,0)', color: '#10162f' })
            .set($('hint'), { autoAlpha: 1 }).set($('go'), { backgroundColor: '#e7efff', color: '#0848c4' })
            .fromTo([...$('box'), ...$('panel')], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.12 }, 0.1)
            .set($('hint'), { autoAlpha: 0 }, 1)
            .to(words, { autoAlpha: 1, duration: 0.12, stagger: 0.24 }, 1)
            .to($('go'), { backgroundColor: '#0b5fff', color: '#ffffff', duration: 0.25 }, 2.6)
            .to(keys, { backgroundColor: 'rgba(11,95,255,0.14)', color: '#0848c4', duration: 0.3, stagger: 0.2 }, 2.9);
        chips.forEach((chip, i) => {
            const from = at('key', 0, 0, i);
            const to = at('slot', 0, 0, i);
            tl.set(chip, { x: from.x, y: from.y }, 0)
                .to(chip, { autoAlpha: 1, duration: 0.2 }, 3.5 + i * 0.35)
                .to(chip, { x: to.x, y: to.y, duration: 0.9, ease: 'power3.inOut' }, 3.6 + i * 0.35)
                .set(slots[i], { borderColor: '#c9d4ee' }, 0).to(slots[i], { borderColor: 'rgba(0,0,0,0)', duration: 0.2 }, 4.3 + i * 0.35);
        });
        tl.to($('found'), { autoAlpha: 1, duration: 0.3 }, 5)
            .fromTo(rows, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.1 }, 5)
            .addLabel('rest', '+=0.2').to({}, { duration: 3 })
            .to([...$('box'), ...$('panel'), ...chips], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage
            label="ZoomInfo's new search. Someone types: show me companies interested in cybersecurity with at least $100k in revenue. The two key phrases turn into filters, and 2,026 matching companies appear."
            size={[1200, 660]} phoneSize={[400, 600]} build={build} className="zi-open"
        >
            <div data-k="box" className="st-card zi-ask">
                <Search size={26} />
                <p>
                    <span data-k="hint">Describe your perfect contact or company list</span>
                    {SENTENCE.map(([text, key]) => (
                        <span key={text} data-k="word" className="zi-word">{key ? <mark data-k="key">{text}</mark> : text} </span>
                    ))}
                </p>
                <b data-k="go">Search</b>
            </div>
            <div data-k="panel" className="st-card zi-results">
                <div className="zi-filters">
                    <b>Filters</b>
                    <small>Intent</small><span data-k="slot" className="zi-slot" />
                    <small>Company revenue</small><span data-k="slot" className="zi-slot" />
                </div>
                <div className="zi-list">
                    <p className="zi-list-head"><b>Companies</b><span data-k="found" className="st-tag st-num">2,026</span></p>
                    {FOUND.map(([name, city]) => (
                        <p key={name} data-k="row"><i>{name[0]}</i><b>{name}</b><span>{city}</span></p>
                    ))}
                </div>
            </div>
            <span data-k="chip" className="zi-chip">Cybersecurity</span>
            <span data-k="chip" className="zi-chip">$100k or above</span>
        </Stage>
    );
}

/* ---- The old homepage, and what people did with it ---- */

const WIDGETS: [title: string, kind: 'bar' | 'list' | 'news' | 'number'][] = [
    ['Boost productivity', 'bar'], ['Recommendations', 'news'], ['Intent signals', 'number'],
    ['Saved searches', 'list'], ['Company news', 'news'], ['Technology signals', 'number'],
];

export function OldHome() {
    const build = ({ tl, $, press, phone }: Kit) => {
        const [bar, tiles] = [$('bar'), $('tile')];
        const end = phone ? { left: 24, top: 268, width: 352, height: 60, fontSize: 15 } : { left: 210, top: 248, width: 580, height: 68, fontSize: 19 };
        const start = phone ? { left: 24, top: 24, width: 230, height: 38, fontSize: 13 } : { left: 48, top: 32, width: 300, height: 42, fontSize: 14 };
        tl.set(bar, { ...start, boxShadow: '0 0 0 1px #cfd7e8' }).set([...$('hello'), ...$('try')], { autoAlpha: 0, y: 14 })
            .set(tiles, { autoAlpha: 0, y: 26, scale: 1 }).set($('cursor'), { x: phone ? 300 : 760, y: 520, autoAlpha: 0 })
            .fromTo(bar, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.1)
            .to(tiles, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.18 }, 0.4)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 2.6);
        press('bar', '>');
        tl.to(bar, { boxShadow: '0 0 0 2px #0b5fff', duration: 0.2 }, '<')
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.6')
            .to(tiles, { autoAlpha: 0, scale: 0.92, duration: 0.35, stagger: { each: 0.07, from: 'end' } }, '<')
            .to(bar, { ...end, duration: 0.9, ease: 'power3.inOut' }, '>-0.1')
            .to($('hello'), { autoAlpha: 1, y: 0 }, '>-0.25')
            .to($('try'), { autoAlpha: 1, y: 0, stagger: 0.12 }, '>-0.25')
            .addLabel('rest', '+=0.1').to({}, { duration: 3 })
            .to([...bar, ...$('hello'), ...$('try')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="The old homepage fills up with six different widgets. The cursor ignores them all and goes to the small search bar. The widgets clear away, and search becomes the whole homepage." size={[1000, 560]} phoneSize={[400, 600]} build={build} className="zi-old">
            {WIDGETS.map(([title, kind], i) => (
                <div key={title} data-k="tile" className={`st-card zi-tile t-${i}`}>
                    <b>{title}</b>
                    {kind === 'number' && <strong>12,344</strong>}
                    {kind === 'bar' && <em><i /></em>}
                    {kind === 'news' && <span className="pic" />}
                    <i /><i /><i />
                </div>
            ))}
            <div data-k="hello" className="zi-hello"><b>Hello Chris</b><p>Get creative with the new <em>ZoomInfo AI</em></p></div>
            <div data-k="bar" className="zi-bar"><Search size={18} /><span>Describe your perfect contact or company list</span></div>
            <div className="zi-tries">
                <div data-k="try"><small>Find contacts</small><p>“Show me decision makers from companies in the US with at least 100 employees”</p></div>
                <div data-k="try"><small>Find companies</small><p>“Find all b2b companies in Vermont that are in the healthcare industry”</p></div>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- When you don't say enough ---- */

export function Nudge() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set([...$('short'), ...$('full'), ...$('warn')], { autoAlpha: 0 }).set($('empty'), { autoAlpha: 1 })
            .set($('warn'), { y: -10 }).set($('box'), { boxShadow: '0 0 0 1px #d5dced' }).set($('cursor'), { x: 420, y: 520, autoAlpha: 0 })
            .fromTo([...$('box'), ...$('idea')], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.15 }, 0.2)
            .set($('empty'), { autoAlpha: 0 }, 1.2).set($('short'), { autoAlpha: 1 }, 1.2)
            .to($('box'), { boxShadow: '0 0 0 2px #0b5fff', duration: 0.2 }, 1.2)
            .to($('warn'), { autoAlpha: 1, y: 0, duration: 0.35 }, 1.8)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 3.4);
        press('try', '>');
        tl.set($('short'), { autoAlpha: 0 }).to($('full'), { autoAlpha: 1, duration: 0.2 }, '<')
            .to($('warn'), { autoAlpha: 0, y: -10, duration: 0.25 }, '<')
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.3')
            .addLabel('rest').to({}, { duration: 2.800 })
            .to([...$('box'), ...$('idea')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Someone types only: show me. A hint says there may be too many results. They pick the suggested example instead, and it fills in the search." size={[520, 560]} build={build} className="zi-nudge">
            <div data-k="warn" className="zi-warn"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#0b5fff" strokeWidth="1.700" strokeLinecap="round"><path d="M7.500 14.500h5M8.500 17.500h3M10 2.500a5.500 5.500 0 0 0-3 10h6a5.500 5.500 0 0 0-3-10z" /></svg>Possibly too many results. Try adding more words.</div>
            <div data-k="box" className="zi-type"><Search />
                <p><span data-k="empty" className="is-empty">Describe your perfect list</span><span data-k="short">Show me<i /></span><span data-k="full">Find all b2b companies in Vermont that are in the healthcare industry</span></p>
            </div>
            <div data-k="idea" className="st-card zi-idea">
                <small>Find companies</small>
                <p>“Find all b2b companies in Vermont that are in the healthcare industry”</p>
                <span data-k="try" className="st-btn">Try it</span>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- Adding to a search ---- */

export function Refine() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set([...$('more'), ...$('new'), ...$('after')], { autoAlpha: 0 }).set([...$('before'), ...$('edit')], { autoAlpha: 1 })
            .set($('new'), { scale: 0.8 }).set($('cursor'), { x: 300, y: 500, autoAlpha: 0 }).set($('prompt'), { boxShadow: '0 0 0 1px #d5dced' })
            .fromTo([...$('prompt'), ...$('card')], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.15 }, 0.2)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 1.3);
        press('edit', '>');
        tl.to($('prompt'), { boxShadow: '0 0 0 2px #0b5fff', duration: 0.2 })
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '<')
            .to($('more'), { autoAlpha: 1, duration: 0.16, stagger: 0.16 }, '+=0.3')
            .to($('new'), { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.7)' }, '+=0.5')
            .to($('before'), { autoAlpha: 0, duration: 0.2 }, '<').to($('after'), { autoAlpha: 1, duration: 0.3 }, '<0.1')
            .addLabel('rest').to({}, { duration: 2.800 })
            .to([...$('prompt'), ...$('card')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Someone edits their search and adds: only in New York. A New York filter appears, and 2,026 companies become 540." size={[520, 560]} build={build}>
            <div data-k="prompt" className="zi-prompt">
                <Spark />
                <p>Companies that have shown interest in “Cybersecurity” and have at least $100k in revenue. <span className="zi-more">{['Only', 'in', 'New', 'York'].map((w) => <b key={w} data-k="more">{w} </b>)}</span></p>
                <span data-k="edit" className="zi-link">Edit</span>
            </div>
            <div data-k="card" className="st-card zi-refined">
                <small>Filters</small>
                <div className="zi-chips"><span className="zi-chip">Cybersecurity</span><span className="zi-chip">$100k or above</span><span data-k="new" className="zi-chip is-new">New York</span></div>
                <div className="st-line" />
                <small>Companies found</small>
                <strong className="kt-swap"><span data-k="before">2,026</span><span data-k="after">540</span></strong>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- When it's wrong, and when it's switched off ---- */

function Ask({ title, note, options, pick }: { title: string; note: string; options: string[]; pick: number }) {
    return (
        <div data-k="form" className="st-card zi-form">
            <b>{title}</b>
            <p>{note}</p>
            {options.map((o, i) => <span key={o} data-k={i === pick ? 'pick' : undefined} className="zi-radio"><i>{i === pick && <i data-k="dot" />}</i>{o}</span>)}
            <span className="zi-form-foot"><span data-k="send" className="zi-send">Send feedback</span></span>
        </div>
    );
}

function Survey({ label, first, say, children, form }: { label: string; first: string; say?: string; children: ReactNode; form: ReactNode }) {
    const build = ({ tl, $, press }: Kit) => {
        tl.set([...$('form'), ...$('toast'), ...$('dot')], { autoAlpha: 0 }).set($('form'), { y: 18 }).set($('toast'), { y: 14 })
            .set($(first), { backgroundColor: first === 'switch' ? '#0b5fff' : '#ffffff', color: '#10162f' }).set($('knob'), { x: 34 })
            .set($('cursor'), { x: 420, y: 470, autoAlpha: 0 })
            .fromTo($('top'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, 0.2)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 1);
        press(first, '>');
        if (first === 'switch') tl.to($('switch'), { backgroundColor: '#8f9ab3', duration: 0.2 }, '<').to($('knob'), { x: 0, duration: 0.25 }, '<');
        else tl.to($(first), { backgroundColor: '#e7efff', color: '#0848c4', duration: 0.2 }, '<');
        tl.to($('form'), { autoAlpha: 1, y: 0 }, '+=0.2');
        press('pick', '+=0.3');
        tl.set($('dot'), { autoAlpha: 1 }, '<');
        press('send', '+=0.2');
        tl.to($('form'), { autoAlpha: 0, y: 10, duration: 0.3 }, '+=0.2').to($('cursor'), { autoAlpha: 0, duration: 0.2 }, '<')
            .to($('toast'), { autoAlpha: 1, y: 0, duration: 0.35 })
            .to({}, { duration: 1.800 })
            .to([...$('toast'), ...$('top')], { autoAlpha: 0, duration: 0.4 })
            // The still picture is the question itself.
            .addLabel('rest', 4.4);
    };
    return (
        <Stage label={label} size={[520, 560]} build={build} say={say}>
            <div data-k="top" className="zi-top">{children}</div>
            {form}
            <div data-k="toast" className="zi-toast"><Tick size={18} />Thank you for your feedback!</div>
            <Cursor />
        </Stage>
    );
}

export function Wrong() {
    return (
        <Survey
            first="down"
            label="Under a set of results it asks: was this helpful? A thumbs down opens a short form about what went wrong."
            form={<Ask title="Didn’t like the experience?" note="We always look to improve. What didn’t work for you?" options={['Using natural language is not clear', 'The results don’t match my query', 'I prefer the Advanced Search filters']} pick={1} />}
        >
            <b>Was this helpful?</b><span className="zi-thumb"><Thumb /></span><span data-k="down" className="zi-thumb"><Thumb down /></span>
        </Survey>
    );
}

export function SwitchOff() {
    return (
        <Survey
            first="switch"
            say={CASE_LINES.zoominfoFavorite}
            label="Someone switches the new homepage off. A short form asks for the main reason they are going back to the old one."
            form={<Ask title="Not the right experience for you?" note="Why are you switching back to the old homepage?" options={['Just comparing new and old', 'Not interested in something new', 'I’m missing other content', 'Something isn’t working']} pick={2} />}
        >
            <b>New AI homepage</b><span data-k="switch" className="zi-switch"><i data-k="knob" /></span>
        </Survey>
    );
}

/* ---- What customers said ---- */

const QUOTES: [text: string, who: string][] = [
    ['Natural language search would be very useful for me', 'ConneXus'],
    ['[Google-like search] could be very useful in the long-term', 'Microsoft'],
    ['[Natural language] would be beneficial', 'Siemens'],
];

export function Testers() {
    const build = ({ tl, $ }: Kit) => {
        const [dots, quotes] = [$('dot'), $('quote')];
        const yes = dots.slice(0, 13);
        tl.set(quotes, { autoAlpha: 0, y: 12 }).set(dots, { backgroundColor: '#dbe2f1', scale: 1 }).set($('tick'), { autoAlpha: 0 })
            .fromTo([...$('count'), ...dots], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.1)
            .to(yes, { backgroundColor: '#0b5fff', duration: 0.25, stagger: 0.09 }, 0.8)
            .to($('tick').slice(0, 13), { autoAlpha: 1, duration: 0.2, stagger: 0.09 }, 0.9)
            .to(quotes[0], { autoAlpha: 1, y: 0 }, 2.4)
            .addLabel('rest', 3);
        [1, 2].forEach((i) => {
            tl.to(quotes[i - 1], { autoAlpha: 0, y: -10, duration: 0.3 }, 2.4 + i * 3.2).to(quotes[i], { autoAlpha: 1, y: 0 }, 2.7 + i * 3.2);
        });
        tl.to([...$('count'), ...dots, quotes[2]], { autoAlpha: 0, duration: 0.4 }, 12.4);
    };
    return (
        <Stage label="13 of 15 customers preferred the new homepage. One said: natural language search would be very useful for me." size={[1000, 440]} phoneSize={[400, 600]} build={build} say={CASE_LINES.zoominfoStat} className="zi-testers">
            <div data-k="count" className="zi-count"><strong>13 of 15</strong><p>customers preferred the new homepage</p></div>
            <div className="zi-dots">{Array.from({ length: 15 }, (_, i) => <span key={i} data-k="dot"><svg data-k="tick" aria-hidden="true" width="26" height="26" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round"><path d="m4 8.300 2.700 2.700L12 5.300" /></svg></span>)}</div>
            {QUOTES.map(([text, who]) => <div key={who} data-k="quote" className="zi-quote-line"><p>“{text}”</p><small>Customer, {who}</small></div>)}
        </Stage>
    );
}
