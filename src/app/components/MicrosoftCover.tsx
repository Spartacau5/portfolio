'use client';

import { Cursor, Stage, type Kit } from './story/Stage';

// The More page card: a teacher's day, a gap opens up, and the assistant asks how to spend it.
// Words come from the prototype. The doodles come from our final deck.
const Spark = ({ size = 20 }) => <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="currentColor"><path d="M8.500 2.500 10.200 7.300 15 9l-4.800 1.700L8.500 15.500 6.800 10.700 2 9l4.800-1.700zM15.500 12l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z" /></svg>;
const Line = ({ d }: { d: string }) => <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const CUP = 'M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8.500 3.500c-1 1 1 1.700 0 3M12.500 3.500c-1 1 1 1.700 0 3';
const CHOICES = [
  ['tasks', 'Tasks', 'm4 6.500 1.500 1.500L8 5.500M4 13l1.500 1.500L8 12M12 7h8M12 13.500h8M4.500 19.500h3M12 19.500h8'],
  ['training', 'Training', 'M12 5 2.500 9.500 12 14l9.500-4.500zM6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500'],
  ['rest-pick', 'Rest', CUP],
] as const;

export function MicrosoftCover() {
  const build = ({ tl, $, press }: Kit) => {
    tl.set($('all'), { autoAlpha: 1 }, 0).set($('slot'), { height: 58 }, 0).set([...$('ask'), ...$('break'), ...$('off')], { autoAlpha: 0 }, 0)
      .set($('meeting'), { autoAlpha: 1, x: 0 }, 0).set($('strike'), { scaleX: 0 }, 0).set($('rest-pick'), { backgroundColor: '#f3efff', color: '#4b00e0' }, 0)
      .set($('cursor'), { x: 330, y: 370, autoAlpha: 0, scale: 1 }, 0)
      .fromTo($('doodles'), { x: 0, y: 0, scale: 1.08 }, { x: -14, y: -10, scale: 1.14, duration: 5.6, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 0)
      .fromTo($('panel'), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.1)
      .fromTo($('row'), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.09 }, 0.35)

      // A one-on-one gets cancelled.
      .to($('strike'), { scaleX: 1, duration: 0.35, ease: 'power2.inOut' }, 1.7)
      .to($('off'), { autoAlpha: 1, duration: 0.25 }, 1.85)
      .to($('meeting'), { autoAlpha: 0, x: -24, duration: 0.3, ease: 'power2.in' }, 2.75)

      // The assistant asks what to do with the time.
      .to($('slot'), { height: 188, duration: 0.65, ease: 'back.out(1.2)' }, 3)
      .to($('ask'), { autoAlpha: 1, duration: 0.3 }, 3.1)
      .fromTo($('asked'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.09 }, 3.25)
      .fromTo($('spark'), { rotation: -90, scale: 0.4 }, { rotation: 0, scale: 1, duration: 0.7, ease: 'back.out(2)' }, 3.2)
      .addLabel('rest', 4.4)
      .to($('cursor'), { autoAlpha: 1, duration: 0.2 }, 4.7);
    press('rest-pick', '4.7');
    tl.to($('rest-pick'), { backgroundColor: '#4b00e0', color: '#fff', duration: 0.2 }, 5.55)
      .to($('cursor'), { autoAlpha: 0, duration: 0.25 }, 6.1)

      // Rest it is.
      .to($('ask'), { autoAlpha: 0, duration: 0.25 }, 6.5)
      .to($('slot'), { height: 76, duration: 0.6, ease: 'back.out(1.2)' }, 6.6)
      .fromTo($('break'), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 6.8)
      .fromTo($('cup'), { rotation: -10 }, { rotation: 10, duration: 0.45, repeat: 5, yoyo: true, ease: 'sine.inOut' }, 7)
      .to($('cup'), { rotation: 0, duration: 0.3 }, 9.7)
      .to($('panel'), { y: 40, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 10.7);
  };

  return (
    <Stage
      label="A teacher's day in the Microsoft and Parsons assistant concept. A one-on-one is cancelled, the AI assistant asks how they'd like to spend the time, and they choose to rest."
      size={[400, 400]} build={build} bare className="ms"
    >
      <div data-k="all" className="ms-all">
        <div data-k="doodles" className="ms-doodles" />
        <div className="ms-logos">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/microsoft-full-logo.png" alt="" /><i>×</i><img src="/images/more/parsons-logo.png" alt="" />
        </div>
        <div data-k="panel" className="ms-panel">
          <div className="ms-head"><b>Today</b><span>Weekly schedule</span></div>
          <div data-k="row" className="ms-row"><time>11:00</time><span className="ms-event is-blue"><b>Class 3-A</b><small>Reading group</small></span></div>
          <div data-k="row" className="ms-row">
            <time>12:00</time>
            <div data-k="slot" className="ms-slot">
              <span data-k="meeting" className="ms-event is-pink"><b>1-on-1, Alex Smith<i data-k="strike" /></b><small>12:00 – 12:30</small><em data-k="off">Cancelled</em></span>
              <div data-k="ask" className="ms-ask">
                <span data-k="asked" className="ms-name"><span data-k="spark"><Spark /></span>AI Assistant</span>
                <b data-k="asked">How would you like to spend this time?</b>
                <span className="ms-choices">{CHOICES.map(([k, name, d]) => <span key={k} data-k="asked"><span data-k={k} className="ms-choice"><Line d={d} />{name}</span></span>)}</span>
              </div>
              <span data-k="break" className="ms-event ms-break"><span data-k="cup"><Line d={CUP} /></span><span><b>Rest</b><small>Sometimes you need a break, we get it.</small></span></span>
            </div>
          </div>
          <div data-k="row" className="ms-row"><time>12:30</time><span className="ms-event is-green"><b>Lesson planning</b><small>Core activity</small></span></div>
          <div data-k="row" className="ms-row"><time>1:30</time><span className="ms-event is-blue"><b>Class 3-A</b><small>Wrap-up</small></span></div>
          <div data-k="row" className="ms-row"><time>2:30</time><span className="ms-event is-pink"><b>1-on-1</b><small>2:30 – 3:00</small></span></div>
        </div>
      </div>
      <Cursor />
    </Stage>
  );
}
