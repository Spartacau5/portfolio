'use client';

import { Cursor, Stage, type Kit } from '@/app/components/story/Stage';
import { JNJ_MOMENTS } from '@/app/lib/buddyLines';

// The screens are the real wireframes, captured from the Adobe XD prototypes. The menus, page names and notes come from them too.

const IMG = '/images/jnj';
// eslint-disable-next-line @next/next/no-img-element
const Pic = ({ src, k }: { src: string; k?: string }) => <img src={`${IMG}/${src}.webp`} alt="" data-k={k} />;

/** A long page inside a window. The menu stays put while the page moves, as it does in the prototype. */
const Page = ({ src, k, className }: { src: string; k: string; className: string }) => (
    <div data-k={`${k}-window`} className={`jj-page ${className}`}>
        <div data-k={k} className="jj-page-scroll"><Pic src={src} /></div>
        <div className="jj-page-menu"><Pic src={src} /></div>
    </div>
);

/** How far a page can scroll before its last screen. */
const reach = (el?: HTMLElement) => (el ? -(el.offsetHeight - (el.parentElement?.clientHeight ?? 0)) : 0);

/* ---- The opening: both reports, on a desktop and a phone ---- */

export function Hero() {
    const build = ({ tl, $ }: Kit) => {
        const windows = (name: string) => [...$(`${name}-window`), ...$(`${name}-m-window`)];
        const pass = (name: string, first: boolean) => {
            const start = first ? 0.1 : '>-0.2';
            tl.fromTo(windows(name), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14 }, start);
            if (first) tl.addLabel('rest');
            tl.to($(name), { y: () => reach($(name)[0]) * 0.85, duration: 9, ease: 'sine.inOut' }, '>0.5')
                .to($(`${name}-m`), { y: () => reach($(`${name}-m`)[0]) * 0.6, duration: 9, ease: 'sine.inOut' }, '<0.15')
                .to(windows(name), { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' }, '>0.6');
        };
        tl.set([...windows('health'), ...windows('inclusion')], { autoAlpha: 0 });
        pass('health', true);
        pass('inclusion', false);
    };
    return (
        <Stage label="My wireframes for both reports, on a desktop and on a phone. The Health for Humanity Report scrolls from top to bottom, then the Diversity, Equity and Inclusion Impact Review does the same." size={[1200, 760]} phoneSize={[400, 480]} build={build} className="jj-open">
            <Page src="health" k="health" className="is-desk" />
            <Page src="health-m" k="health-m" className="is-phone-view" />
            <Page src="inclusion" k="inclusion" className="is-desk is-inclusion" />
            <Page src="inclusion-m" k="inclusion-m" className="is-phone-view is-inclusion" />
        </Stage>
    );
}

/* ---- Six readers, one report ---- */

const READERS: [who: string, asks: string, tab: number, page: string][] = [
    ['Investors', 'How is J&J really doing?', 5, 'ESG Performance Data'],
    ['Policymakers', 'How does it compare on climate?', 3, 'Climate Change'],
    ['Nonprofits', 'Do we care about the same things?', 1, 'Advancing Public Health'],
    ['Ranking bodies', 'Where’s the data to score it?', 5, 'Reporting Standards & Indices'],
    ['Future employees', 'What does it stand for?', 2, 'Diversity, Equity & Inclusion'],
    ['Press and academics', 'What happened this year?', 0, 'Year in Brief'],
];
const TABS = ['Our Approach', 'Global Health Equity', 'Our Employees', 'Environmental Health', 'Accountability & Innovation', 'Reporting Hub'];

export function Crowd() {
    const build = ({ tl, $ }: Kit) => {
        tl.fromTo($('report'), { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, 0.1)
            .fromTo($('reader'), { autoAlpha: 0, y: 18, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.75 }, 0.7)
            // Every question lands on the same report.
            .fromTo($('report'), { rotate: 0 }, { rotate: 1.6, duration: 0.09, repeat: 5, yoyo: true, ease: 'sine.inOut' }, '+=0.2')
            .addLabel('rest').to({}, { duration: 3.4 })
            .to([...$('reader'), ...$('report')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="One report, with six kinds of readers around it. Investors ask how J&J is really doing. Policymakers ask how it compares on climate. Nonprofits ask whether they care about the same things. Ranking bodies want data to score. Future employees ask what it stands for. Press and academics ask what happened this year." size={[1000, 540]} phoneSize={[400, 640]} build={build} say={JNJ_MOMENTS.readers} className="jj-crowd">
            <div data-k="report" className="jj-report"><Pic src="health" /></div>
            {READERS.map(([who, asks], i) => (
                <div key={who} data-k="reader" className={`st-card jj-reader r-${i}`}><small>{who}</small><p>“{asks}”</p></div>
            ))}
        </Stage>
    );
}

/* ---- Last year's reporting hub ---- */

const HUB = ['About this Report', 'ESG Summary', 'Performance Data', 'Independent Assurance Statements', 'GRI Content Index', 'GRI Culture of Health for Business Framework', 'SASB Index', 'TCFD', 'UNGC Communication on Progress', 'CDP Climate Change 2020', 'CDP Water Security 2020', 'Health for Humanity 2020 Goals Progress Scorecard'];

export function OldHub() {
    const build = ({ tl, $, at }: Kit) => {
        const row = (i: number) => at('link', 0.7, 0.6, i);
        const shift = -250;
        tl.set($('list'), { y: 0 }).set($('thumb'), { y: 0 }).set($('link'), { backgroundColor: 'rgba(48,48,255,0)' })
            .fromTo([...$('ask'), ...$('hub')], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.25 }, 0.1)
            .set($('cursor'), { x: 380, y: 640, autoAlpha: 0 }, 0)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 1.2);
        for (const i of [1, 3, 5]) tl.to($('cursor'), { ...row(i), duration: 0.7, ease: 'power2.inOut' }, '>0.15');
        tl.to($('list'), { y: shift, duration: 2.4, ease: 'sine.inOut' }, '>0.2')
            .to($('thumb'), { y: 128, duration: 2.4, ease: 'sine.inOut' }, '<')
            .to($('cursor'), { x: row(9).x, y: row(9).y + shift, duration: 0.8, ease: 'power2.inOut' }, '>0.2')
            .to($('link')[9], { backgroundColor: 'rgba(48,48,255,0.12)', duration: 0.2 })
            .addLabel('rest').to({}, { duration: 2.4 })
            .to([...$('ask'), ...$('hub'), ...$('cursor')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Someone looking for climate data in the 2020 report opens a small panel with a long list of links, like GRI Content Index and TCFD. They read down the list and scroll before they find CDP Climate Change 2020." size={[560, 600]} build={build}>
            <div data-k="ask" className="jj-ask"><small>Looking for</small><p>“Something on climate”</p></div>
            <div data-k="hub" className="st-card jj-hub">
                <b className="jj-hub-top">Download the 2020 Report</b>
                <p className="jj-hub-tabs"><b>REPORTING HUB</b><span>REPORT BUILDER</span></p>
                <div className="jj-hub-list"><div data-k="list">{HUB.map((t) => <span key={t} data-k="link">{t}</span>)}</div></div>
                <i className="jj-hub-bar"><i data-k="thumb" /></i>
            </div>
            <Cursor />
        </Stage>
    );
}

/* ---- What other companies did well ---- */

const PEERS: [name: string, img: string, what: string][] = [
    ['Pfizer', 'comp1', 'Four clear areas, like a table of contents'],
    ['Levi Strauss & Co.', 'comp3', 'Few words, so you keep moving'],
    ['Apple', 'comp4', 'Real employees telling the story'],
    ['Novartis', 'comp5', 'Key numbers you can compare year over year'],
    ['Google', 'comp8', 'Five insights that turn numbers into impact'],
];

export function Peers() {
    const build = ({ tl, $ }: Kit) => {
        const [shots, lines] = [$('shot'), $('line')];
        tl.set([...shots, ...lines], { autoAlpha: 0 });
        shots.forEach((shot, i) => {
            tl.fromTo(shot, { autoAlpha: 0, x: 40, rotate: 1.5 }, { autoAlpha: 1, x: 0, rotate: 0, duration: 0.55 }, i ? '>-0.25' : 0.1)
                .fromTo(lines[i], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35 }, '<0.2');
            if (i === 0) tl.addLabel('rest');
            tl.to(shot, { autoAlpha: 0, x: -40, duration: 0.4, ease: 'power2.in' }, '>1.9').to(lines[i], { autoAlpha: 0, duration: 0.25 }, '<');
        });
    };
    return (
        <Stage label={`Five of the 15 company reports I studied, and what each did well. ${PEERS.map(([n, , w]) => `${n}: ${w}.`).join(' ')}`} size={[430, 430]} build={build}>
            {PEERS.map(([name, img, what]) => (
                <div key={name}>
                    <div data-k="shot" className={`jj-shot is-${img}`} style={{ backgroundImage: `url(${IMG}/${img}.webp)` }} />
                    <p data-k="line" className="jj-line"><b>{name}</b>{what}</p>
                </div>
            ))}
        </Stage>
    );
}

/* ---- Two menus, and the one people picked ---- */

const MENU_A = ['Our Approach', 'Defeating COVID-19', 'Better Health for All', 'Responsible Business Practices', 'Reporting Hub'];
const MENU_B = ['Our Approach', 'Global Health Equity', 'Our People', 'Environmental Health', 'Responsible Business Practices', 'Reporting Hub'];

export function Vote() {
    const build = ({ tl, $, at, phone }: Kit) => {
        const [from, to] = [at('covid', 0, 0), at('spot', 0, 0)];
        tl.set($('chip'), { ...from, autoAlpha: 0 }).set($('spot'), { autoAlpha: 0 }).set($('dot'), { scale: 0, backgroundColor: '#c9c5cd' })
            .set($('open'), { color: '#2b2b32' })
            .fromTo($('a'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, 0.1)
            .fromTo($('b'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, 0.9)
            .fromTo($('drop'), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0 }, 1.9)
            .to($('open'), { color: '#2222c4', duration: 0.2 }, 1.9)
            // COVID-19 moves out of the top level, and in beside everything else J&J works on.
            .to($('chip'), { autoAlpha: 1, duration: 0.2 }, 2.7)
            .to($('chip'), { ...to, duration: 1.1, ease: 'power3.inOut' }, 3.1)
            .to($('spot'), { autoAlpha: 1, duration: 0.2 }, 4.15).to($('chip'), { autoAlpha: 0, duration: 0.2 }, 4.2)
            .fromTo($('votes'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, 5)
            .to($('dot'), { scale: 1, duration: 0.3, stagger: 0.06, ease: 'back.out(2)' }, 5.1)
            .to($('dot').slice(0, 8), { backgroundColor: '#3030ff', duration: 0.2, stagger: 0.13 }, 6.1)
            .addLabel('rest', phone ? 7.6 : 7.6).to({}, { duration: 3.6 }, 7.6)
            .to([...$('a'), ...$('b'), ...$('drop'), ...$('votes')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Version A has five menu items, and one is Defeating COVID-19. In version B, COVID-19 moves into Global Health Equity, beside HIV, TB and Ebola, and all six menu items carry the same weight. Eight of 11 people picked version B." size={[1000, 560]} phoneSize={[400, 700]} build={build} say={JNJ_MOMENTS.vote}>
            <div data-k="a" className="st-card jj-menu is-a"><small>Version A</small><p>{MENU_A.map((t) => <span key={t} data-k={t === 'Defeating COVID-19' ? 'covid' : undefined}>{t}</span>)}</p></div>
            <div data-k="b" className="st-card jj-menu is-b"><small>Version B</small><p>{MENU_B.map((t) => <span key={t} data-k={t === 'Global Health Equity' ? 'open' : undefined}>{t}</span>)}</p></div>
            <div data-k="drop" className="st-card jj-drop"><small>Global Health Equity</small><b>Pandemics & Epidemics</b>
                <p><span data-k="spot" className="is-covid">COVID-19</span>{['HIV', 'TB', 'Ebola', 'NTDs', 'AMR'].map((t) => <span key={t}>{t}</span>)}</p>
            </div>
            <div data-k="votes" className="jj-votes"><p><b>8 of 11</b> picked version B</p><div>{Array.from({ length: 11 }, (_, i) => <i key={i} data-k="dot" />)}</div></div>
            <span data-k="chip" className="jj-chip">COVID-19</span>
        </Stage>
    );
}

/* ---- Where each reader starts ---- */

export function Paths() {
    const build = ({ tl, $ }: Kit) => {
        const [who, tabs, ans] = [$('who'), $('tab'), $('ans')];
        const off = { backgroundColor: 'rgba(255,255,255,0)', color: '#6f6a73' };
        tl.set(ans, { autoAlpha: 0 }).set(who, off).set($('mark'), { autoAlpha: 0 });
        READERS.forEach(([, , tab], i) => {
            const t = 0.3 + i * 2.1;
            tl.to(who[i], { backgroundColor: '#fff', color: '#17151a', duration: 0.25 }, t)
                .to(tabs[tab], { color: '#2222c4', duration: 0.25 }, t + 0.25)
                .to($('mark')[tab], { autoAlpha: 1, duration: 0.25 }, t + 0.25)
                .fromTo(ans[i], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4 }, t + 0.35);
            if (i === 0) tl.addLabel('rest', t + 0.8);
            tl.to(ans[i], { autoAlpha: 0, duration: 0.2 }, t + 1.95)
                .to(who[i], { ...off, duration: 0.2 }, t + 1.95)
                .to(tabs[tab], { color: '#2b2b32', duration: 0.15 }, t + 1.95)
                .to($('mark')[tab], { autoAlpha: 0, duration: 0.15 }, t + 1.95);
        });
    };
    return (
        <Stage label={`Where each reader starts in the new menu. ${READERS.map(([w, , t, p]) => `${w}: ${TABS[t]}, then ${p}.`).join(' ')}`} size={[1000, 480]} phoneSize={[400, 620]} build={build}>
            <div className="st-card jj-bar">{TABS.map((t) => <span key={t} data-k="tab">{t}<i data-k="mark" /></span>)}</div>
            <div className="jj-who">{READERS.map(([w]) => <span key={w} data-k="who">{w}</span>)}</div>
            {READERS.map(([w, asks, tab, page]) => (
                <div key={w} data-k="ans" className="st-card jj-answer"><p>“{asks}”</p><small>{TABS[tab]}</small><b>{page}</b></div>
            ))}
        </Stage>
    );
}

/* ---- Four details from the wireframes ---- */

export function Downloads() {
    const build = ({ tl, $, press }: Kit) => {
        tl.set($('cursor'), { x: 240, y: 560, autoAlpha: 0 }).set($('btn'), { backgroundColor: '#3030ff' }).set($('done'), { autoAlpha: 0 }).set($('get'), { autoAlpha: 1 })
            .fromTo([...$('file')], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.15 }, 0.2)
            .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 1.3);
        press('btn', '>', 2);
        tl.to($('btn')[2], { backgroundColor: '#1d7a4c', duration: 0.2 }).set($('get')[2], { autoAlpha: 0 }, '<').set($('done')[2], { autoAlpha: 1 }, '<')
            .to($('cursor'), { autoAlpha: 0, duration: 0.3 }, '+=0.4')
            .addLabel('rest').to({}, { duration: 2.6 })
            .to($('file'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="Three downloads near the top of the homepage: the full report, the ESG summary, and the ESG performance data. Someone downloads the performance data in one click." size={[520, 480]} build={build}>
            <div className="jj-files">
                {['2021 Health for Humanity Report', 'ESG Summary', 'ESG Performance Data'].map((t) => (
                    <div key={t} data-k="file" className="jj-file"><i /><div><b>{t}</b><span data-k="btn" className="jj-get"><span data-k="get">Download</span><span data-k="done">Downloaded</span></span></div></div>
                ))}
            </div>
            <Cursor />
        </Stage>
    );
}

export function MotionNote() {
    const build = ({ tl, $ }: Kit) => {
        tl.set($('tile'), { autoAlpha: 0, y: 22 })
            .fromTo($('head'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.1)
            .fromTo($('flag'), { autoAlpha: 0, x: -60 }, { autoAlpha: 1, x: 0, duration: 0.5 }, 0.5)
            .to($('tile'), { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.4 }, 1.9)
            .addLabel('rest').to({}, { duration: 2.4 })
            .to([...$('tile'), ...$('flag'), ...$('head')], { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="A green note on the wireframe says: objects in this component fade in one at a time as the user scrolls into this section. Six featured pages then do exactly that." size={[520, 480]} build={build} say={JNJ_MOMENTS.motion}>
            <b data-k="head" className="jj-tiles-head">Headline about the core issues</b>
            <div className="jj-tiles">{Array.from({ length: 6 }, (_, i) => <div key={i} data-k="tile"><svg aria-hidden="true" viewBox="0 0 60 36" fill="#c9c9c9"><circle cx="14" cy="9" r="6" /><path d="M20 36 34 12l14 24z" /><path d="m12 36 9-15 9 15z" fill="#dcdcdc" /></svg><b>Featured Page</b><u>Learn More</u></div>)}</div>
            <p data-k="flag" className="jj-flag">Objects in this component fade in one at a time as user scrolls into this section</p>
        </Stage>
    );
}

export function PhoneMenu() {
    const build = ({ tl, $, at }: Kit) => {
        const spot = at('burger');
        tl.set($('menu'), { clipPath: 'inset(0% 0% 100% 0%)' }).set($('tap'), { x: spot.x - 24, y: spot.y - 24, scale: 0.4, autoAlpha: 0 }).set($('page'), { y: 0 })
            .fromTo($('device'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.1)
            .to($('tap'), { autoAlpha: 1, scale: 1, duration: 0.3 }, 1.6).to($('tap'), { autoAlpha: 0, scale: 1.5, duration: 0.35 })
            .to($('menu'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut' }, '<')
            .addLabel('rest').to({}, { duration: 2.8 })
            .to($('tap'), { autoAlpha: 1, scale: 1, duration: 0.3 }).to($('tap'), { autoAlpha: 0, scale: 1.5, duration: 0.35 })
            .to($('menu'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5, ease: 'power3.inOut' }, '<')
            .to($('page'), { y: -900, duration: 4, ease: 'sine.inOut' }, '>0.2')
            .to($('device'), { autoAlpha: 0, duration: 0.4 }, '>0.5');
    };
    return (
        <Stage label="The phone version of the report. Tapping the menu icon opens the same six sections, with a button to download the full report." size={[520, 480]} build={build}>
            <div data-k="device" className="jj-device">
                <div data-k="page"><Pic src="health-m" /></div>
                <div data-k="menu" className="jj-device-menu"><Pic src="menu-m" /></div>
                <span data-k="burger" className="jj-burger" />
            </div>
            <span data-k="tap" className="jj-tap" />
        </Stage>
    );
}

export function StoriesFirst() {
    const build = ({ tl, $ }: Kit) => {
        const page = $('page')[0];
        const to = (y: number) => -(page.offsetHeight * y);
        tl.set(page, { y: 0 }).fromTo($('window'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.1)
            .to(page, { y: to(0.21), duration: 1.8, ease: 'power2.inOut' }, 1.6)
            .to(page, { y: to(0.53), duration: 2, ease: 'power2.inOut' }, '+=1.4')
            .addLabel('rest').to({}, { duration: 2.4 })
            .to($('window'), { autoAlpha: 0, duration: 0.4 });
    };
    return (
        <Stage label="The wireframe for the Diversity, Equity and Inclusion Impact Review. It scrolls from the opening video, past the year’s highlights, to a wall of stories." size={[520, 480]} build={build}>
            <div data-k="window" className="jj-page is-solo"><div data-k="page" className="jj-page-scroll"><Pic src="inclusion" /></div><div className="jj-page-menu"><Pic src="inclusion" /></div></div>
        </Stage>
    );
}
