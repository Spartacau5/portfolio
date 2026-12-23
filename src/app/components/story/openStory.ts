import type { MouseEvent } from 'react';
import gsap from 'gsap';

/**
 * Opens a story from its home card: a copy of the cover grows to fill the screen, the page
 * changes behind it, then the cover settles onto the story's first panel and fades into it.
 * The cover lives on <body>, so it survives the page change. `Story` calls `settleStory`.
 */
const GROW = 0.5;
const SETTLE = 0.75;
const GIVE_UP_MS = 12000; // if the page never arrives, don't leave the screen covered

let cover: HTMLElement | null = null;
let stop = () => {};

const mix = (a: number, b: number, p: number) => a + (b - a) * p;
type Box = { left: number; top: number; width: number; height: number };
const screen = (): Box => ({ left: 0, top: 0, width: document.documentElement.clientWidth, height: window.innerHeight });

/** Show the cover only inside a box part way between `a` and `b`. */
function clip(el: HTMLElement, a: Box, b: Box, p: number) {
    const s = screen();
    const [l, t] = [mix(a.left, b.left, p), mix(a.top, b.top, p)];
    const r = s.width - l - mix(a.width, b.width, p);
    const bottom = s.height - t - mix(a.height, b.height, p);
    el.style.clipPath = `inset(${t}px ${r}px ${bottom}px ${l}px)`;
}

export function openStory(e: MouseEvent<HTMLAnchorElement>, go: () => void) {
    // New tabs and reduced motion keep the plain link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    if (cover) return;

    const card = e.currentTarget;
    const from: Box = card.getBoundingClientRect();
    const to = screen();
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;inset:0 auto auto 0;z-index:80;overflow:hidden;will-change:clip-path,opacity';
    el.style.width = `${to.width}px`;
    el.style.height = '100vh';
    const art = document.createElement('div');
    art.className = 'wg-cover--story';
    art.style.cssText = 'position:absolute;overflow:hidden;will-change:transform';
    Object.assign(art.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, background: card.style.background });
    art.append(...Array.from(card.childNodes, (n) => n.cloneNode(true)));
    el.append(art);
    clip(el, from, to, 0);
    document.body.append(el);
    cover = el;

    const scale = Math.max(to.width / from.width, to.height / from.height) * 1.02;
    const dx = to.width / 2 - (from.left + from.width / 2);
    const dy = to.height / 2 - (from.top + from.height / 2);
    const at = { p: 0 };
    const grow = gsap.timeline({ onComplete: go })
        .to(at, { p: 1, duration: GROW, ease: 'power2.inOut', onUpdate: () => clip(el, from, to, at.p) }, 0)
        .to(art, { x: dx, y: dy, scale, duration: GROW, ease: 'power2.inOut' }, 0)
        .to(Array.from(art.children), { opacity: 0, duration: GROW * 0.5, ease: 'power1.in' }, GROW * 0.4);

    const giveUp = window.setTimeout(() => stop(), GIVE_UP_MS);
    const cancel = () => stop();
    window.addEventListener('popstate', cancel);
    stop = () => {
        grow.kill();
        window.clearTimeout(giveUp);
        window.removeEventListener('popstate', cancel);
        el.remove();
        cover = null;
        stop = () => {};
    };
}

/** The story has mounted. Does nothing if it wasn't opened from a card. */
export function settleStory(story: HTMLElement) {
    const el = cover;
    const panel = story.querySelector<HTMLElement>('.st-main > .st-panel');
    if (!el || el.dataset.settling) return;
    if (!panel) { stop(); return; }
    el.dataset.settling = 'true';
    el.style.pointerEvents = 'none';
    const text = story.querySelectorAll('.st-facts, .st-main > .st-chapter.is-lead');
    gsap.set(text, { opacity: 0, y: 28 });
    // Two frames, so the scroll position and the first panel's size are final.
    requestAnimationFrame(() => requestAnimationFrame(() => {
        const at = { p: 0 };
        gsap.timeline({ onComplete: () => stop() })
            // The panel is measured every frame, so the cover still lands on it if the page scrolls.
            .to(at, { p: 1, duration: SETTLE, ease: 'power2.inOut', onUpdate: () => clip(el, screen(), panel.getBoundingClientRect(), at.p) }, 0)
            .to(el, { opacity: 0, duration: 0.4, ease: 'power1.inOut' }, SETTLE - 0.2);
        gsap.to(text, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: SETTLE * 0.55, clearProps: 'opacity,transform' });
    }));
}
