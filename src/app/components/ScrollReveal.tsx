'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;
const HIDDEN = { opacity: 0, y: 24, filter: 'blur(6px)' };
const SHOWN = { opacity: 1, y: 0, filter: 'blur(0px)' };

export function ScrollReveal({
  children,
  className,
  delay = 0,
  as = 'div',
  afterScroll = false,
  desktopLoadDelay,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'article';
  /** Stay hidden until the visitor scrolls, even if this is already on screen when the page loads. */
  afterScroll?: boolean;
  /** On desktop, ignore scrolling and play with the page's load entrance, this many seconds in. */
  desktopLoadDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.18, margin: '0px 0px -6% 0px' });
  const [scrolled, setScrolled] = useState(!afterScroll);

  const [onLoad, setOnLoad] = useState(false);
  const playsOnLoad = desktopLoadDelay !== undefined;

  useEffect(() => {
    if (playsOnLoad && window.matchMedia('(min-width: 1025px)').matches) setOnLoad(true);
  }, [playsOnLoad]);

  useEffect(() => {
    if (scrolled) return;
    const check = () => { if (window.scrollY > 4) setScrolled(true); };
    check(); // a reload can land part way down the page
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [scrolled]);

  // The server always sends the hidden state, so reduced motion has to clear it
  // too: it goes straight to visible, with no wait and no movement.
  const show = reduce || onLoad || (inView && scrolled);
  const Tag = as === 'article' ? motion.article : motion.div;

  return (
    <Tag
      ref={ref}
      className={className}
      initial={HIDDEN}
      animate={show ? SHOWN : HIDDEN}
      transition={reduce ? { duration: 0 } : { duration: 0.7, delay: onLoad ? desktopLoadDelay : delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
