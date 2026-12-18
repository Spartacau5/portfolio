'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import '../present.css';
import './overview.css';

/*
 * /present/overview: the shareable work overview.
 * One scroll container: arrow keys page through it on desktop, plain scroll on a phone.
 * Every claim carries a citation chip that jumps to the slide that proves it.
 */

const IMG = '/images/present/overview';

const PROOF = {
  ekko: [4, 'Ekko'],
  zoominfo: [5, 'ZoomInfo'],
  build: [6, 'How I build'],
  tashvi: [7, 'Tashvi.ai'],
} as const;
type ProofKey = keyof typeof PROOF;

function Cite({ to, label }: { to: ProofKey; label?: string }) {
  const [n, name] = PROOF[to];
  return (
    <a className="ov-cite" href={`#${n}`} data-go={n} aria-label={`${label ?? name}: see the proof on slide ${n}`}>
      <i>{n}</i>
      {label ?? name}
    </a>
  );
}

const BRING: [string, string, ProofKey[]][] = [
  ['Complex data and AI products', 'From search across a huge B2B dataset to tools run by agents.', ['zoominfo', 'ekko']],
  ['Taste I can explain', 'Subtract, don’t decorate. Every cut has a reason.', ['zoominfo']],
  ['Systems, not just screens', 'Reusable parts in code, and a one-off when it’s the right call.', ['build']],
  ['AI in my process, every day', 'Claude Code, Cursor and Figma MCP, from first idea to working build.', ['build']],
  ['Comfortable without a brief', 'I find the problem first, then shape the product around it.', ['ekko']],
  ['Built something of my own', 'Idea to launch in six weeks, with paying customers.', ['tashvi']],
];

const PLUS: [string, string, ProofKey][] = [
  ['I write front-end code', 'React and TypeScript, for clients and for my own product.', 'build'],
  ['I’ve designed for expert users', 'Policy teams, sales teams, and relationship managers at a global bank.', 'ekko'],
  ['I’ve been the founding designer', 'At Tashvi.ai. Today I’m the only designer at my firm.', 'tashvi'],
];

const AGENT = ['Plans the work', 'Specialists do it', 'Checks every claim', 'A person approves'];

const EKKO: [string, string, string, string][] = [
  ['Knowledge', 'See what changed', 'ekko-signals', 'Ekko policy list, with each change tagged by opportunity and status'],
  ['Insight', 'Know what it means for you', 'ekko-insight', 'Ekko policy page: a summary written for the organization, and a timeline'],
  ['Action', 'Respond, with the facts attached', 'ekko-action', 'Ekko campaign builder: policy facts beside the message, with a live preview'],
];

const ROLES: [string, string, string][] = [
  ['Designer', 'Figma', 'I sit with the people doing the work, map the messy middle, and decide what not to build.'],
  ['Engineer', 'React and TypeScript', 'I build the real interface with Claude Code and Cursor, so we test software, not pictures.'],
  ['Product owner', 'Scope, reviews, demos', 'I run client reviews, set the scope, and stay with engineers until it ships.'],
];

const SHIPPED: [string, string][] = [
  ['A global bank', 'Six AI agents behind one conversation for relationship managers. Approved for a 15-person pilot.'],
  ['A fintech company', 'A working proof of concept in two weeks. It won the contract.'],
  ['An enterprise finance team', 'Agents that match invoices to orders, and ask people for answers inside Microsoft Teams.'],
];

const STACK = ['Figma', 'Figma MCP', 'Claude Code', 'Cursor', 'React', 'Next.js', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Framer Motion'];

export default function OverviewDeck() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>('.ov-slide'));
    const total = slides.length;
    const cur = root.querySelector<HTMLElement>('#ov-cur');
    const bar = root.querySelector<HTMLElement>('#ov-bar');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let idx = 0;
    let target = 0;

    document.documentElement.classList.add('pr-presenting');

    const paint = () => {
      if (cur) cur.textContent = String(idx + 1);
      if (bar) bar.style.transform = `scaleX(${(idx + 1) / total})`;
      if (window.location.hash !== `#${idx + 1}`) window.history.replaceState(window.history.state, '', `#${idx + 1}`);
    };
    const go = (i: number, instant = false) => {
      target = Math.max(0, Math.min(total - 1, i));
      slides[target].classList.add('is-seen');
      root.scrollTo({ top: slides[target].offsetTop, behavior: instant || reduce ? 'auto' : 'smooth' });
    };

    const onScroll = () => {
      const mid = root.scrollTop + root.clientHeight / 2;
      let next = 0;
      slides.forEach((s, i) => {
        if (s.offsetTop <= mid) next = i;
      });
      if (next !== idx) {
        idx = next;
        paint();
      }
    };
    // A finger or wheel takes over from the keyboard target.
    const sync = () => {
      target = idx;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const onLink = e.target instanceof HTMLElement && !!e.target.closest('a, button');
      if (onLink && (e.key === ' ' || e.key === 'Enter')) return;
      let next: number | null = null;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) next = target + 1;
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) next = target - 1;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = total - 1;
      if (next === null) return;
      e.preventDefault();
      go(next);
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-go]');
      if (!el) return;
      e.preventDefault();
      go(Number(el.dataset.go) - 1);
    };
    const fromHash = () => parseInt(window.location.hash.slice(1), 10);
    const onHash = () => {
      const h = fromHash();
      if (h >= 1 && h <= total && h - 1 !== idx) go(h - 1);
    };

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('is-seen')),
      { root, threshold: 0.08 }
    );
    slides.forEach((s) => io.observe(s));

    const h = fromHash();
    if (h > 1 && h <= total) go(h - 1, true);
    onScroll();
    paint();

    root.addEventListener('scroll', onScroll, { passive: true });
    root.addEventListener('wheel', sync, { passive: true });
    root.addEventListener('touchmove', sync, { passive: true });
    root.addEventListener('click', onClick);
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      io.disconnect();
      root.removeEventListener('scroll', onScroll);
      root.removeEventListener('wheel', sync);
      root.removeEventListener('touchmove', sync);
      root.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
      document.documentElement.classList.remove('pr-presenting');
    };
  }, []);

  return (
    <div className="pr-root ov-root" ref={rootRef} data-lenis-prevent aria-label="Arpit Ahluwalia, work overview">
      <div className="ov-count" aria-hidden="true">
        <b id="ov-cur">1</b> / 8
      </div>
      <div className="ov-track" aria-hidden="true">
        <div id="ov-bar" />
      </div>

      {/* 1: HELLO */}
      <section className="ov-slide ov-hero">
        <div className="ov-hero-copy">
          <p className="ov-name ov-in">
            <img src="/images/present/face.png" alt="" />
            Arpit Ahluwalia
          </p>
          <h1 className="ov-h1 ov-in">I make complex data easy to trust.</h1>
          <p className="ov-lede ov-in">Senior Product Designer. I research, design, and build in code.</p>
          <div className="ov-cites ov-in">
            <Cite to="ekko" />
            <Cite to="zoominfo" />
            <Cite to="build" label="AI agents" />
            <Cite to="tashvi" />
          </div>
          <dl className="ov-creds ov-in">
            <div>
              <dt>5 years</dt>
              <dd>B2B SaaS</dd>
            </div>
            <div>
              <dt>Parsons</dt>
              <dd>MS, Strategic Design &amp; Management</dd>
            </div>
            <div>
              <dt>Drexel</dt>
              <dd>BS, UX &amp; Interaction Design</dd>
            </div>
          </dl>
        </div>
        <div className="ov-hero-art ov-in">
          <img className="ov-hero-main" src={`${IMG}/ekko-insight.webp`} alt="Ekko: a policy explained for one organization, with its timeline" />
          <img className="ov-hero-front" src={`${IMG}/zi-sources.webp`} alt="ZoomInfo: reasons to reach out, each linked to its source" />
        </div>
      </section>

      {/* 2: WHAT I BRING */}
      <section className="ov-slide ov-bring">
        <h2 className="ov-h2 ov-in">What I bring, with the proof attached.</h2>
        <div className="ov-bring-grid">
          <ul className="ov-rows">
            {BRING.map(([t, d, c]) => (
              <li className="ov-in" key={t}>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
                <span className="ov-cites">
                  {c.map((k) => (
                    <Cite to={k} key={k} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <div className="ov-plus ov-in">
            <h3>And the extras</h3>
            <ul>
              {PLUS.map(([t, d, c]) => (
                <li key={t}>
                  <b>{t}</b>
                  <p>{d}</p>
                  <Cite to={c} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3: PROBLEMS */}
      <section className="ov-slide ov-problems">
        <h2 className="ov-h2 ov-in">Five hard problems I keep coming back to.</h2>
        <div className="ov-bento">
          <article className="ov-card ov-card--trust ov-in">
            <div>
              <h3>Trust you can see</h3>
              <p>Sales reps won’t act on a score alone. So every reason links to its source.</p>
              <Cite to="zoominfo" />
            </div>
            <img src={`${IMG}/zi-sources.webp`} alt="Reasons to engage now, grouped by time, with linked sources" />
          </article>
          <article className="ov-card ov-card--know ov-in">
            <div>
              <h3>Bringing your own knowledge</h3>
              <p>The same news means something different to every team. Ekko reads it through yours.</p>
              <Cite to="ekko" />
            </div>
            <div className="ov-crop" role="img" aria-label="Ekko summary with a For our org view" />
          </article>
          <article className="ov-card ov-in">
            <h3>Agents at work</h3>
            <ol className="ov-agent">
              {AGENT.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
            <p>People see what the agents did, and make the final call.</p>
            <Cite to="build" />
          </article>
          <article className="ov-card ov-in">
            <h3>Understanding real people</h3>
            <p className="ov-big">40+</p>
            <p>customer interviews across Ekko and Arrive, a $1B mobility company.</p>
            <Cite to="ekko" />
          </article>
          <article className="ov-card ov-in">
            <h3>A system that scales</h3>
            <img className="ov-chips" src={`${IMG}/zi-chips.webp`} alt="One quiet chip style, used for every kind of signal" />
            <p>One quiet pattern for many kinds of signals.</p>
            <Cite to="build" />
          </article>
        </div>
      </section>

      {/* 4: EKKO */}
      <section className="ov-slide ov-ekko">
        <div className="ov-split">
          <div>
            <p className="ov-kick ov-in">Ekko, Parsons capstone, 2026</p>
            <h2 className="ov-h2 ov-in">From scattered information to a clear next step.</h2>
          </div>
          <p className="ov-lede ov-in">
            Nonprofits often hear about policy changes too late. Ekko shows what changed, why it matters, and what to do.
          </p>
        </div>
        <ol className="ov-flow">
          {EKKO.map(([k, t, src, alt]) => (
            <li className="ov-in" key={k}>
              <p>
                <em>{k}</em>
                <b>{t}</b>
              </p>
              <img src={`${IMG}/${src}.webp`} alt={alt} />
            </li>
          ))}
        </ol>
        <div className="ov-foot">
          <p className="ov-in">
            <b>17+ interviews</b>
            With nonprofit, policy and advocacy teams, including the Urban Justice Center.
          </p>
          <p className="ov-in">
            <b>One key decision</b>
            “For our org” comes first. The official text is always one click away.
          </p>
          <p className="ov-in">
            <b>My part</b>
            One of two designers on a team of four. Research, design, and a working prototype in React.
          </p>
        </div>
      </section>

      {/* 5: ZOOMINFO */}
      <section className="ov-slide ov-zi">
        <div className="ov-split">
          <div>
            <p className="ov-kick ov-in">ZoomInfo, SalesOS homepage</p>
            <h2 className="ov-h2 ov-in">Subtract, don’t decorate.</h2>
          </div>
          <p className="ov-lede ov-in">
            The old homepage showed everything at once, so people skipped it. I cut it down to one question, asked in plain language.
          </p>
        </div>
        <div className="ov-ba">
          <figure className="ov-in">
            <figcaption>Before</figcaption>
            <img src={`${IMG}/zi-before.webp`} alt="The old SalesOS homepage: three columns of widgets" />
          </figure>
          <figure className="ov-in is-after">
            <figcaption>After</figcaption>
            <img src={`${IMG}/zi-after.webp`} alt="The new SalesOS homepage: one search box with two examples" />
          </figure>
        </div>
        <div className="ov-foot">
          <p className="ov-in">
            <b>13 of 15</b>
            Pilot users preferred the new homepage.
          </p>
          <p className="ov-in">
            <b>Easy to undo</b>
            A switch at the top let anyone go back. When they did, we asked why.
          </p>
          <p className="ov-in">
            <b>Every state designed</b>
            Too few words, too many, no clear answer. The messy middle got the most time.
          </p>
        </div>
      </section>

      {/* 6: HOW I BUILD */}
      <section className="ov-slide ov-build">
        <h2 className="ov-h2 ov-in">I stay with the work from first interview to production.</h2>
        <ol className="ov-roles">
          {ROLES.map(([r, tool, d]) => (
            <li className="ov-in" key={r}>
              <span>{tool}</span>
              <b>{r}</b>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <div className="ov-build-low">
          <div className="ov-in">
            <h3>Recent AI work, for clients</h3>
            <ul className="ov-shipped">
              {SHIPPED.map(([w, d]) => (
                <li key={w}>
                  <b>{w}</b>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <blockquote className="ov-in">
            AI still sounds sure when it shouldn’t. Good design shows people where the answer came from.
          </blockquote>
        </div>
        <ul className="ov-stack ov-in" aria-label="Tools I use">
          {STACK.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      {/* 7: TASHVI */}
      <section className="ov-slide ov-tashvi">
        <div className="ov-tashvi-copy">
          <p className="ov-kick ov-in">Tashvi.ai, co-founder and founding designer</p>
          <h2 className="ov-h2 ov-in">I also built my own.</h2>
          <p className="ov-lede ov-in">An AI design tool for jewelry. Start with a sketch, and see the finished piece in seconds.</p>
          <dl className="ov-stats ov-in">
            <div>
              <dt>6 weeks</dt>
              <dd>idea to launch</dd>
            </div>
            <div>
              <dt>2,400+</dt>
              <dd>users</dd>
            </div>
            <div>
              <dt>22</dt>
              <dd>paying customers in month one</dd>
            </div>
          </dl>
        </div>
        <div className="ov-rings">
          <figure className="ov-in">
            <img src="/images/present/tashvi-sketch.jpg" alt="Pencil sketch of a ring" />
            <figcaption>Sketch</figcaption>
          </figure>
          <figure className="ov-in">
            <img src="/images/present/tashvi-render.jpg" alt="The same ring as a realistic render" />
            <figcaption>Render</figcaption>
          </figure>
          <figure className="ov-in is-wide">
            <img src="/images/present/tashvi-shot.jpg" alt="The Tashvi design studio gallery" />
            <figcaption>The studio</figcaption>
          </figure>
        </div>
      </section>

      {/* 8: CLOSE */}
      <section className="ov-slide ov-close">
        <div>
          <h2 className="ov-h1 ov-in">Let’s build something people can trust.</h2>
          <p className="ov-lede ov-in">
            I’m looking for a small, in-person team in New York where design helps decide what gets built, and ships often.
          </p>
          <ul className="ov-links ov-in">
            <li>
              <a href="mailto:arpit.ahluwalia1@gmail.com">arpit.ahluwalia1@gmail.com</a>
            </li>
            <li>
              <a href="https://arpitahluwalia.com" target="_blank" rel="noreferrer">
                arpitahluwalia.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/arpitahluwalia" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <figure className="ov-in">
          <img src={`${IMG}/billu.webp`} alt="Arpit holding Billu, a grey cat, at the beach" />
          <figcaption>Billu says hi too.</figcaption>
        </figure>
      </section>
    </div>
  );
}
