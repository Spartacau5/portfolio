'use client';

import { Poppins } from 'next/font/google';
import type { ReactNode } from 'react';
import { Cursor, Stage, type Kit } from '@/app/components/story/Stage';

// The opening: the real SalesOS screens, drawn at their design size (1440 wide), with a camera that moves over them.
// Copy, layout, filters and companies come from the designs.

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500'], display: 'swap' });

const APP = { w: 1440, h: 792 };
const QUERY: [text: string, key?: boolean][] = [
    ['Show me companies that have shown interest in '], ['"Cybersecurity"', true], ['? And that have at least '], ['$100k in revenue', true], ['?'],
];
const TYPED = QUERY.map(([text]) => text).join('');

const COMPANIES: [name: string, city: string][] = [
    ['Stripe', 'Osaka Prefecture, Japan'], ['Digitology', 'New York City, New York'], ['Microsoft', 'Kyoto Prefecture, Japan'],
    ['Digital-chip', 'Kanagawa Prefecture, Japan'], ['Media Tetra', 'Montpelier, Vermont'], ['Stream-Verse', 'San Antonio, Texas'],
    ['Median', 'Houston, Texas'], ['Digitya', 'San Diego, California'], ['Cerberus', 'Burlington, Vermont'],
];

const Icon = ({ d, size = 18, width = 1.7 }: { d: string; size?: number; width?: number }) => (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const SEARCH = 'M14 8.500a5.500 5.500 0 1 1-11 0 5.500 5.500 0 0 1 11 0zM12.600 12.600 17 17';
const CLOSE = 'm5 5 10 10M15 5 5 15';
const PLUS = 'M10 4v12M4 10h12';
const DOWN = 'm5 8 5 5 5-5';
const ARROW = 'M3 10h14M12 5l5 5-5 5';
const BELL = 'M5 14V9a5 5 0 0 1 10 0v5l1.500 1.500h-13zM8.500 18h3';
const PEOPLE = 'M10.500 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM2 16.500c0-3 2.500-4.500 5.500-4.500s5.500 1.500 5.500 4.500zM13 4.200a3 3 0 0 1 0 5.600M15 12.500c2 .5 3 2 3 4';
const OFFICES = 'M9 17V3h8v14zM9 8H3v9h14M12 6.500h2M12 10h2M12 13.500h2M5.500 11h1M5.500 14h1';
const Spark = () => (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="#0b5fff"><path d="M8 4c.8 4 2 5.200 6 6-4 .8-5.200 2-6 6-.8-4-2-5.200-6-6 4-.8 5.200-2 6-6zM15.500 1.500c.3 1.800.9 2.400 2.700 2.700-1.800.3-2.400.9-2.700 2.700-.3-1.800-.9-2.400-2.700-2.700 1.800-.3 2.400-.9 2.700-2.700z" /></svg>
);

function Nav({ search }: { search?: boolean }) {
    return (
        <div className="zo-nav">
            <span className="zo-logo"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.600"><path d="M3.300 8V3.300H13M16 3.300h4.700V8M20 4 4 20h6M13 20.700h7.700V16" /></svg></span>
            <span className="zo-name">Sales<em>OS</em></span>
            <span className="zo-find"><Icon d={SEARCH} />Search for companies, contacts, industries, etc.</span>
            <span className={`zo-adv${search ? ' is-on' : ''}`}>Advanced Search</span>
            <span className="zo-links"><span>Lists</span><span>Intent</span><span>Tracker</span><span>Websights</span><span>More <Icon d={DOWN} size={15} /></span><Icon d={BELL} size={22} width={1.400} /><i>AC</i></span>
        </div>
    );
}

function Filter({ name, children }: { name: string; children?: ReactNode }) {
    return (
        <div className={`zo-filter${children ? ' is-set' : ''}`}>
            <span>{name}</span>
            {children ? <p>{children}<Icon d={PLUS} size={15} /></p> : <Icon d={PLUS} size={15} />}
        </div>
    );
}

const Example = ({ icon, title, children }: { icon: string; title: string; children: string }) => (
    <div className="zo-example"><small><Icon d={icon} />{title}</small><p>{children}<span>Try <Icon d={ARROW} size={17} /></span></p></div>
);

export function Hero() {
    const build = ({ tl, $, at, press, phone }: Kit) => {
        const [W, H] = phone ? [400, 600] : [APP.w, APP.h];
        const [world, home, results, chars, caret] = [$('world'), $('home'), $('results'), $('char'), $('caret')];
        const [keys, chips, rows, bones] = [$('key'), $('chip'), $('row'), $('bone')];

        /** Point the camera at a spot in the app. It never looks past the edges. */
        const look = (x: number, y: number, zoom: number) => ({
            scale: zoom,
            x: Math.min(0, Math.max(W - APP.w * zoom, W / 2 - x * zoom)),
            y: Math.min(0, Math.max(H - APP.h * zoom, H / 2 - y * zoom)),
        });
        const move = { ease: 'power3.inOut', duration: 1.3 };

        // Open on the whole app, framed the way the film ends.
        tl.set(world, { ...look(720, 396, phone ? 0.758 : 1), transformOrigin: '0 0', autoAlpha: 1 })
            .set(home, { autoAlpha: 1 }).set(results, { autoAlpha: 0 })
            .set([...chars, ...caret, ...$('go')], { autoAlpha: 0 }).set($('hint'), { autoAlpha: 1 })
            .set($('box'), { boxShadow: '0 0 0 1px #d6e2fb, 0 5px 10px rgba(40,80,170,0.16)' })
            .set(keys, { backgroundColor: 'rgba(11,95,255,0)' }).set(chips, { autoAlpha: 0, scale: 0.6 })
            .set(rows, { autoAlpha: 0, y: 8 }).set(bones, { autoAlpha: 1 }).set($('found'), { autoAlpha: 0 })
            .set($('cursor'), { x: phone ? 640 : 800, y: 470, scale: 1, autoAlpha: 1 })
            .fromTo(home, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0);

        // Click into the box, and move in close.
        press('hint', '0.5');
        tl.to($('box'), { boxShadow: '0 0 0 2px #0b5fff, 0 8px 20px rgba(40,80,170,0.2)', duration: 0.2 }, '<')
            .set(caret, { x: at('char', 0, 0, 0).x, autoAlpha: 1 }, '<')
            .to(world, { ...look(phone ? 440 : 545, 334, phone ? 1.05 : 2.2), ...move }, '<')
            .to($('cursor'), { autoAlpha: 0, duration: 0.2 }, '<0.3');

        // Type, with small pauses between words. The camera follows the caret.
        let t = tl.duration() + 0.15;
        const start = t;
        tl.set($('hint'), { autoAlpha: 0 }, t).to($('go'), { autoAlpha: 1, duration: 0.2 }, t);
        chars.forEach((char, i) => {
            tl.set(char, { autoAlpha: 1 }, t).set(caret, { x: at('char', 1, 0, i).x }, t);
            t += TYPED[i] === ' ' ? 0.07 : 0.028 + (i % 3) * 0.006;
        });
        tl.to(world, { ...look(phone ? 1010 : 905, 334, phone ? 1.05 : 2.2), duration: t - start - 0.3, ease: 'sine.inOut' }, start + 0.5)
            .set($('cursor'), { x: 1010, y: 440 }, t).to($('cursor'), { autoAlpha: 1, duration: 0.2 }, t + 0.1);
        press('go', `${t + 0.15}`);
        tl.set(caret, { autoAlpha: 0 }, '<');

        // The results page opens on the sentence, and the two parts that matter light up.
        const open = tl.duration() + 0.1;
        tl.to(home, { autoAlpha: 0, duration: 0.3 }, open)
            .to($('cursor'), { autoAlpha: 0, duration: 0.2 }, open)
            .set(world, look(phone ? 640 : 700, 200, phone ? 1 : 1.75), open + 0.3)
            .to(results, { autoAlpha: 1, duration: 0.35 }, open + 0.3)
            .to(world, { ...look(phone ? 910 : 740, 210, phone ? 1 : 1.85), duration: 1.700, ease: 'sine.inOut' }, open + 0.5)
            .to(keys, { backgroundColor: 'rgba(11,95,255,0.17)', duration: 0.35, stagger: 0.4 }, open + 0.9);

        // Each one becomes a filter.
        const fill = open + 2.3;
        tl.to(world, { ...look(phone ? 176 : 330, 575, phone ? 1.12 : 2.05), ...move }, fill)
            .to(chips, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.45 }, fill + 1.1);

        // Pull back to the whole app while the list fills in.
        const list = fill + 2.600;
        tl.to(world, { ...look(phone ? 590 : 720, 396, phone ? 0.758 : 1), ...move, duration: 1.500 }, list)
            .to(bones, { autoAlpha: 0, duration: 0.25, stagger: 0.07 }, list + 0.35)
            .to(rows, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.07 }, list + 0.4)
            .to($('found'), { autoAlpha: 1, duration: 0.3 }, list + 0.5)
            .addLabel('rest', list + 1.700).to({}, { duration: 2.600 }, list + 1.700)
            .to(world, { autoAlpha: 0, duration: 0.4 });
    };

    return (
        <Stage
            label="ZoomInfo's new homepage, close up. Someone types: show me companies that have shown interest in cybersecurity, and that have at least $100k in revenue. The results page opens with both filters already filled in, and 2,026 matching companies."
            size={[APP.w, APP.h]} phoneSize={[400, 600]} build={build} className="zi-open"
        >
            <div data-k="world" className={`zo ${poppins.className}`}>
                <div data-k="home" className="zo-page">
                    <Nav />
                    <p className="zo-toggle">New AI homepage experience<i /></p>
                    <div className="zo-home">
                        <svg className="zo-art" aria-hidden="true" width="1408" height="664" viewBox="0 0 1408 664">
                            <defs>
                                <linearGradient id="zo-a" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#eaf0fe" /><stop offset="1" stopColor="#f3eaf6" /></linearGradient>
                                <linearGradient id="zo-b" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#ece6f6" /></linearGradient>
                            </defs>
                            <path d="M0 490c140 0 246 60 280 174H0z" fill="url(#zo-b)" />
                            <path d="M50 401q0-12 12-12h41q12 0 12 12l17 263H36zM100 500q0-12 12-12h43q12 0 12 12l6 164H90z" fill="url(#zo-a)" opacity=".8" />
                            <path d="M1239 493v171h169z" fill="url(#zo-a)" /><path d="M1266 583v81h-81c0-45 36-81 81-81z" fill="url(#zo-b)" />
                        </svg>
                    </div>
                    <p className="zo-hello">Hello Chris</p>
                    <p className="zo-sub">Get creative with the new <em>ZoomInfo AI</em>, explore searching in your own language</p>
                    <div data-k="box" className="zo-box">
                        <Icon d={SEARCH} size={20} width={2} />
                        <span data-k="hint" className="zo-hint">Describe your perfect contact or company list</span>
                        <span className="zo-typed">{TYPED.split('').map((c, i) => <span key={i} data-k="char">{c}</span>)}</span>
                        <span data-k="go" className="zo-go"><Icon d={CLOSE} /><b>Search</b></span>
                    </div>
                    <div className="zo-examples">
                        <Example icon={PEOPLE} title="Find Contacts">“Show me decision makers from companies that have revenue &gt; 10M that are based in the US and have at least 100 employees”</Example>
                        <Example icon={OFFICES} title="Find Companies">“Find all b2b companies in Vermont that are in the healthcare industry”</Example>
                    </div>
                    <i data-k="caret" className="zo-caret" />
                </div>

                <div data-k="results" className="zo-page">
                    <Nav search />
                    <p className="zo-toggle"><b>Advanced Search</b>New search experience<i /></p>
                    <p className="zo-actions"><span><Spark />Ask ZoomInfo AI</span><span>Create Workflow</span><span>Open Search<Icon d={DOWN} size={15} /></span><span className="is-main">Save &amp; Subscribe</span></p>
                    <div className="zo-filters">
                        <p className="zo-filters-head">Filters<b>2</b><em>Clear all</em></p>
                        <p className="zo-filters-find"><Icon d={SEARCH} />Type filter name or value</p>
                        <b>Contacts</b>
                        <Filter name="Contact Name or Email" /><Filter name="Buying Committee" /><Filter name="Current Role" />
                        <b>Companies</b>
                        <Filter name="Company Industry" />
                        <Filter name="Company Revenue"><span data-k="chip" className="zo-chip">100k or above<Icon d={CLOSE} size={12} width={2} /></span></Filter>
                        <Filter name="Employee Count" />
                        <b>Sales Signals</b>
                        <Filter name="Intent"><span data-k="chip" className="zo-chip">Cybersecurity<Icon d={CLOSE} size={12} width={2} /></span></Filter>
                        <Filter name="Technologies" />
                        <p className="zo-filters-all">Show All Filters</p>
                    </div>
                    <p className="zo-prompt"><Spark /><span>{QUERY.map(([text, key]) => key ? <mark key={text} data-k="key">{text}</mark> : text)}</span><em>Edit</em><small>Dismiss</small></p>
                    <div className="zo-list">
                        <p className="zo-tabs"><span>Contacts</span><span className="is-on">Companies<b data-k="found">2,026</b></span><span>Scoops</span></p>
                        <p className="zo-tools"><i className="zo-check" /><small>Select Companies</small><span className="is-main">Export All</span><span>Tag All</span><span>Aircover</span><span>Find Contacts</span><span>Subscribe All</span></p>
                        <p className="zo-row is-head"><i className="zo-check" /><span>Company Name</span><span>City, State</span><span>Industry</span><span>Employees</span><span>Revenue</span></p>
                        {COMPANIES.map(([name, city]) => (
                            <div key={name} className="zo-line">
                                <p data-k="bone" className="zo-row is-bone"><i className="zo-check" /><span><i /></span><span><i /></span><span><i /></span><span><i /></span><span><i /></span></p>
                                <p data-k="row" className="zo-row"><i className="zo-check" />
                                    <span><i className={`zo-pic is-${name.toLowerCase()}`}>{name === 'Stripe' ? 'S' : name === 'Microsoft' ? null : <Icon d={OFFICES} />}</i>{name}</span>
                                    <span>{city}</span><span>Investment Banking, Funding,... <small>+8</small></span><span>10,000+</span><span>$458B</span>
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <Cursor />
            </div>
        </Stage>
    );
}
