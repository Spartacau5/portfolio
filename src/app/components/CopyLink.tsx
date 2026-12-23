'use client';

import { useEffect, useState } from 'react';

/** Copies this page's address, to open it somewhere else. */
export function CopyLink() {
    const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

    useEffect(() => {
        if (state === 'idle') return;
        const t = window.setTimeout(() => setState('idle'), 2500);
        return () => window.clearTimeout(t);
    }, [state]);

    const copy = async () => {
        const url = window.location.origin + window.location.pathname;
        try {
            await navigator.clipboard.writeText(url);
            setState('copied');
        } catch {
            setState('failed');
        }
    };

    return (
        <button type="button" onClick={copy}>
            <span aria-live="polite">{{ idle: 'Copy link', copied: 'Link copied', failed: 'Couldn’t copy. Try the address bar' }[state]}</span>
        </button>
    );
}
