'use client';

import localFont from 'next/font/local';
import { Stage, type Kit } from './story/Stage';

// The More page card: one real round of the game, start to finish, with the game's own art.
const jersey = localFont({ src: '../fonts/covers/jersey-15.woff2', weight: '400', preload: false });
const ART = '/images/more/covers/bk-';
const ANSWER = 'Winston Bogarde';
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({ x: (i * 67) % 400, spin: ((i * 97) % 540) - 270, drift: ((i * 41) % 90) - 45, late: ((i * 7) % 10) / 14 }));
const COLORS = ['#ffd21f', '#ffffff', '#ff5a3c', '#3fa9ff', '#5ee06a'];

const Art = ({ name, k, className }: { name: string; k?: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img data-k={k} className={className} src={`${ART}${name}.webp`} alt="" draggable={false} />
);

export function BallKnowledgeCover() {
  const build = ({ tl, $ }: Kit) => {
    const cut = (from: string, to: string, t: number) => tl
      .set($('flash'), { autoAlpha: 0.9 }, t).to($('flash'), { autoAlpha: 0, duration: 0.3 }, t + 0.03)
      .set($(from), { autoAlpha: 0 }, t).set($(to), { autoAlpha: 1 }, t);
    const slam = (name: string, t: number) => tl
      .fromTo($(name), { autoAlpha: 0, scale: 2.1, rotation: -9 }, { autoAlpha: 1, scale: 1, rotation: -4, duration: 0.32, ease: 'back.out(1.8)' }, t);
    const shake = (name: string, t: number, by = 7) => tl
      .to($(name), { keyframes: { x: [0, by, -by, by * 0.5, -by * 0.3, 0], y: [0, -by * 0.6, by * 0.6, -by * 0.3, 0, 0] }, duration: 0.4, ease: 'none' }, t);

    tl.set($('typed'), { textContent: '' }, 0).set($('ask'), { autoAlpha: 1 }, 0).set([...$('kick'), ...$('net'), ...$('win'), ...$('flash')], { autoAlpha: 0 }, 0)
      .fromTo($('stands'), { scale: 1.12 }, { scale: 1, duration: 4.7, ease: 'none' }, 0)

      // Kick-off: the logo, then the question.
      .fromTo($('logo'), { autoAlpha: 0, scale: 0.6, y: 20 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }, 0.1)
      .fromTo($('player'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.15)
      .to($('player'), { scaleY: 0.975, scaleX: 1.012, duration: 0.42, repeat: 9, yoyo: true, ease: 'sine.inOut' }, 0.65)
      .to($('logo'), { autoAlpha: 0, y: -60, scale: 0.8, duration: 0.3, ease: 'power2.in' }, 1.45)
      .fromTo($('card'), { autoAlpha: 0, y: -90 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(1.3)' }, 1.65)
      .fromTo($('crest'), { scale: 0 }, { scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(2)' }, 1.95)
      .fromTo($('typed'), { textContent: 0 }, { textContent: ANSWER.length, duration: 1.1, ease: 'none', immediateRender: false, modifiers: { textContent: (n: number) => ANSWER.slice(0, Math.round(Number(n))) } }, 2.6)
      .to($('shoot'), { scale: 1.06, duration: 0.18, ease: 'power2.out' }, 3.85)
      .to($('shoot'), { scale: 0.92, y: 3, duration: 0.1 }, 4.15).to($('shoot'), { scale: 1, y: 0, duration: 0.15 }, 4.28);

    // The rarer the answer, the better the goal. This one earns a bicycle kick.
    cut('ask', 'kick', 4.55);
    tl.fromTo($('air'), { scale: 1.25, x: 20 }, { scale: 1.05, x: -16, duration: 1.8, ease: 'none' }, 4.55)
      .fromTo($('bike'), { rotation: 62, y: 90, x: 14 }, { rotation: 0, y: 0, x: 0, duration: 0.75, ease: 'power2.in' }, 4.6)
      .fromTo($('cross'), { x: -70, y: 40, scale: 0.7, rotation: 0 }, { x: 226, y: 92, scale: 1, rotation: 300, duration: 0.75, ease: 'none' }, 4.6)
      .fromTo($('hit'), { scale: 0, autoAlpha: 1 }, { scale: 1.5, autoAlpha: 0, duration: 0.45, immediateRender: false }, 5.35)
      .to($('cross'), { x: 330, y: -30, scale: 5, rotation: 700, duration: 0.42, ease: 'power2.in' }, 5.5)
      .to($('bike'), { rotation: -14, y: 26, duration: 0.8, ease: 'power1.out' }, 5.5);
    slam('overhead', 5.38);
    shake('kick', 5.36);

    cut('kick', 'net', 6.15);
    tl.fromTo($('ball'), { x: 150, y: 400, scale: 3.4, rotation: 0 }, { x: 300, y: 112, scale: 0.85, rotation: 520, duration: 0.55, ease: 'power1.out' }, 6.15)
      .fromTo($('keeper'), { x: -110, y: 250, rotation: 26 }, { x: 48, y: 128, rotation: 0, duration: 0.6, ease: 'power2.out' }, 6.15)
      .to($('keeper'), { x: 66, y: 260, rotation: 24, duration: 0.75, ease: 'power2.in' }, 6.8)
      .to($('ball'), { y: 300, x: 306, duration: 0.65, ease: 'bounce.out' }, 6.95)
      .to($('goal'), { keyframes: { scale: [1, 1.035, 0.99, 1.01, 1], skewX: [0, 1.6, -1, 0.4, 0] }, duration: 0.6, ease: 'none' }, 6.68);
    slam('goaaal', 6.72);
    shake('net', 6.7, 9);

    cut('net', 'win', 7.95);
    tl.fromTo($('rays'), { rotation: 0 }, { rotation: 60, duration: 4.4, ease: 'none' }, 7.95)
      .fromTo($('slide'), { x: -260 }, { x: 0, duration: 0.65, ease: 'power3.out' }, 7.95)
      .to($('slide'), { y: -5, duration: 0.3, repeat: 9, yoyo: true, ease: 'sine.inOut' }, 8.7);
    slam('golazo', 8.1);
    tl.fromTo($('points'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.14, ease: 'back.out(2)' }, 8.45)
      .fromTo($('bit'), { y: -40, x: 0, rotation: 0 }, { y: 460, x: (i: number) => CONFETTI[i].drift, rotation: (i: number) => CONFETTI[i].spin, duration: 2.4, delay: (i: number) => CONFETTI[i].late, ease: 'none' }, 8)
      .addLabel('rest', 9.6)
      .to($('flash'), { autoAlpha: 1, backgroundColor: '#061a4d', duration: 0.35, ease: 'none' }, 11.6);
  };

  return (
    <Stage
      label="A round of Ball Knowledge. Who has played for both Barcelona and Chelsea? Winston Bogarde. It's the rarest answer, so it's a bicycle kick, a goal, and 72 points."
      size={[400, 400]} build={build} bare className={`bk2 ${jersey.className}`}
    >
      <div data-k="ask" className="bk2-shot">
        <Art name="main" k="stands" className="bk2-bg" />
        <Art name="wait" k="player" className="bk2-player" />
        <Art name="logo" k="logo" className="bk2-logo" />
        <div data-k="card" className="bk2-card">
          <p>Who has played for both?</p>
          <div className="bk2-clubs">
            <span><span data-k="crest"><Art name="barcelona" /></span>Barcelona</span>
            <span><span data-k="crest"><Art name="chelsea" /></span>Chelsea</span>
          </div>
          <div className="bk2-answer"><span data-k="typed">{ANSWER}</span><i /><b data-k="shoot">SHOOT</b></div>
        </div>
      </div>
      <div data-k="kick" className="bk2-shot">
        <Art name="air" k="air" className="bk2-bg" />
        <Art name="bike" k="bike" className="bk2-bike" />
        <span data-k="hit" className="bk2-hit" />
        <Art name="ball" k="cross" className="bk2-ball" />
        <strong data-k="overhead" className="bk2-shout" data-text="OVERHEAD?!">OVERHEAD?!</strong>
      </div>
      <div data-k="net" className="bk2-shot">
        <Art name="net" className="bk2-bg" />
        <Art name="goal" k="goal" className="bk2-bg" />
        <Art name="ball" k="ball" className="bk2-ball" />
        <Art name="keeper" k="keeper" className="bk2-keeper" />
        <strong data-k="goaaal" className="bk2-shout is-big" data-text="GOOOAL!">GOOOAL!</strong>
      </div>
      <div data-k="win" className="bk2-shot">
        <Art name="main" className="bk2-bg is-dim" />
        <i data-k="rays" className="bk2-rays" />
        <Art name="slide" k="slide" className="bk2-slide" />
        <strong data-k="golazo" className="bk2-shout is-top" data-text="GOLAZO">GOLAZO</strong>
        <div className="bk2-points"><b data-k="points">+72</b><span data-k="points">★ Rarest answer!</span></div>
        {CONFETTI.map(({ x }, i) => <i key={i} data-k="bit" className="bk2-bit" style={{ left: x, background: COLORS[i % 5] }} />)}
      </div>
      <div data-k="flash" className="bk2-flash" />
    </Stage>
  );
}
