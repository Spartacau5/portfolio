'use client';

/**
 * A word that Arpit explains when you hover it, so the copy doesn't have to stop for it.
 * With a link it is also a link. On touch, or from the keyboard, the same line opens in a small card.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { HEAD_SRC } from '../HoverBuddy';

export type TermInfo = { say: string; href?: string };

export function Term({ info: { say, href }, children }: { info: TermInfo; children: ReactNode }) {
    const ref = useRef<HTMLElement>(null);
    const [open, setOpen] = useState(false);
    const plain = say.replace(/\*\*/g, '');
    const site = href && new URL(href).hostname.replace('www.', '');

    useEffect(() => {
        if (!open) return;
        const close = () => setOpen(false);
        const outside = (e: Event) => {
            const t = e.target as Element;
            if (!ref.current?.contains(t) && !t.closest('.st-term-card')) close();
        };
        const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
        const from = window.scrollY;
        const scroll = () => { if (Math.abs(window.scrollY - from) > 80) close(); };
        document.addEventListener('pointerdown', outside);
        document.addEventListener('keydown', key);
        window.addEventListener('scroll', scroll, { passive: true });
        return () => {
            document.removeEventListener('pointerdown', outside);
            document.removeEventListener('keydown', key);
            window.removeEventListener('scroll', scroll);
        };
    }, [open]);

    const shared = {
        'data-buddy': say,
        'data-buddy-delay': '140', // so a cursor passing through the paragraph doesn't set him off
        'aria-description': plain,
        onClick: (e: React.MouseEvent) => {
            // No hover here: the first tap explains, and the card carries the link.
            if (!window.matchMedia('(hover: none)').matches) return;
            e.preventDefault();
            setOpen((o) => !o);
        },
        onFocus: (e: React.FocusEvent) => { if (e.currentTarget.matches(':focus-visible') && window.matchMedia('(hover: hover)').matches) setOpen(true); },
        onBlur: () => { if (window.matchMedia('(hover: hover)').matches) setOpen(false); },
    };

    return (
        <>
            {href ? (
                <a ref={ref as React.RefObject<HTMLAnchorElement>} className="st-term is-link" href={href} target="_blank" rel="noreferrer" {...shared}>{children}</a>
            ) : (
                <button ref={ref as React.RefObject<HTMLButtonElement>} type="button" className="st-term" {...shared}>{children}</button>
            )}
            {open && createPortal(
                <div className="st-term-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={HEAD_SRC} alt="" width={44} height={44} />
                    <p>
                        {say.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))}
                        {href && <a href={href} target="_blank" rel="noreferrer">Visit {site}</a>}
                    </p>
                </div>,
                document.body,
            )}
        </>
    );
}
