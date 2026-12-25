'use client';

import { useRef } from 'react';
import { Cursor, Stage, type Kit } from './story/Stage';

// The More page card: Study Buddy's real flow, webcam clip, character and lines, in a cleaner window.
const TASK = 'Finish wireframes';
const MOODS = ['idle', 'session', 'getattention'] as const;
const START = 3.1; // when the session, and the webcam clip, begin
const CLIP = 9.6;
// When the red box shows up in the clip, and when it goes.
const SPOTTED = START - 0.05 + 2.17;
const AWAY = START - 0.05 + 6.13;

export function StudyBuddyCover() {
  const cam = useRef<HTMLVideoElement>(null);

  const build = ({ tl, $, press }: Kit) => {
    // Each mood is a strip of eight frames.
    const mood = (name: (typeof MOODS)[number], from: number, to: number, step: number) => {
      MOODS.forEach((m) => tl.set($(m), { autoAlpha: m === name ? 1 : 0 }, from));
      for (let i = 0, t = from; t < to; i++, t += step) tl.set($(name), { backgroundPositionX: `${((i % 8) / 7) * 100}%` }, t);
    };
    const say = (name: string, from: number, to: number) => tl
      .fromTo($(name), { autoAlpha: 0, scale: 0.7, y: 10 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, from)
      .to($(name), { autoAlpha: 0, scale: 0.92, duration: 0.2, ease: 'power1.in' }, to);
    const state = (from: string, to: string, t: number) => tl
      .to($(from), { autoAlpha: 0, duration: 0.15 }, t).fromTo($(to), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, t + 0.05);

    tl.set($('all'), { autoAlpha: 1 }, 0).set($('session-view'), { autoAlpha: 0 }, 0).set($('setup'), { autoAlpha: 1, y: 0 }, 0)
      .set([...$('phone'), ...$('back'), ...$('alert')], { autoAlpha: 0 }, 0).set($('focused'), { autoAlpha: 1 }, 0)
      .set($('cursor'), { x: 350, y: 300, autoAlpha: 1, scale: 1 }, 0);

    // Say what you're working on, and start.
    mood('idle', 0, START, 0.14);
    tl.set($('typed'), { textContent: '' }, 0).fromTo($('typed'), { textContent: 0 }, { immediateRender: false, textContent: TASK.length, duration: 1.1, ease: 'none', modifiers: { textContent: (n: number) => TASK.slice(0, Math.round(Number(n))) } }, 0.5);
    press('start', '1.6');
    tl.to($('cursor'), { autoAlpha: 0, duration: 0.2 }, 2.85)
      .to($('setup'), { autoAlpha: 0, y: -10, duration: 0.25, ease: 'power1.in' }, 2.85)
      .fromTo($('session-view'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45 }, START);

    // The clip follows the timeline, so it pauses and loops with the rest of the scene.
    const clock = { t: 0 };
    tl.fromTo(clock, { t: 0 }, {
      t: CLIP, duration: CLIP, ease: 'none', immediateRender: false,
      onUpdate: () => {
        const v = cam.current;
        if (!v) return;
        if (Math.abs(v.currentTime - clock.t) > 0.3) v.currentTime = clock.t;
        if (v.paused && !tl.paused() && clock.t < CLIP - 0.3) v.play().catch(() => {});
      },
      onComplete: () => cam.current?.pause(),
    }, START - 0.05)
      .fromTo($('clock'), { textContent: 1499 }, { textContent: 1490, duration: 9, ease: 'none', immediateRender: false, modifiers: { textContent: (n: number) => { const s = Math.ceil(Number(n)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; } } }, START)
      .fromTo($('ring'), { strokeDashoffset: 0 }, { strokeDashoffset: 9, duration: 9, ease: 'none' }, START);
    mood('session', START, SPOTTED + 0.15, 0.17);

    // Phone comes out, and she notices. She moves over to make room for what she says.
    tl.set($('girl'), { x: 108 }, 0).to($('girl'), { x: 0, duration: 0.75, ease: 'power2.inOut' }, SPOTTED + 0.2);
    state('focused', 'phone', SPOTTED);
    tl.to($('alert'), { autoAlpha: 1, duration: 0.2 }, SPOTTED);
    mood('getattention', SPOTTED + 0.15, AWAY + 0.45, 0.12);
    say('nudge', SPOTTED + 0.6, AWAY + 0.15);
    tl.addLabel('rest', SPOTTED + 1.9);

    // Phone goes down, back to work.
    state('phone', 'back', AWAY);
    tl.to($('alert'), { autoAlpha: 0, duration: 0.2 }, AWAY);
    mood('session', AWAY + 0.45, 12.65, 0.17);
    say('praise', AWAY + 0.7, 12.15);
    tl.to($('all'), { autoAlpha: 0, duration: 0.35 }, 12.3);
  };

  return (
    <Stage
      label="Study Buddy during a 25 minute focus session. The webcam notices a phone, and the character jumps up and says: Phone check? No worries, let's get back to it. The phone goes down and the session carries on."
      size={[400, 400]} build={build} bare className="sb"
    >
      <div className="sb-floor" />
      <div data-k="all" className="sb-all">
        <div className="sb-window">
          <div data-k="setup" className="sb-setup">
            <b>What are you working on?</b>
            <span className="sb-field"><span data-k="typed">{TASK}</span><i /></span>
            <span className="sb-times"><span className="is-on">25 min</span><span>45</span><span>60</span><span>90</span></span>
            <span data-k="start" className="sb-start">Start focusing</span>
          </div>
          <div data-k="session-view" className="sb-session">
            <div className="sb-cam">
              <video ref={cam} src="/images/more/covers/buddy-cam.mp4" poster="/images/more/covers/buddy-cam.jpg" muted playsInline preload="auto" aria-hidden="true" />
              <i data-k="alert" />
            </div>
            <div className="sb-side">
              <svg aria-hidden="true" width="118" height="118" viewBox="0 0 118 118" fill="none" strokeWidth="7" strokeLinecap="round">
                <circle cx="59" cy="59" r="53" stroke="#f3e9e0" />
                <circle data-k="ring" cx="59" cy="59" r="53" stroke="#ff9d47" pathLength={100} strokeDasharray="100" transform="rotate(-90 59 59)" />
              </svg>
              <strong data-k="clock">24:54</strong>
              <div className="sb-state">
                <span data-k="focused">Focused</span><span data-k="phone" className="is-phone-out">Phone spotted</span><span data-k="back">Back on it</span>
              </div>
            </div>
          </div>
        </div>
        <div data-k="girl" className="sb-girl">{MOODS.map((m) => <span key={m} data-k={m} style={{ backgroundImage: `url(/images/more/covers/buddy-${m}.webp)` }} />)}</div>
        <p data-k="nudge" className="sb-say">Phone check? No worries, let’s get back to it.</p>
        <p data-k="praise" className="sb-say">Great focus. This is your time.</p>
      </div>
      <Cursor />
    </Stage>
  );
}
