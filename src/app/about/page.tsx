'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';
import { useDragScroll } from '../hooks/useDragScroll';
import { SHOW_TASHVI } from '../lib/flags';
import { ABOUT_LINES, GALLERY_LINES, RECOMMENDATION_MORE } from '../lib/buddyLines';

// V4 About — flat full-width layout from Figma (node 619-20021).
// Persona tabs swap the header line with a smooth animation.

// Link with a ↗ arrow and an underline that wipes in left→right on hover (v1 style)
function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={`ab-link ${className}`.trim()} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <svg className="ab-link-arrow" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M3.5 2.5H9.5V8.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

const TABS: { key: string; label: string; header: ReactNode }[] = [
  {
    key: 'all',
    label: 'For All',
    header: 'I’m a product designer who cares about building beautiful, useful products that people can trust.',
  },
  {
    key: 'recruiters',
    label: 'Recruiters',
    header: (
      <>
        I’m a product designer with 5 years of experience, specializing in enterprise AI and B2B SaaS. I turn complex
        workflows into AI products people can trust.
        <span className="ab-title-break">Looking for a full-time role with real ownership, a fast pace, and a team I can sit with.</span>
      </>
    ),
  },
  {
    key: 'design-leads',
    label: 'Design Leads',
    header: (
      <>
        I care about craft, from first sketch to working prototype. I thrive in ambiguity, build strong partnerships across
        teams, and mentor early-career designers through <ExtLink href="https://growth.aigany.org/amp/">AIGA NY</ExtLink>.
      </>
    ),
  },
  {
    key: 'fellow-designers',
    label: 'Designers',
    header:
      'I’m a systems thinker with a high bar for quality. I’ll collaborate with you, learn from you, and help make something we’re proud of.',
  },
  {
    key: 'product-managers',
    label: 'Product Managers',
    header:
      'I wear the product hat too. I interview users, shape requirements, help decide what’s worth building, and pitch the work to customers.',
  },
  {
    key: 'engineers',
    label: 'Engineers',
    header: (
      <>
        I design in code, prototype in React, and speak your language. I built <span style={{ whiteSpace: 'nowrap' }}>(<ExtLink href="https://arpitahluwalia.com">this.site</ExtLink>)</span> from
        scratch{SHOW_TASHVI && <> + (<ExtLink href="https://tashvi.ai">this.one</ExtLink>)</>} &amp;&amp; <span style={{ whiteSpace: 'nowrap' }}>(<ExtLink href="https://www.unstableml.com">this.too</ExtLink>).</span>
      </>
    ),
  },
];

const COMPACT_HEADER_TABS = new Set(['all', 'recruiters', 'design-leads']);

// What drives me: curiosity, stepping up, giving back. Personal on purpose; the work is told elsewhere.
const INTRO = [
  {
    lead: 'I keep branching out creatively.',
    body: 'It started when my mom gave me a camera. I learned graphic design to edit the photos I took, motion to bring my graphics to life, and music production to give my videos sound. Each step logically led to the next, and eventually to UX design. That’s also why I learned to code: so my designs could actually work.',
  },
  {
    lead: 'I step up when there’s a need.',
    body: 'In high school, I joined the drama club as an actor, but we had no writer. I’d never written a play, so I stepped up and wrote one. It won us an award at our first competition. I still work that way: if there’s a gap, I learn what it takes to fill it.',
  },
  {
    lead: 'I make time to give back.',
    body: 'Seva, or selfless service, is a big part of my Sikh faith. During COVID, I co-founded a nonprofit to help people in need in Pottstown, Pennsylvania, with food and clothing drives. Six years later, we still serve 200+ hot meals every month. I also mentor early-career designers, because good mentors did the same for me.',
  },
];

// Each row can link out to the org and give Arpit's hover buddy a line.
type Row = { year: string; org: string; role: string; url?: string; buddy?: string };

const EXPERIENCE: Row[] = [
  { year: '2026 – Now', org: 'Nuaav', role: 'Product Designer (Contract)', url: 'https://www.nuaav.com', buddy: ABOUT_LINES.nuaav },
  { year: '2026 – Now', org: 'Vaapsi', role: 'Founding Product Designer', url: 'https://vaapsi-plum.vercel.app', buddy: ABOUT_LINES.vaapsi },
  { year: '2025 – 2026', org: 'Tashvi.ai', role: 'Co-founder & Design Lead', url: 'https://tashvi.ai', buddy: ABOUT_LINES.tashvi },
  { year: '2025', org: 'Arrive', role: 'UX Researcher (Contract)', url: 'https://www.arrive.com', buddy: ABOUT_LINES.arrive },
  { year: '2022 – 2024', org: 'ZoomInfo', role: 'UX/UI Designer III', url: 'https://www.zoominfo.com', buddy: ABOUT_LINES.zoominfo },
  { year: '2021 – 2022', org: 'Johnson & Johnson', role: 'UX Designer (Contract)', url: 'https://www.jnj.com', buddy: ABOUT_LINES.jnj },
  // hypex.io no longer resolves, so this points at the case study instead
  { year: '2021', org: 'HypeX', role: 'UI Designer', url: '/work/hypex', buddy: ABOUT_LINES.hypex },
].filter((r) => SHOW_TASHVI || r.org !== 'Tashvi.ai');
const LEADERSHIP: Row[] = [
  { year: '2026 – Now', org: 'AIGA NY', role: 'Mentor', url: 'https://growth.aigany.org/amp/', buddy: ABOUT_LINES.aiga },
  { year: '2026', org: 'HackAI @ UTAustin', role: 'Judge', buddy: ABOUT_LINES.hackai },
  { year: '2025 – 2026', org: 'Figma', role: 'Campus Leader', url: 'https://www.figma.com/education/', buddy: ABOUT_LINES.figma },
  { year: '2019 – 2021', org: 'TEDxDrexelU', role: 'Vice-President', buddy: ABOUT_LINES.tedx },
];
const COMMUNITY: Row[] = [
  { year: '2020 – Now', org: 'PrabhKiSeva', role: 'Co-Founder', url: 'https://www.prabhkiseva.org/', buddy: ABOUT_LINES.prabhkiseva },
  { year: '2025', org: 'ArtMate', role: 'Co-Founder', buddy: ABOUT_LINES.artmate },
];
const AWARDS: Row[] = [
  {
    year: '2025',
    org: 'FigBuild',
    role: 'Parsons winner, top 10 of 250+ teams',
    url: 'https://www.linkedin.com/posts/arpitahluwalia_figbuild-dreamscape-coherence-activity-7322781517967933440-gzva',
    buddy: ABOUT_LINES.figbuild,
  },
  { year: '2025', org: 'IDEO: AI x Design Thinking', role: 'Certificate', url: 'https://www.ideou.com/', buddy: ABOUT_LINES.ideo },
];

const LISTS: [string, Row[]][] = [
  ['Experience', EXPERIENCE],
  ['Leadership', LEADERSHIP],
  ['Community', COMMUNITY],
  ['Awards & Certifications', AWARDS],
];

// Testimonials — split into two columns as in the Figma. Each quote can carry
// the rest of the LinkedIn recommendation (`more`) and the recommender's
// headshot (`photo`, in /public/images/buddy/people/): hovering the quote pops
// in their face instead of Arpit's, saying the part that isn't shown.
type Testimonial = {
  name: string;
  role: string;
  /** where they worked with Arpit, not necessarily where they are now */
  company: string;
  url?: string;
  body: string;
  more?: string;
  photo?: string;
  /** how they know Arpit, shown right-aligned in the bubble */
  relation?: string;
  /** backing color behind their cutout, one per person (Arpit's is peach) */
  color?: string;
  /** kept in the data but not rendered */
  hidden?: boolean;
};
// Rows read left → right: Amir | Or, Emily | Kieran, Kevin | Jeremy.
const QUOTES_LEFT: Testimonial[] = [
  {
    name: 'Or Mendels',
    company: 'ZoomInfo',
    role: 'Director of Product Design',
    url: 'https://www.linkedin.com/in/or-mendels-2b841672/',
    more: RECOMMENDATION_MORE.or,
    relation: 'Our design director at ZoomInfo',
    color: '#A8D8B0',
    photo: '/images/buddy/people/or-mendels.png',
    body: '“A standout team member who handles end-to-end processes seamlessly — from user research to detailed design. Truly a pleasure to collaborate with.”',
  },
  {
    name: 'Kieran Evans',
    company: 'Craft',
    role: 'Sr. Director of Design',
    url: 'https://www.linkedin.com/in/kieranevans/',
    // From his #feelgood shoutout in Craft's Slack (Jul 2025), not LinkedIn
    more: RECOMMENDATION_MORE.kieran,
    relation: 'Design leadership at Craft',
    color: '#92D6D0',
    photo: '/images/buddy/people/kieran.png',
    body: '“Arpit has been at Craft for all of a week and a half, and has been moving like he’s been here for years.”',
  },
  {
    name: 'Jeremy Agtarap',
    company: 'ZoomInfo',
    role: 'Product Marketing Manager',
    url: 'https://www.linkedin.com/in/jeremy-agtarap-09a09959',
    more: RECOMMENDATION_MORE.jeremy,
    relation: 'Product marketing partner at ZoomInfo',
    color: '#9CC8F0',
    photo: '/images/buddy/people/jeremy-agtarap.png',
    body: '“He made a genuinely complicated SMS process as easy as 1, 2, 3, always keeping the user’s end-to-end journey in mind. Any company would be lucky to have him.”',
  },
  {
    name: 'Vineet Kaushik',
    company: 'ZoomInfo',
    // Hidden for now: without his photo, the empty avatar dilutes the quote.
    hidden: true,
    role: 'Sr. Software Engineer',
    url: 'https://www.linkedin.com/in/vineet-kaushik-4ba166236',
    more: RECOMMENDATION_MORE.vineet,
    relation: 'My favorite developer at ZoomInfo',
    color: '#92D6D0',
    photo: '/images/buddy/people/vineet-kaushik.png',
    body: '“He highlighted UX that greatly enhanced how users interact with what we built. Solid, dependable, and always ready to unblock the team.”',
  },
];
const QUOTES_RIGHT: Testimonial[] = [
  {
    name: 'Amir Kfir',
    company: 'ZoomInfo',
    role: 'UX Team Lead/Manager',
    url: 'https://www.linkedin.com/in/amirkfir',
    more: RECOMMENDATION_MORE.amir,
    relation: 'My manager at ZoomInfo',
    color: '#F4A6A0',
    photo: '/images/buddy/people/amir-kfir.png',
    body: '“His commitment to quality and innovative problem-solving sets him apart. A superb designer with an incredible drive to learn.”',
  },
  {
    name: 'Emily Stuart',
    company: 'Craft',
    role: 'Director of UX Research',
    url: 'https://www.linkedin.com/in/emilylaurenstuart',
    photo: '/images/buddy/people/emily-stuart.png',
    more: RECOMMENDATION_MORE.emily,
    relation: 'My manager at Craft',
    color: '#F5B5D3',
    body: '“He came into a whirlwind of a complicated recruitment with no fear and full commitment. He shows up with great ideas and an entrepreneurial energy that makes him an asset to any team.”',
  },
  {
    name: 'Kevin White',
    company: 'ZoomInfo',
    role: 'Sr. UX Designer',
    url: 'https://www.linkedin.com/in/kevinwhite1000',
    more: RECOMMENDATION_MORE.kevin,
    relation: 'My teammate at ZoomInfo',
    color: '#C9B6F2',
    photo: '/images/buddy/people/kevin-white.png',
    body: '“A remarkable ability to absorb feedback and navigate intricate user journeys. He delivers designs of outstanding quality with remarkable speed and efficiency.”',
  },
];
const GALLERY: { cap: string; img: string; imgMobile?: string; url?: string; pos?: string; buddy?: string }[] = [
  {
    cap: 'Mentoring designers at AIGA NY',
    buddy: GALLERY_LINES.aiga,
    img: '/images/gallery/aiga-mentor.webp',
    imgMobile: '/images/gallery/aiga-mentor-mobile.jpg',
    url: 'https://www.linkedin.com/posts/arpitahluwalia_aiga-aigany-aigamentor-share-7443379510911057920-MwWK/?utm_source=share&utm_medium=member_desktop&rcm=ACoAACTea-cBaGhvJbY2Ie6x3UbeUR0f3p5rW6Q',
  },
  {
    cap: 'Won at Parsons in Figma’s first national hackathon (top 10 of 250+ teams)',
    buddy: GALLERY_LINES.figbuild,
    img: '/images/photos/1745887158804.jpg',
    url: 'https://www.linkedin.com/posts/arpitahluwalia_figbuild-dreamscape-coherence-activity-7322781517967933440-gzva?utm_source=share&utm_medium=member_desktop&rcm=ACoAACTea-cBaGhvJbY2Ie6x3UbeUR0f3p5rW6Q',
    pos: '72% center', // right-of-middle
  },
  {
    cap: 'Curated a community of 1000+ designers at Parsons',
    buddy: GALLERY_LINES.campus,
    img: '/images/gallery/figma-campus-leader.webp',
    url: 'https://www.instagram.com/p/DPK1mpMDal3/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==',
  },
  {
    cap: 'Organize monthly food donation drives since COVID',
    buddy: GALLERY_LINES.prabhkiseva,
    img: '/images/gallery/prabhkiseva.jpg',
    url: 'https://www.prabhkiseva.org/',
    pos: '25% center', // left-of-middle
  },
];

function Rows({ items }: { items: Row[] }) {
  return (
    <div className="ab-rows">
      {items.map((r) => (
        <div
          className="ab-row"
          key={r.year + r.org}
          data-buddy={r.buddy}
          data-buddy-delay={r.buddy ? '250' : undefined}
        >
          <span className="ab-row-year">{r.year}</span>
          <span className="ab-row-org">
            {!r.url ? (
              r.org
            ) : r.url.startsWith('/') ? (
              <a className="ab-link" href={r.url}>{r.org}</a>
            ) : (
              <ExtLink href={r.url}>{r.org}</ExtLink>
            )}
          </span>
          <span className="ab-row-role">{r.role}</span>
        </div>
      ))}
    </div>
  );
}

// Quotes come in a row at a time. The second follows just behind the first instead of
// waiting for its own scroll, so the last one can't be missed at the bottom of a phone.
const EASE = [0.22, 1, 0.36, 1] as const;
const quoteRow = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
const quoteFade = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

function QuoteRow({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="ab-quote-row"
      variants={quoteRow}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: reduce ? 0 : 0.18 }}
    >
      {children}
    </motion.div>
  );
}

function Quote({ name, role, company, url, body, more, photo, relation, color }: Testimonial) {
  const speaks = !!more;
  return (
    <motion.article
      className="ab-quote"
      data-buddy={more}
      data-buddy-avatar={speaks ? photo : undefined}
      data-buddy-who={speaks ? name : undefined}
      data-buddy-meta={speaks ? relation : undefined}
      data-buddy-color={speaks ? color : undefined}
      data-buddy-delay={speaks ? '380' : undefined}
      data-buddy-width={speaks ? '380' : undefined} // recommendations run long: wider, fewer lines
      variants={quoteFade}
    >
      <p className="ab-quote-body">{body}</p>
      <div className="ab-quote-attr">
        {url ? (
          <ExtLink href={url} className="ab-quote-name">{name}</ExtLink>
        ) : (
          <span className="ab-quote-name">{name}</span>
        )}
        <span className="ab-quote-role">{role}, {company}</span>
      </div>
    </motion.article>
  );
}

export default function About() {
  const [active, setActive] = useState('all');
  const [fadeLeft, setFadeLeft] = useState(false);
  const [fadeRight, setFadeRight] = useState(false);
  const tabsRef = useDragScroll<HTMLDivElement>();
  const header = TABS.find((t) => t.key === active)?.header ?? TABS[0].header;

  // When a tab sitting near an edge is clicked, nudge the strip so it AND the
  // next/previous option come fully into view.
  const scrollTabIntoView = useCallback(
    (btn: HTMLElement) => {
      const c = tabsRef.current;
      if (!c) return;
      const cRect = c.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      const edge = 40; // how close to the edge counts as "going out of focus"
      const gap = 20; // breathing room past the revealed neighbour
      let delta = 0;
      if (bRect.right > cRect.right - edge) {
        // Clicked tab is near the right edge → reveal it + the whole next option.
        const next = btn.nextElementSibling as HTMLElement | null;
        const targetRight = next ? next.getBoundingClientRect().right : bRect.right;
        delta = targetRight - cRect.right + gap;
      } else if (bRect.left < cRect.left + edge) {
        // Near the left edge → reveal it + the whole previous option.
        const prev = btn.previousElementSibling as HTMLElement | null;
        const targetLeft = prev ? prev.getBoundingClientRect().left : bRect.left;
        delta = targetLeft - cRect.left - gap;
      }
      if (delta !== 0) c.scrollBy({ left: delta, behavior: 'smooth' });
    },
    [tabsRef]
  );

  const updateTabFades = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setFadeLeft(false);
      setFadeRight(false);
      return;
    }
    setFadeLeft(el.scrollLeft > 4);
    setFadeRight(el.scrollLeft < maxScroll - 4);
  }, [tabsRef]);

  useLayoutEffect(() => {
    const el = tabsRef.current;
    if (!el) return;

    updateTabFades();

    const onScroll = () => updateTabFades();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateTabFades);

    const ro = new ResizeObserver(updateTabFades);
    ro.observe(el);

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateTabFades);
      ro.disconnect();
    };
  }, [tabsRef, updateTabFades]);

  return (
    <main id="main-content" className="min-h-screen bg-gray-50">
      <div className="ab-home">
        {/* Persona tabs — single-line scroll strip with edge fade + drag */}
        <motion.div
          className="ab-tabs-wrap"
          data-fade-left={fadeLeft || undefined}
          data-fade-right={fadeRight || undefined}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.33 }}
        >
          <div
            ref={tabsRef}
            className="ab-tabs"
            role="tablist"
            aria-label="Audience"
          >
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={t.key === active}
                className={`ab-tab${t.key === active ? ' is-active' : ''}`}
                onClick={(e) => {
                  setActive(t.key);
                  scrollTabIntoView(e.currentTarget);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Header + photo — direct grid children so the photo can align to the
            top of the filter regardless of how many rows the tabs wrap to.
            The slot handles the on-load entrance (matching Work/More); the inner
            AnimatePresence handles the quick blur-swap when a tab is picked. */}
        <motion.div
          className="ab-title-slot"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.19 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={active}
              className={`ab-title${COMPACT_HEADER_TABS.has(active) ? ' ab-title--compact' : ''}`}
              data-tab={active}
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              {header}
            </motion.h1>
          </AnimatePresence>
        </motion.div>
        <motion.div
          className="ab-photo-frame"
          data-buddy={ABOUT_LINES.photo}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.19 }}
        >
          <Image
            src="/images/about-hero.png"
            alt="Arpit Ahluwalia"
            width={422}
            height={473}
            className="ab-photo"
            priority
          />
        </motion.div>

        {/* How I work: on desktop it follows the header and photo in on load;
            on smaller screens it waits for the first scroll */}
        <section className="ab-intro">
          {INTRO.map((c, i) => (
            <ScrollReveal key={c.lead} delay={i * 0.06} afterScroll desktopLoadDelay={0.4 + i * 0.06}>
              <p className="ab-intro-lead">{c.lead}</p>
              <p className="ab-intro-body">{c.body}</p>
            </ScrollReveal>
          ))}
        </section>

        {/* One grid, so every list is the same distance from the next */}
        <section className="ab-cols">
          {LISTS.map(([title, items], i) => (
            <ScrollReveal key={title} delay={(i % 2) * 0.06}>
              <h2 className="ab-h2">{title}</h2>
              <Rows items={items} />
            </ScrollReveal>
          ))}
        </section>

        {/* Gallery — each photo fades in as it arrives (on phones they stack into
            one tall column, so fading the whole section waited far too long) */}
        <section className="ab-gallery">
          {GALLERY.map((g, i) => {
            const shots = (
              <>
                <Image
                  src={g.img}
                  alt={g.cap}
                  width={640}
                  height={853}
                  className={`ab-shot${g.imgMobile ? ' ab-shot--desktop' : ''}`}
                  style={g.pos ? { objectPosition: g.pos } : undefined}
                />
                {g.imgMobile && (
                  <Image
                    src={g.imgMobile}
                    alt={g.cap}
                    width={1280}
                    height={800}
                    className="ab-shot ab-shot--mobile"
                  />
                )}
              </>
            );
            return (
              <figure key={g.cap} data-buddy={g.buddy} data-buddy-delay={g.buddy ? '380' : undefined}>
                <ScrollReveal delay={i * 0.06}>
                {g.url ? (
                  <a className="ab-shot-link" href={g.url} target="_blank" rel="noopener noreferrer">
                    {shots}
                  </a>
                ) : (
                  shots
                )}
                <figcaption className="ab-cap">
                  {g.url ? (
                    <a className="ab-link" href={g.url} target="_blank" rel="noopener noreferrer">
                      {g.cap}
                      <svg className="ab-link-arrow" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M3.5 2.5H9.5V8.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ) : (
                    g.cap
                  )}
                </figcaption>
                </ScrollReveal>
              </figure>
            );
          })}
        </section>

        {/* Testimonials — paired by row, so each row's quotes start at the same height */}
        <section className="ab-praise">
          <ScrollReveal>
            <h2 className="ab-h2">From people I’ve worked with</h2>
          </ScrollReveal>
          <div className="ab-quotes">
            {QUOTES_RIGHT.filter((q) => !q.hidden).map((q, i) => {
              const pair = QUOTES_LEFT.filter((x) => !x.hidden)[i];
              return (
                <QuoteRow key={q.name}>
                  <Quote {...q} />
                  {pair && <Quote {...pair} />}
                </QuoteRow>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
