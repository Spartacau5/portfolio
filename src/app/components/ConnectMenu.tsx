'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CONNECT_WIDTH, SITE_LINES } from '../lib/buddyLines';
import { ContactRows } from './ContactRows';

/** Connect, top right: opens a small panel with email and LinkedIn. */
export function ConnectMenu({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { onOpenChange(open); }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="site-connect"
      onBlur={(e) => {
        // Tabbing past the last item closes it. Clicks on empty space have no relatedTarget.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className="site-nav__mono site-nav__contact"
        aria-expanded={open}
        aria-controls="site-connect-panel"
        // His line would sit on top of the panel, so he only speaks while it's closed.
        data-buddy={open ? undefined : SITE_LINES.connect}
        data-buddy-width={CONNECT_WIDTH}
        onClick={() => setOpen((was) => !was)}
      >
        <span className="diamond" aria-hidden="true">✦</span>
        <span className="label">Connect</span>
      </button>
      <div id="site-connect-panel" className={`site-connect__panel${open ? ' is-open' : ''}`}>
        <ContactRows />
      </div>
    </div>
  );
}
