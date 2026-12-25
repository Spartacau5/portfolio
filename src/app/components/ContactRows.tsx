'use client';

import { useEffect, useRef, useState } from 'react';
import '../styles/contact-rows.css';
import { EMAIL, LINKEDIN_URL } from '../lib/contact';
import { analytics } from './GoogleAnalytics';

const COPIED_MS = 2200;

/** Email (click to copy) and LinkedIn. Used by the Connect panel, the phone menu and the end of every story. */
export function ContactRows() {
  // Counts copies, so copying again while it still says "Copied" replays the animation.
  const [copies, setCopies] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = `mailto:${EMAIL}`; // the browser said no, so open a new email instead
      return;
    }
    analytics.trackContact('Copy email');
    setCopies((n) => n + 1);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <div className="ct-rows">
      <button type="button" className={`ct-row${copied ? ' is-copied' : ''}`} onClick={copy} aria-label={`Copy email address: ${EMAIL}`}>
        <svg className="ct-icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.25" y="4" width="15.5" height="12" rx="2.5" />
          <path d="m2.9 5.6 5.6 4.5a2.4 2.4 0 0 0 3 0l5.6-4.5" />
        </svg>
        <span className="ct-words" aria-hidden="true">
          <span className="ct-address">{EMAIL}</span>
          <span className="ct-done">Copied to clipboard</span>
        </span>
        <span className="ct-action" aria-hidden="true">
          <svg className="ct-copy" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path className="ct-copy-back" d="M12.750 6.750V5.500A2.250 2.250 0 0 0 10.500 3.250h-5A2.250 2.250 0 0 0 3.250 5.500v5a2.250 2.250 0 0 0 2.250 2.250h1.250" />
            <rect className="ct-copy-front" x="6.75" y="6.75" width="10" height="10" rx="2.25" />
          </svg>
          <svg key={copies} className="ct-check" viewBox="0 0 20 20" fill="none">
            <circle className="ct-ring" cx="10" cy="10" r="8" />
            <circle className="ct-disc" cx="10" cy="10" r="8" />
            <path className="ct-tick" d="m6.500 10.300 2.400 2.400 4.700-5" pathLength="1" />
          </svg>
        </span>
      </button>
      <a className="ct-row" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" onClick={() => analytics.trackSocialClick('LinkedIn')}>
        <svg className="ct-icon" aria-hidden="true" viewBox="0 0 24 24" fill="#0a66c2">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.850 3.370-1.850 3.601 0 4.267 2.370 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.200 24 24 23.227 24 22.271V1.729C24 .774 23.200 0 22.222 0h.003z" />
        </svg>
        <span className="ct-words">LinkedIn</span>
        <span className="ct-action" aria-hidden="true">
          <svg className="ct-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 14 14 6M7.500 6H14v6.500" />
          </svg>
        </span>
      </a>
      <span className="ct-sr" role="status">{copied ? 'Email address copied' : ''}</span>
    </div>
  );
}
