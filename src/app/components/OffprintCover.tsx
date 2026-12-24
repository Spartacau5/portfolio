'use client';

import type { ReactNode } from 'react';
import { Stage, type Kit } from './story/Stage';

/**
 * The More page card: one chat box, with Offprint's bar sitting on top of it. A few different
 * prompts get typed, and the bar works out what each one is and what it will cost. Then a
 * suggestion slides up from behind it.
 *
 * Every label, level and number is what the extension's own classifier and calculator return,
 * including the letter at which it changes its mind. The suggestions are its own too, shortened.
 */
type Level = 'Low' | 'Medium' | 'High';
type Read = { at: number; task: string; level: Level; wh: number };
const PROMPTS: { text: string; reads: Read[]; tip: string; pauseAt?: number }[] = [
  {
    text: 'Can you write me an essay on climate change? 5000 words', pauseAt: 44,
    tip: 'Ask for an outline first, so you don’t end up rewriting 5000 words.',
    reads: [
      { at: 3, task: 'Quick Q', level: 'Low', wh: 0.267 },
      { at: 18, task: 'Essay', level: 'Medium', wh: 0.55 },
      { at: 54, task: 'Essay', level: 'High', wh: 11.516 },
    ],
  },
  { text: 'What’s the capital of Peru?', tip: 'Try a quick Google search instead. It uses a fraction of the energy.', reads: [{ at: 4, task: 'Quick Q', level: 'Low', wh: 0.2776 }] },
  { text: 'Generate an image of a city run on solar', tip: 'Pick a style first, like photo or flat design. It saves 3 or 4 retries.', reads: [{ at: 17, task: 'Image Gen', level: 'High', wh: 6.3648 }] },
  { text: 'Fix this bug in my checkout code', tip: 'Paste the exact error message, so it’s fixed in one round.', reads: [{ at: 8, task: 'Debug', level: 'Medium', wh: 0.5516 }] },
  { text: 'Make a video of a wave at sunset', tip: 'Storyboard it in text first. Redoing a video costs the most.', reads: [{ at: 12, task: 'Video Gen', level: 'High', wh: 20.5088 }] },
];
/** What it shows before it knows what you're asking for. */
const UNSURE = 0.267;
const CO2_PER_WH = 0.367;

const LEVELS: Level[] = ['Low', 'Medium', 'High'];
const TASKS = Array.from(new Set(PROMPTS.flatMap((p) => p.reads.map((r) => r.task))));
const REST = PROMPTS[0];

const Icon = ({ color, size = 16, children }: { color: string; size?: number; children: ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const wh = (n: number) => n.toFixed(2);
const grams = (n: number) => n.toFixed(n < 1 ? 3 : 2);

export function OffprintCover() {
  const build = ({ tl, $ }: Kit) => {
    // Text is tweened as a property, so the reduced-motion still gets it too.
    const text = (name: string, from: number, to: number, format: (n: number) => string, duration: number, t: number, ease: string) =>
      tl.fromTo($(name), { textContent: from }, { textContent: to, duration, ease, immediateRender: false, modifiers: { textContent: (n: number) => format(Number(n)) } }, t);
    const [levels, tasks, tips] = [$('level'), $('task'), $('tip')];
    const KEY = 0.052;
    let cost = 0;
    let level = 0;
    let t = 0.5;

    const spend = (next: number, at: number, duration = 0.5) => {
      text('wh', cost, next, wh, duration, at, 'power2.out');
      text('co', cost * CO2_PER_WH, next * CO2_PER_WH, grams, duration, at, 'power2.out');
      cost = next;
    };
    const show = (next: number, at: number) => {
      if (next === level) return;
      tl.set(levels, { autoAlpha: 0 }, at).set(levels[next], { autoAlpha: 1 }, at)
        .fromTo(levels[next], { scale: 1.22 }, { scale: 1, duration: 0.4, immediateRender: false }, at);
      level = next;
    };

    tl.set($('all'), { autoAlpha: 1 }, 0).set($('typed'), { textContent: '' }, 0).set(tips, { yPercent: 105, autoAlpha: 1 }, 0)
      .set(tasks, { autoAlpha: 0 }, 0).set(levels, { autoAlpha: 0 }, 0).set(levels[0], { autoAlpha: 1, scale: 1 }, 0);
    // A plain set would turn "0.00" into "0".
    text('wh', 0, 0, wh, 0.001, 0, 'none');
    text('co', 0, 0, grams, 0.001, 0, 'none');

    PROMPTS.forEach((prompt, p) => {
      const write = (n: number) => prompt.text.slice(0, Math.round(n));
      const stop = prompt.pauseAt ?? prompt.text.length;
      const pause = prompt.pauseAt ? 1.5 : 0;
      const when = (letter: number) => t + letter * KEY + (letter > stop ? pause : 0);

      // Type it...
      spend(UNSURE, t, 0.3);
      text('typed', 0, stop, write, stop * KEY, t, 'none');
      if (pause) text('typed', stop, prompt.text.length, write, (prompt.text.length - stop) * KEY * 1.6, when(stop) + pause, 'none');
      // ...and the bar catches on partway through.
      prompt.reads.forEach((read, i) => {
        const at = when(read.at) + (read.at > stop ? 0.25 : 0);
        const known = prompt.reads[i - 1]?.task;
        if (read.task !== known) {
          tl.set(tasks, { autoAlpha: 0 }, at)
            .fromTo(tasks[TASKS.indexOf(read.task)], { autoAlpha: 0, y: 9 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, at);
        }
        show(LEVELS.indexOf(read.level), at);
        spend(read.wh, at);
      });
      t = when(prompt.text.length) + (pause ? 0.4 : 0);

      // Once the cost has settled, the suggestion slides up, stays long enough to read, and tucks away.
      t += 0.75;
      tl.to(tips[p], { yPercent: 0, duration: 0.6 }, t);
      if (p === 0) tl.addLabel('rest', t + 0.7);
      t += 3.3;
      tl.to(tips[p], { yPercent: 105, duration: 0.35, ease: 'power2.in' }, t);
      t += 0.25;

      // Then backspace everything, quickly.
      text('typed', prompt.text.length, 0, write, 0.5, t, 'none');
      tl.set(tasks, { autoAlpha: 0 }, t + 0.3);
      show(0, t + 0.3);
      spend(0, t + 0.15, 0.25);
      t += 0.85;
    });
  };

  return (
    <Stage
      label="Offprint sits on top of an AI chat box and reads each prompt as it is typed. An essay is medium impact, and asking for 5000 words makes it high. It also recognizes a quick question, an image, a bug to fix and a video. For each one it shows the energy and carbon it would use, then suggests a way to use less, like asking for an outline first."
      size={[400, 400]} build={build} bare className="of"
    >
      <div data-k="all" className="of-all">
        <div className="of-tips">
          {PROMPTS.map(({ tip }) => (
            <p key={tip} data-k="tip">
              <Icon color="currentColor" size={20}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.700c.6.500 1 1.200 1 2V17h6v-.300c0-.800.400-1.500 1-2A7 7 0 0 0 12 2Z" /></Icon>
              <span>{tip}</span>
            </p>
          ))}
        </div>
        <div className="of-bar">
          <span className="of-level">{LEVELS.map((l) => <i key={l} data-k="level" className={`is-${l.toLowerCase()}`}>{l}</i>)}</span>
          <span className="of-task">{TASKS.map((name) => <i key={name} data-k="task">{name}</i>)}</span>
          <span className="of-cost"><Icon color="#FACC15"><path d="M13 2 4.5 13.5h6L11 22l8.5-11.5h-6L13 2Z" /></Icon><b><span data-k="wh">11.52</span> Wh</b></span>
          <span className="of-cost"><Icon color="#10B981"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.96c1.4 9.3-1.5 17.04-8.2 17.04Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6" /></Icon><b><span data-k="co">4.23</span>g CO₂</b></span>
        </div>
        <div className="of-chat">
          <p><span data-k="typed">{REST.text}</span><i /></p>
          <div>
            <Icon color="rgb(255 255 255 / 70%)" size={22}><path d="M12 5v14M5 12h14" /></Icon>
            <span className="of-send"><Icon color="#fff" size={20}><path d="M12 19V5M6 11l6-6 6 6" /></Icon></span>
          </div>
        </div>
      </div>
    </Stage>
  );
}
