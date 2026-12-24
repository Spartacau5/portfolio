'use client';

import '@/app/styles/vaapsi-store.css';
import { Stage, type Kit } from '@/app/components/story/Stage';
import { poppins } from './font';

const IMG = '/images/vaapsi/store';

/** A capture of the store. Sizes are the page's own pixels, so it can be measured before it loads. */
function Shot({ src, w, h, k }: { src: string; w: number; h: number; k?: string }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`${IMG}/${src}.webp`} alt="" width={w} height={h} loading="lazy" data-k={k} />;
}

/** How far a tall capture can scroll inside its window. */
const reach = (el: HTMLElement) => Math.min(0, (el.parentElement?.offsetHeight ?? 0) - el.offsetHeight);

/** Tall page heights. */
const PAGES = {
    home: { h: 2772, label: 'The home page scrolls past Know better, buy better and Good fashion is never in a hurry' },
    shop: { h: 1756, label: 'The shop scrolls through denim pieces hung on green pegs' },
    product: { h: 1386, label: 'The denim jacket page scrolls from the photos to the size, the price and what goes with it' },
    pre: { h: 1866, label: 'The pre-loved page scrolls from Buy and sell among peeps to the pieces in stock' },
} as const;

/** One page of the store, scrolling in a desktop browser. */
export function Site({ page }: { page: keyof typeof PAGES }) {
    const { h, label } = PAGES[page];
    const build = ({ tl, $ }: Kit) => {
        const long = $('long');
        tl.addLabel('rest', 0)
            .fromTo(long, { y: 0 }, { y: (i: number) => reach(long[i]), duration: 6, ease: 'sine.inOut' }, 1.2)
            .to(long, { y: 0, duration: 2.2, ease: 'power2.inOut' }, 8.4)
            .to({}, { duration: 0.6 });
    };
    return (
        <Stage className="vs-site" size={[1200, 768]} phoneSize={[390, 290]} build={build} label={label}>
            <div className="vs-browser"><Shot src={`${page}-d`} w={1440} h={h} k="long" /><span><Shot src="bar-d" w={1440} h={81} /></span></div>
        </Stage>
    );
}

const STEPS = [
    ['Find something', 'Every piece hangs on its own green peg.'],
    ['Pick your size', 'The size guide comes up before the button does.'],
    ['Check your bag', 'One more look before you go to checkout.'],
    ['Choose Now or Wow', 'Wait four to five weeks, and it costs 10% less.'],
    ['Are you sure?', 'The store really asks. You can still say “not yet”.'],
] as const;

/** Buying a denim jacket, start to finish. Taps land on the real buttons, in the page's own pixels. */
export function Flow() {
    const build = ({ tl, $, phone }: Kit) => {
        const steps = $('step');
        const off = phone ? 0 : 0.5;
        const go = (n: number, t: number) => {
            tl.to(steps[n], { opacity: 1, duration: 0.35 }, t);
            if (n) tl.to(steps[n - 1], { opacity: off, duration: phone ? 0.15 : 0.35 }, t - (phone ? 0.12 : 0));
        };
        const tap = (x: number, y: number, t: number) => tl
            .set($('tap'), { x, y }, t)
            .fromTo($('tap'), { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.3, immediateRender: false }, t)
            .to($('tap'), { scale: 0.72, duration: 0.12, ease: 'power1.in' }, t + 0.4)
            .to($('tap'), { scale: 1.5, opacity: 0, duration: 0.3 }, t + 0.52);
        const slide = (name: string, t: number) => tl.to($(name), { x: 0, duration: 0.55, ease: 'power3.out' }, t);
        const scroll = (name: string, y: number, t: number, duration = 1.2) => tl.to($(name), { y: -y, duration, ease: 'power2.inOut' }, t);

        tl.set(steps, { opacity: off }, 0).set(steps[0], { opacity: 1 }, 0)
            .set([...$('product'), ...$('bag'), ...$('pay')], { x: 390 }, 0)
            .set([...$('sized'), ...$('wow'), ...$('sure'), ...$('tap')], { opacity: 0 }, 0)
            .set($('dim'), { opacity: 0 }, 0);

        scroll('racks', 380, 0.8, 1.4);
        tap(104, 450, 2.4);
        slide('product', 3.05);
        go(1, 3.05);
        scroll('sizes', 640, 4.1, 1.4);
        tap(158, 485, 5.7);
        tl.to($('sized'), { opacity: 1, duration: 0.12 }, 6.2);
        tap(195, 642, 6.9);
        slide('bag', 7.55);
        go(2, 7.55);
        tap(198, 712, 9.2);
        slide('pay', 9.85);
        go(3, 9.85);
        scroll('sums', 130, 10.8, 0.9);
        tap(272, 376, 12);
        tl.to($('wow'), { opacity: 1, duration: 0.12 }, 12.5);
        scroll('sums', 440, 13.1, 1.1);
        tl.to($('sure'), { opacity: 1, duration: 0.35, ease: 'power1.out' }, 15.4);
        go(4, 15.4);
        tl.addLabel('rest', 16.4);
        tap(195, 639, 18);
        tl.to($('dim'), { opacity: 1, duration: 0.4 }, 19.2).to(steps[4], { opacity: off, duration: 0.3 }, 19.2);
    };
    return (
        <Stage className={`vs-flow ${poppins.className}`} size={[1200, 768]} phoneSize={[390, 680]} build={build}
            label="Buying a denim jacket on a phone in five steps: find it in the shop, pick size M, check the bag, choose Wow to wait and save 10 percent, and confirm when the store asks, are you sure you want to buy?">
            <ol>{STEPS.map(([title, note], i) => <li key={title} data-k="step"><b>{i + 1}</b><div><strong>{title}</strong><p>{note}</p></div></li>)}</ol>
            <div className="vs-phone"><div>
                <section><Shot src="shop-m" w={390} h={2184} k="racks" /><span><Shot src="bar-m" w={390} h={65} /></span></section>
                <section data-k="product">
                    <div data-k="sizes"><Shot src="step-product" w={390} h={1700} /><Shot src="step-size" w={390} h={1700} k="sized" /></div>
                    <span><Shot src="bar-m" w={390} h={65} /></span>
                </section>
                <section data-k="bag"><Shot src="step-bag" w={390} h={844} /></section>
                <section data-k="pay">
                    <div data-k="sums"><Shot src="step-now" w={390} h={1300} /><Shot src="step-wow" w={390} h={1300} k="wow" /></div>
                    <span><Shot src="bar-m-1" w={390} h={65} /></span>
                </section>
                <section data-k="sure" className="is-clear"><Shot src="step-sure" w={390} h={844} /></section>
                <section data-k="dim" />
                <i data-k="tap" />
            </div></div>
        </Stage>
    );
}
