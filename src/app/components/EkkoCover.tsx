'use client';

import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Stage, type Kit } from './story/Stage';

// The More page card: one piece of news, and what Ekko gives each person on the team because of it.
// The people are Ekko's own role illustrations. Colors, type and numbers come from the live app.
const poppins = localFont({
  src: [
    { path: '../fonts/covers/poppins-400.woff2', weight: '400' },
    { path: '../fonts/covers/poppins-500.woff2', weight: '500' },
    { path: '../fonts/covers/poppins-600.woff2', weight: '600' },
    { path: '../fonts/covers/poppins-700.woff2', weight: '700' },
  ],
  preload: false,
});

const LETTERS = [
  'M0.049.164C5.681.268 11.726.169 17.386.169L17.389 3.86 4.484 3.865 4.487 10.039 15.985 10.036C15.888 10.876 15.926 12.802 15.979 13.655L5.471 13.649 4.487 13.656 4.488 20.2C5.916 20.146 7.656 20.189 9.114 20.189L17.897 20.19C17.852 21.415 17.876 22.665 17.886 23.893 12.035 23.798 5.92 23.887.048 23.889-.057 16.071.041 8.004.049.164Z',
  'M22.466.017C23.877.029 25.287.03 26.698.02 26.743 3.368 26.708 6.81 26.711 10.165 28.59 10.183 31.042 10.32 32.808 9.768 34.248 9.318 35.352 6.671 36.017 5.374 36.936 3.599 37.838 1.815 38.721.022L43.246.024C42.617 1.407 41.864 2.855 41.157 4.206 39.473 7.421 38.795 10.02 35.436 11.828 38.939 13.118 39.658 15.581 41.255 18.689L43.955 23.952C42.58 24.016 40.703 23.963 39.292 23.962 38.563 22.749 36.927 19.627 36.373 18.32 34.206 13.202 31.927 13.913 26.701 13.947 26.74 17.258 26.706 20.642 26.707 23.96L22.469 23.971C22.385 21.164 22.457 17.948 22.457 15.112L22.466.017Z',
  'M47.565 0C48.702.088 50.55.024 51.732.016 51.694 2.87 51.747 5.734 51.726 8.589 51.723 9.113 51.741 9.637 51.699 10.16 53.463 10.187 55.845 10.283 57.552 9.874 59.518 9.402 60.629 6.083 61.542 4.451 62.34 3.025 63.004 1.455 63.817.021L68.307.025 65.779 5.063C64.261 8.083 63.604 10.145 60.485 11.831 63.86 12.949 64.783 15.701 66.333 18.726 67.212 20.439 68.165 22.228 68.997 23.956 67.565 24.001 65.781 23.978 64.343 23.949 63.24 22.173 62.389 19.988 61.344 18.16 60.693 17.021 59.843 14.844 58.437 14.411 56.429 13.793 53.813 13.933 51.705 13.947 51.763 14.961 51.723 16.333 51.722 17.368 51.712 19.566 51.719 21.764 51.743 23.961L47.567 23.97C47.521 21.316 47.563 18.545 47.562 15.878L47.565 0Z',
  'M79.969.056C81.665-.021 83.603.025 85.327.026L94.601.026 100.989.023C103.053.023 104.837-.052 106.885.313 112.186 1.273 114.508 5.579 114.764 10.616 115.134 17.927 112.791 23.541 104.739 23.925 103.952 24.064 102.113 23.968 101.223 23.967L94.197 23.962 84.769 23.967C82.591 23.968 80.467 24.068 78.317 23.759 72.389 22.905 70.13 18.291 69.989 12.745 69.861 7.701 71.119 2.437 76.497.674 77.711.277 78.722.17 79.969.056ZM104.479 19.755C105.313 19.76 106.222 19.596 107.013 19.303 110.439 18.035 110.686 13.978 110.539 10.86 110.455 9.082 110.024 7.091 108.718 5.791 107.034 4.076 104.51 4.229 102.299 4.227L97.779 4.227 81.811 4.227C81.411 4.228 81.011 4.237 80.611 4.253 78.816 4.322 77.177 4.56 75.871 5.964 74.178 7.783 74.123 10.845 74.217 13.187 74.288 14.991 74.741 17.113 76.145 18.36 77.027 19.143 78.092 19.506 79.247 19.662 80.36 19.813 81.59 19.768 82.72 19.765L87.764 19.756 104.479 19.755Z',
];
const Icon = ({ size = 18, width = 1.8, children }: { size?: number; width?: number; children: ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const Sparkles = ({ size = 18 }) => <Icon size={size}><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4M22 4h-4" /><circle cx="4" cy="20" r="2" /></Icon>;

type Who = 'policy' | 'funds' | 'comms' | 'lead';
const TEAM: { who: Who; role: string }[] = [
  { who: 'policy', role: 'Policy' },
  { who: 'funds', role: 'Fundraising' },
  { who: 'comms', role: 'Comms' },
  { who: 'lead', role: 'Leadership' },
];
// Two by two. The scene runs to 424 because cards can be a little taller than square.
const HALF = 212;
const TILE: Record<Who, { x: number; y: number }> = { policy: { x: 0, y: 0 }, funds: { x: 200, y: 0 }, comms: { x: 0, y: HALF }, lead: { x: 200, y: HALF } };
const clip = (who: Who) => `inset(${TILE[who].y}px ${200 - TILE[who].x}px ${HALF - TILE[who].y}px ${TILE[who].x}px)`;
// Where a person stands in their tile, compared with standing alone in the full card.
const small = (who: Who) => ({ x: TILE[who].x - 100, y: TILE[who].y - HALF, scale: 0.74 });

const Person = ({ who, k }: { who: Who; k: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img data-k={k} className="ek-person" src={`/images/more/covers/ekko-${who}.webp`} alt="" />
);

const Shot = ({ who, role, asks, children }: { who: Who; role: string; asks: string; children: ReactNode }) => (
  <div data-k={who} className={`ek-shot is-${who}`}>
    <Person who={who} k={`${who}-person`} />
    <p data-k={`${who}-ask`} className="ek-asks"><span>{role}</span>{asks}</p>
    {children}
  </div>
);

const whole = (n: number) => Math.round(n).toLocaleString('en-US');

export function EkkoCover() {
  const build = ({ tl, $ }: Kit) => {
    const pop = (name: string, t: number, tilt = 0) =>
      tl.fromTo($(name), { autoAlpha: 0, y: 34, scale: 0.86, rotation: tilt * 2.5 }, { autoAlpha: 1, y: 0, scale: 1, rotation: tilt, duration: 0.6, ease: 'back.out(1.6)' }, t);
    const count = (name: string, to: number, format: (n: number) => string, t: number) =>
      tl.fromTo($(name), { textContent: 0 }, { textContent: to, duration: 1, ease: 'power2.out', modifiers: { textContent: (n: number) => format(Number(n)) } }, t);
    const nod = (name: string, t: number, times: number) =>
      tl.to($(name), { rotation: 1.6, duration: 0.55, repeat: times, yoyo: true, ease: 'sine.inOut' }, t);
    const ask = (who: Who, t: number) => tl.fromTo($(`${who}-ask`), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45 }, t);
    // The next person's color sweeps up, and they pop up after it.
    const sweep = (who: Who, t: number) => tl
      .fromTo($(who), { autoAlpha: 1, clipPath: 'inset(424px 0px 0px 0px)' }, { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.6, ease: 'power3.inOut', immediateRender: false }, t)
      .fromTo($(`${who}-person`), { x: 0, y: 250, scale: 1 }, { y: 0, duration: 0.65, ease: 'back.out(1.25)', immediateRender: false }, t + 0.12);

    tl.set([...$('policy'), ...$('funds'), ...$('comms')], { autoAlpha: 0 }, 0)

      // The team.
      .fromTo($('logo'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'back.out(1.8)' }, 0.15)
      .to($('member'), { scaleY: 1.06, duration: 0.24, stagger: 0.1, ease: 'power2.out', repeat: 1, yoyo: true }, 0.7)
      .addLabel('rest', 1.6)
      .to($('logo'), { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: 'power2.in' }, 2.5)

      // Policy: their tile grows to fill the card.
      .fromTo($('policy'), { autoAlpha: 1, clipPath: clip('policy') }, { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.75, ease: 'power3.inOut', immediateRender: false }, 2.75)
      .fromTo($('policy-person'), small('policy'), { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'power3.inOut', immediateRender: false }, 2.75);
    ask('policy', 3.3);
    pop('bill', 3.6);
    count('people', 85000, whole, 3.8);
    tl.fromTo($('dot'), { scale: 0 }, { scale: 1, duration: 0.3, stagger: { each: 0.025, from: 'start' }, ease: 'back.out(2)' }, 3.85);
    pop('vote', 4.5, -4);
    nod('policy-person', 3.7, 3);

    // Fundraising.
    sweep('funds', 6.1);
    ask('funds', 6.6);
    pop('grant', 6.85);
    tl.fromTo($('bar'), { scaleY: 0 }, { scaleY: 1, duration: 0.55, stagger: 0.08, ease: 'back.out(1.5)' }, 7.05);
    pop('gift', 7.75, 4);
    nod('funds-person', 7.1, 3);

    // Communications.
    sweep('comms', 9.4);
    ask('comms', 9.9);
    pop('post', 10.15);
    tl.fromTo($('photo'), { scale: 1.25 }, { scale: 1.03, duration: 2.6, ease: 'power2.out' }, 10.15);
    pop('reach', 11, -4);
    count('views', 142, (n) => `${Math.round(n)}K`, 11.1);
    tl.fromTo($('trend'), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 11.2);
    nod('comms-person', 10.4, 3);

    // Back to the team, which is where the loop starts again.
    tl.to([...$('comms-ask'), ...$('post'), ...$('reach')], { autoAlpha: 0, duration: 0.25, ease: 'power1.in' }, 12.8)
      .set([...$('policy'), ...$('funds')], { autoAlpha: 0 }, 12.8)
      .to($('comms'), { clipPath: clip('comms'), duration: 0.75, ease: 'power3.inOut' }, 12.95)
      .to($('comms-person'), { ...small('comms'), rotation: 0, duration: 0.75, ease: 'power3.inOut' }, 12.95)
      .to({}, { duration: 0.15 });
  };

  return (
    <Stage
      label="Ekko, an AI copilot for nonprofits. One new bill, the NYC Food Expansion Act, becomes something useful for each person: policy sees 85,000 more residents are eligible, fundraising sees 200 to 400 thousand dollars a year in new funding, and communications gets a post to share."
      size={[400, 400]} build={build} bare className={`ek ${poppins.className}`}
    >
      <div className="ek-team">
        {TEAM.map(({ who, role }) => (
          <div key={who} className={`ek-tile is-${who}`}><span>{role}</span><Person who={who} k="member" /></div>
        ))}
      </div>

      <Shot who="policy" role="Policy" asks="What does this bill change?">
        <div data-k="bill" className="ek-widget ek-bill">
          <span className="ek-title"><Sparkles size={15} />NYC Food Expansion Act</span>
          <strong data-k="people">85,000</strong><span>more residents eligible</span>
          <i className="ek-dots">{Array.from({ length: 24 }, (_, i) => <i key={i} data-k="dot" className={i > 13 ? 'is-new' : ''} />)}</i>
        </div>
        <div data-k="vote" className="ek-widget ek-vote"><b>Jun</b><strong>10</strong><span>Council vote</span></div>
      </Shot>

      <Shot who="funds" role="Fundraising" asks="Where’s our next funding?">
        <div data-k="grant" className="ek-widget ek-grant">
          <span className="ek-title"><Sparkles size={15} />New funding potential</span>
          <strong>$200–400K</strong><span>a year in city funding</span>
          <i className="ek-bars">{[16, 22, 20, 30, 39, 52].map((h, i) => <i key={i} data-k="bar" style={{ height: h }} />)}</i>
        </div>
        <div data-k="gift" className="ek-widget ek-gift"><i>$</i><span><b>$2,500 gift</b>Maya Patel</span></div>
      </Shot>

      <Shot who="comms" role="Communications" asks="What should we post?">
        <div data-k="post" className="ek-widget ek-post">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-k="photo" src="/images/more/covers/ekko-bridge.webp" alt="" />
          <span>Vote · June 10</span>
          <p>Your zip code shouldn’t decide if you eat tonight.</p>
        </div>
        <div data-k="reach" className="ek-widget ek-reach">
          <span>Total reach</span><strong data-k="views">142K</strong>
          <svg aria-hidden="true" width="80" height="23" viewBox="0 0 104 30" fill="none"><path data-k="trend" d="M3 26C14 25 18 19 30 18S48 14 58 12 78 6 101 4" stroke="#02066f" strokeWidth="3" strokeLinecap="round" pathLength={100} strokeDasharray="100" /></svg>
        </div>
      </Shot>

      <div className="ek-middle"><div data-k="logo" className="ek-logo">
        <svg aria-hidden="true" width="100" height="21" viewBox="0 0 115 24" fill="#2000b1">{LETTERS.map((d) => <path key={d.slice(0, 9)} d={d} fillRule="evenodd" />)}</svg>
        <span>Turn noise to action</span>
      </div></div>
    </Stage>
  );
}
