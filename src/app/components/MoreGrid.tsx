'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import CatAnimation from './CatAnimation';
import { MusicPlayer } from './MusicPlayer';
import { LazyMount } from './LazyMount';
import { analytics } from './GoogleAnalytics';
import { ScrollReveal } from './ScrollReveal';
import { SHOW_TASHVI } from '../lib/flags';
import { BallKnowledgeCover } from './BallKnowledgeCover';
import { StudyBuddyCover } from './StudyBuddyCover';
import { EkkoCover } from './EkkoCover';
import { MicrosoftCover } from './MicrosoftCover';
import { OffprintCover } from './OffprintCover';
import { Hero as VaapsiHero } from '../work/vaapsi/Scenes';
import { openStory } from './story/openStory';
import '../styles/story.css';
import '../styles/vaapsi.css';
import '../styles/covers.css';
import { CARD_LINES, CARD_DELAY_MS, MORE_LINES } from '../lib/buddyLines';

// V4 MORE page. Header + subtext animate in smoothly on entry (rise + blur
// clear), then a mixed 2/3-column grid of experiments, community & play.

const GRAD = {
  offprint: 'linear-gradient(180deg, #BDEBD5 0%, #EAF8F1 100%)',
  vaapsi: '#55702A',
};

const YT_SHORT = 'Iuxt6Z8Trxs';
const YT_CHANNEL = 'https://www.youtube.com/@BrownPostMalone/featured';

const introContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};
const introItem = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// Title (left) + tag (right), subtext below — same layout as the Work cards.
function Meta({ title, sub, tag, buddy }: { title: string; sub: string; tag?: string; buddy?: string }) {
  return (
    <div className="mg-meta" data-buddy={buddy}>
      <div className="mg-meta-row">
        <h3 className="mg-card-title">{title}</h3>
        {tag && <span className="mg-tag">{tag}</span>}
      </div>
      <p className="mg-card-sub">{sub}</p>
    </div>
  );
}

export function MoreGrid() {
  const router = useRouter();
  return (
    <div className="mg-home">
      {/* Animated intro */}
      <motion.header
        className="mg-intro"
        variants={introContainer}
        initial="hidden"
        animate="show"
      >
        <motion.h1 className="mg-title" variants={introItem}>
          I love trying out ideas, just to see where they go.
        </motion.h1>
        <motion.p className="mg-sub" variants={introItem}>
          Side projects, new tools I wanted to try, a lot of music, and a game for my friends.
        </motion.p>
        {SHOW_TASHVI && (
        <motion.p className="mg-sub" variants={introItem}>
          Currently building
          <a
            href="https://tashvi.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="mg-sub-chip"
          >
            a tool for designing jewelry with AI
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </a>
        </motion.p>
        )}
      </motion.header>

      {/* Three rows of three */}
      <div className="wg-grid-wrap">
        <div className="wg-cat">
          <CatAnimation />
        </div>
        <div className="mg-grid">
        <ScrollReveal as="article" className="mg-card mg-span-2">
          <Link
            href="/work/vaapsi"
            className="mg-cover mg-cover--bleed mg-cover--square"
            style={{ background: GRAD.vaapsi }}
            data-cursor-label="View Case Study"
            data-buddy={CARD_LINES.vaapsi}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="Vaapsi case study"
            onClick={(e) => {
              analytics.trackCaseStudyView('Vaapsi');
              openStory(e, () => router.push('/work/vaapsi'));
            }}
          >
            <div className="st-cover mg-scene"><VaapsiHero card /></div>
          </Link>
          <Meta title="Vaapsi" sub="Shaping the brand and building the store for a Dutch label where clothes get repaired and resold." tag="Brand & Product Design" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <a
            href="https://chromewebstore.google.com/detail/offprint/noolmimnjfhhnkibgledocngcgbkmojl"
            target="_blank"
            rel="noopener noreferrer"
            className="mg-cover mg-cover--bleed mg-cover--square"
            style={{ background: GRAD.offprint }}
            data-cursor-label="View Website"
            data-buddy={MORE_LINES.offprint}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="Offprint — view Chrome extension"
            onClick={() => analytics.trackCaseStudyView('Offprint')}
          >
            <div className="st-cover of-cover"><OffprintCover /></div>
          </a>
          <Meta title="Offprint" sub="Built a Chrome extension that lives over your AI tools, predicts each prompt’s carbon cost, and helps you cut it." tag="AI Tool" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <Link
            href="/work/microsoft"
            className="mg-cover mg-cover--bleed mg-cover--square mg-cover--ms"
            data-cursor-label="View Case Study"
            data-buddy={MORE_LINES.microsoft}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="Microsoft case study"
            onClick={() => analytics.trackCaseStudyView('Microsoft')}
          >
            <div className="st-cover mg-scene"><MicrosoftCover /></div>
          </Link>
          <Meta title="Microsoft" sub="Designed an AI assistant with Microsoft’s Inclusive Design team. It helps specialized teachers with scheduling, admin, and planning." tag="UX/UI Design" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <a
            href="/documents/ekko-final-presentation-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mg-cover mg-cover--bleed mg-cover--square mg-cover--ekko"
            data-cursor-label="View PDF"
            data-buddy={MORE_LINES.ekko}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="Ekko — view presentation PDF"
            onClick={() => analytics.trackCaseStudyView('Ekko')}
          >
            <div className="st-cover mg-scene"><EkkoCover /></div>
          </a>
          <Meta title="Ekko" sub="Designed an AI copilot that helps nonprofits keep up with policy changes. It flags what’s shifting, who it affects, and what to tell them." tag="Strategy Capstone" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <Link
            href="/work/ball-knowledge"
            className="mg-cover mg-cover--bleed mg-cover--square"
            data-cursor-label="View Case Study"
            data-buddy={CARD_LINES.ballKnowledge}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="Ball Knowledge case study"
            onClick={() => analytics.trackCaseStudyView('Ball Knowledge')}
          >
            <div className="st-cover mg-scene"><BallKnowledgeCover /></div>
          </Link>
          <Meta title="Ball Knowledge" sub="Built a soccer trivia game for my friends, where every answer takes a shot on goal. The rarer your answer, the better the goal." tag="Game Design" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <a
            href="https://github.com/Spartacau5/arpitTrash"
            target="_blank"
            rel="noopener noreferrer"
            className="mg-cover mg-cover--bleed mg-cover--light"
            data-cursor-label="View Website"
            data-buddy={MORE_LINES.aiWaste}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="AI Waste Detector — view on GitHub"
            onClick={() => analytics.trackCaseStudyView('AI Waste Detector')}
          >
            <LazyMount>
              <video
                className="mg-bleed mg-bleed--zoom"
                src="/images/more/trash-detector.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
            </LazyMount>
          </a>
          <Meta title="AI Waste Detector" sub="Built a camera tool that takes the guesswork out of recycling. Hold up an item, and it tells you if it’s recyclable or trash." tag="AI Tool" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <a
            href="https://github.com/Spartacau5/studybuddy"
            target="_blank"
            rel="noopener noreferrer"
            className="mg-cover mg-cover--bleed mg-cover--square mg-cover--buddy"
            data-cursor-label="View Website"
            data-buddy={MORE_LINES.studyBuddy}
            data-buddy-delay={CARD_DELAY_MS}
            aria-label="Study Buddy — view on GitHub"
            onClick={() => analytics.trackCaseStudyView('Study Buddy')}
          >
            <div className="st-cover mg-scene"><StudyBuddyCover /></div>
          </a>
          <Meta title="Study Buddy" sub="Built a desktop companion with my friend that keeps you focused while you study. It spots your phone through the webcam, then nudges you back to work." tag="AI Tool" />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <div
            className="mg-cover mg-cover--music mg-cover--plain mg-cover--tall"
            style={{ cursor: 'default' }}
            data-cursor-label="Coming soon"
            role="region"
            aria-label="Raga Beats music player"
          >
            <LazyMount>
              <MusicPlayer fill />
            </LazyMount>
          </div>
          {/* Line sits on the title: the cursor can't be tracked inside Spotify's embed */}
          <Meta
            title="Raga Beats"
            sub="The music I’ve been making with my childhood friend for ten years. Press play and have a listen."
            buddy={MORE_LINES.ragaBeats}
          />
        </ScrollReveal>

        <ScrollReveal as="article" className="mg-card mg-span-2">
          <div className="mg-cover mg-cover--bleed mg-cover--plain mg-cover--tall">
            {/* Embeds (and their ~3MB of player + video) load only as the row nears view */}
            <LazyMount>
              <iframe
                className="mg-yt"
                src={`https://www.youtube.com/embed/${YT_SHORT}?autoplay=1&mute=1&controls=0&loop=1&playlist=${YT_SHORT}&playsinline=1&modestbranding=1&rel=0`}
                title="Gaming channel"
                allow="autoplay; encrypted-media"
                frameBorder="0"
              />
            </LazyMount>
            <a
              className="mg-yt-hit"
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gaming channel on YouTube"
              data-cursor-label="View Website"
              data-buddy={MORE_LINES.gaming}
              data-buddy-delay={CARD_DELAY_MS}
              onClick={() => analytics.trackSocialClick('YouTube')}
            />
          </div>
          <Meta title="Gaming" sub="My YouTube channel, where I stream now and then. Top 0.3% in COD, and two-time Elden Lord." />
        </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
