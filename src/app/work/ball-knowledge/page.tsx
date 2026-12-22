'use client';

import { useScrollDepthTracking, useTimeOnPage } from '@/app/hooks/useAnalytics';
import { analytics } from '@/app/components/GoogleAnalytics';
import { BallKnowledgeScene } from '@/app/components/BallKnowledgeScene';
import { CaseStudyNav, type CaseStudyNavItem } from '@/app/components/CaseStudyNav';
import { Lightbox, useLightbox } from '@/app/components/Lightbox';
import { ScrollToTopButton } from '@/app/components/ScrollToTopButton';
import { ArriveHero } from '../arrive/ArriveHero';
import { GameTiles } from './GameTiles';
import { GameVideo } from './GameVideo';
import { RarityDemo } from './RarityDemo';

const PLAY_URL = 'https://footillion-six.vercel.app';
const IMG = '/images/ball-knowledge';

const NAV_ITEMS: CaseStudyNavItem[] = [
    { id: 'background', label: 'Background' },
    { id: 'opportunity', label: 'Opportunity' },
    {
        id: 'art-style',
        label: 'Art Style',
        children: [
            { id: 'art-directions', label: 'Three directions' },
            { id: 'art-iterations', label: 'Early iterations' },
            { id: 'art-final', label: 'Landing on 32-bit' },
        ],
    },
    { id: 'game', label: 'The Game' },
    {
        id: 'retention',
        label: 'Reasons to Return',
        children: [
            { id: 'packs', label: 'Cards and packs' },
            { id: 'battles', label: 'Team 1v1s' },
            { id: 'timed', label: 'Timed mode' },
            { id: 'cosmetics', label: 'Cosmetics' },
        ],
    },
    { id: 'next', label: 'What’s Next' },
];

const DIRECTIONS = [
    { src: `${IMG}/direction-score-hero.webp`, name: 'Score! Hero', text: 'The cult favorite for soccer heads, with semi-realistic 3D figures.' },
    { src: `${IMG}/direction-16-bit.webp`, name: '8/16-bit', text: 'Retro pixel art, closest to the simplicity of Krillion.' },
    { src: `${IMG}/direction-manga.webp`, name: 'Japanese manga', text: 'Speed lines and power shots, inspired by the viral AI videos.' },
];
const FRAMES = ['a', 'b', 'c', 'd', 'e'].map((f) => `${IMG}/frame-${f}.webp`);
const GALLERY = [...DIRECTIONS.map((d) => d.src), `${IMG}/style-matrix.webp`, ...FRAMES, `${IMG}/style-target.webp`];

function Out({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="content-link">
            {children}
            <svg className="content-link-arrow" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M3.5 2.5H9.5V8.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
    );
}

function Phone({ name, alt, children }: { name: string; alt: string; children: React.ReactNode }) {
    return (
        <figure className="bk-phone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/${name}.webp`} alt={alt} width={540} height={1168} loading="lazy" />
            <figcaption>{children}</figcaption>
        </figure>
    );
}

function PlayLink({ children }: { children: React.ReactNode }) {
    return (
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="cta-button primary" onClick={() => analytics.trackExternalLink(PLAY_URL, 'Ball Knowledge')}>
            {children}
        </a>
    );
}

export default function BallKnowledgePage() {
    useScrollDepthTracking();
    useTimeOnPage();
    const { lightboxSrc, lightboxGallery, openLightbox, closeLightbox } = useLightbox();

    const shot = (src: string, alt: string, caption?: React.ReactNode) => (
        <figure className="bk-shot" key={src}>
            <button type="button" onClick={() => openLightbox(src, GALLERY)} aria-label={`Enlarge: ${alt}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} loading="lazy" />
            </button>
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    );

    return (
        <>
            <div className="case-study-page arrive-cs bk-cs">
                <div className="h-24"></div>

                <ArriveHero>
                    <BallKnowledgeScene />
                </ArriveHero>

                <CaseStudyNav items={NAV_ITEMS} />

                <section className="arrive-cs-intro">
                    <header className="arrive-cs-header">
                        <p className="arrive-cs-eyebrow">Side project &bull; Proof of concept</p>
                        <h1 className="arrive-cs-heading">Ball Knowledge: a soccer trivia game built for bragging rights</h1>
                    </header>
                    <p className="arrive-cs-lead">
                        How a Saturday FaceTime habit became a game where the rarer your answer, the better
                        the goal you score.
                    </p>
                    <div className="arrive-cs-info">
                        <div className="arrive-cs-info-block">
                            <span className="arrive-cs-info-label">ROLE</span>
                            <p className="arrive-cs-info-value">Game design, art direction, UX/UI, build</p>
                        </div>
                        <div className="arrive-cs-info-block">
                            <span className="arrive-cs-info-label">TIMELINE</span>
                            <p className="arrive-cs-info-value">December 2026</p>
                        </div>
                        <div className="arrive-cs-info-block">
                            <span className="arrive-cs-info-label">TEAM</span>
                            <p className="arrive-cs-info-value">Just me, plus my friends as testers</p>
                        </div>
                        <div className="arrive-cs-info-block">
                            <span className="arrive-cs-info-label">TOOLS</span>
                            <p className="arrive-cs-info-value">Figma MCP, Claude Code, React, Supabase</p>
                        </div>
                    </div>
                    <div className="bk-cs-cta"><PlayLink>Play the game</PlayLink></div>
                </section>

                {/* 1. Background */}
                <section id="background" className="arrive-cs-block arrive-cs-block--no-divider">
                    <h2 className="arrive-cs-block-label">Background</h2>
                    <div className="arrive-cs-block-body">
                        <p className="arrive-cs-block-text">
                            <strong>My best friends from college and I</strong> started playing simple games
                            together on FaceTime: <strong>Wordle, Weaver, the crossword</strong>. We&apos;re
                            totally becoming uncs, but it&apos;s a fun way to keep in touch and spend an hour of
                            our Saturdays with the boys.
                        </p>
                        <GameTiles />
                        <p className="arrive-cs-block-text">
                            We used to play Warzone or Fortnite. During COVID, that made a trying time much
                            easier to deal with. Now life is busier, and we&apos;re on different consoles playing
                            different games. A browser game that takes five minutes is something we can all
                            still show up for.
                        </p>
                        <p className="arrive-cs-block-text">
                            The one that stood out for me was{' '}
                            <Out href="https://www.euronews.com/2026/12/05/krillion-whos-playing-the-online-trivia-game-thats-blowing-up-the-internet">Krillion</Out>.
                            Everyone gets the same seven questions a day and 25 seconds for each. Any correct answer
                            counts, but the rarer it is, the more it scores.
                        </p>
                        <RarityDemo />
                        <p className="bk-note">My own mini version of the idea. The scores here are illustrative.</p>
                        <p className="arrive-cs-block-text">
                            I liked the simplicity. The questions sit right between too easy, which gets boring
                            and repetitive, and too hard, which gets frustrating and makes people quit. I also
                            enjoyed that there are two ways to play. You can cheese it with the popular #James or
                            #Steve method, or you can use what only you know. For me that meant references from
                            India, which kept rewarding me with rarer answers.
                        </p>
                    </div>
                </section>

                {/* Opportunity */}
                <section id="opportunity" className="arrive-cs-block">
                    <h2 className="arrive-cs-block-label">Opportunity</h2>
                    <div className="arrive-cs-block-body">
                        <p className="arrive-cs-block-text">
                            The core loop was strong, but the retention loop was thin. Once-a-day play is part of
                            the genre&apos;s charm, yet a finished round left nothing to carry into tomorrow
                            beyond a personal best. As a player, I saw two gaps:
                        </p>
                        <ol className="bk-rows">
                            <li><b>Social</b><span>It was hard to compete with friends and earn real bragging rights over them.</span></li>
                            <li><b>Progression</b><span>Points didn&apos;t add up to anything. There was no sense of growth and nothing to unlock.</span></li>
                        </ol>
                        <p className="bk-quote-q">The points you earn should earn you something.</p>
                        <p className="arrive-cs-block-text">
                            I decided to test that with a sports version, starting with soccer, the sport I know
                            best. Soccer takes on this format already exist, so matching the trivia was only the
                            baseline. The bet was that a meta-game around it, with rewards, ownership and
                            head-to-head play, would make it more fun to come back to.
                        </p>
                    </div>
                </section>

                {/* 2. Art style */}
                <section id="art-style" className="arrive-cs-block">
                    <h2 className="arrive-cs-block-label">Art Style</h2>
                    <div className="arrive-cs-block-body">
                        <p className="arrive-cs-block-text">
                            I knew the art style would define how connected players feel to the game, so I
                            explored it early.
                        </p>

                        <h3 id="art-directions" className="zi-sol-subhead">Three directions</h3>
                        <div className="arrive-cs-block-figure bk-directions">
                            {DIRECTIONS.map((d) => shot(d.src, `${d.name} concept`, <><strong>{d.name}.</strong> {d.text}</>))}
                        </div>
                        <p className="arrive-cs-block-text">
                            To compare them fairly, I put each style through the same five moments: a tap-in, a
                            penalty, a free kick, a cross and a goal from the halfway line.
                        </p>
                        {shot(`${IMG}/style-matrix.webp`, 'Five art styles compared across the same five goals', 'AI-generated concepts. Select to enlarge.')}

                        <h3 id="art-iterations" className="zi-sol-subhead">Early iterations</h3>
                        <p className="arrive-cs-block-text">
                            I gravitated towards the 8/16-bit look, but it needed more fidelity for the players
                            to feel like themselves. My first attempts were drawn entirely in code. They were
                            quick to change, and every one of them could have been anybody.
                        </p>
                        <div className="arrive-cs-block-figure bk-strip">
                            {FRAMES.map((f, i) => shot(f, `Early question screen ${i + 1} of 5`))}
                        </div>
                        <p className="arrive-cs-block-text">
                            Then one concept clicked. You could tell exactly who it was, and it still felt like a
                            game. It became the bar for everything after it.
                        </p>
                        {shot(`${IMG}/style-target.webp`, 'The player select concept that set the art bar', 'The concept I held all later art against.')}

                        <h3 id="art-final" className="zi-sol-subhead">Landing on 32-bit</h3>
                        <p className="arrive-cs-block-text">
                            After a few rounds with Figma&apos;s MCP and Claude, I landed on this 32-bit style. It
                            has enough detail to recognize a player and enough pixels to stay playful. Each
                            player drawn for the match has 18 poses, which the game moves, turns and stretches into goals.
                        </p>
                        <div className="arrive-cs-block-figure bk-sheets">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`${IMG}/poses-front.webp`} alt="Pose sheet: standing, cheering, arms crossed and a knee slide" loading="lazy" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`${IMG}/poses-air.webp`} alt="Pose sheet: a jump, a volley, a bicycle kick and a diving scorpion kick" loading="lazy" />
                        </div>
                        <div className="arrive-cs-block-figure bk-panel bk-panel--3">
                            <Phone name="home" alt="Ball Knowledge home screen"><strong>Menu.</strong> Your player leads the line-up on the night of the final.</Phone>
                            <GameVideo name="goal-bicycle" label="A bicycle kick goal" caption={<><strong>In the round.</strong> A rare answer earns a bicycle kick.</>} />
                            <Phone name="pick" alt="Player select screen showing Kylian Mbappé"><strong>Player view.</strong> Pick who you play the match as.</Phone>
                        </div>
                        <p className="bk-note">
                            On IP: real names, faces, kits and crests belong to their owners, and this project is not
                            affiliated with any of them. I&apos;m treating it as a non-commercial proof of concept to
                            learn from. A commercial release would need licensed or original likenesses and crests.
                        </p>
                    </div>
                </section>

                {/* The game */}
                <section id="game" className="arrive-cs-block">
                    <h2 className="arrive-cs-block-label">The Game</h2>
                    <div className="arrive-cs-block-body">
                        <p className="arrive-cs-block-text">
                            So here is <strong>Ball Knowledge</strong>: a round-based trivia game where you answer
                            soccer questions to score goals and earn coins. A match has seven questions, with 25 seconds
                            for each. How rare your answer is decides how good the goal is.
                        </p>
                        <div className="arrive-cs-block-figure bk-panel bk-panel--3">
                            <GameVideo name="playthrough" label="Playing through a match of Ball Knowledge" caption={<><strong>A match, sped up.</strong> Question, answer, goal, full time.</>} />
                            <GameVideo name="goal-karate" label="A kung-fu volley goal" caption={<><strong>Worldie.</strong> A spot-on answer, finished with a kung-fu volley.</>} />
                            <GameVideo name="goal-halfway" label="A goal from the halfway line in the rain" caption={<><strong>Also a worldie.</strong> From the halfway line, in the rain of the last round.</>} />
                        </div>
                        <p className="arrive-cs-block-text">
                            The goal is the feedback. You don&apos;t need to read a score to know how you did:
                        </p>
                        <ul className="bk-rows">
                            <li><b>Tap-in</b><span>The answer everyone gives.</span></li>
                            <li><b>Tidy finish</b><span>You thought about it for a second.</span></li>
                            <li><b>Banger</b><span>A good shout.</span></li>
                            <li><b>Golazo</b><span>Real ball knowledge.</span></li>
                            <li><b>Worldie</b><span>Nobody says that one. Scorpion kicks live here.</span></li>
                        </ul>
                    </div>
                </section>

                {/* Retention */}
                <section id="retention" className="arrive-cs-block">
                    <h2 className="arrive-cs-block-label">Reasons to Return</h2>
                    <div className="arrive-cs-block-body">
                        <p className="arrive-cs-block-text">
                            I wanted to give players a reason to come back beyond five minutes of daily play. Each
                            system below answers a question the one before it raised.
                        </p>

                        <h3 id="packs" className="zi-sol-subhead">1. Cards and packs</h3>
                        <p className="arrive-cs-block-text">
                            Packs are the stickiest mechanic in EAFC and the 2K sports games: a big dopamine hit
                            every time you pull a better player. So sticky, in fact, that regulators and courts
                            across Europe have argued over whether they count as gambling.
                        </p>
                        <ul className="bk-rows">
                            <li><b>2009</b><span><Out href="https://fifauteam.com/year-by-year-history-fifa-ultimate-team/">Ultimate Team launches</Out> as a paid add-on for FIFA 09.</span></li>
                            <li><b>2018</b><span>Belgium&apos;s gaming regulator rules that paid loot boxes are gambling. A <Out href="https://eprints.whiterose.ac.uk/139116/">survey of 7,422 gamers</Out> links loot box spending to problem gambling, without settling which one leads to the other.</span></li>
                            <li><b>2019</b><span><Out href="https://www.engadget.com/2019-01-29-ea-stops-selling-fifa-currency-in-belgium.html">EA stops selling FIFA Points in Belgium</Out>, while disagreeing with the ruling.</span></li>
                            <li><b>2023</b><span>An <Out href="https://www.nme.com/news/gaming-news/fifa-ultimate-team-packs-labelled-illegal-gambling-by-austrian-court-3408779">Austrian court</Out> calls the packs illegal gambling.</span></li>
                            <li><b>2026</b><span>Lawyers report that <Out href="https://www.dlapiper.com/insights/publications/2026/01/supreme-court-shifts-the-playing-field-lootboxes-fall-outside-the-austrian-gambling-act">Austria&apos;s Supreme Court</Out> sees it differently: Ultimate Team is mostly a game of skill.</span></li>
                        </ul>
                        <p className="arrive-cs-block-text">
                            The excitement isn&apos;t the problem. Spending daddy&apos;s credit card money is. So I
                            kept the reveal and removed the payment. <strong>Everything is play-to-win:</strong> packs
                            only cost coins you earn by playing, the odds are shown before you open one, and
                            duplicates turn back into coins.
                        </p>
                        <div className="arrive-cs-block-figure bk-panel bk-panel--3">
                            <Phone name="packs" alt="Pack shop with the odds listed on each pack"><strong>Odds up front.</strong> Written as &ldquo;1 in 20&rdquo;, not hidden in a menu.</Phone>
                            <GameVideo name="pack" label="Opening a gold pack" caption={<><strong>The reveal.</strong> Tear the foil, best card last.</>} />
                            <Phone name="team" alt="A 4-3-3 team built from cards"><strong>The team.</strong> A better team also earns more coins per match.</Phone>
                        </div>

                        <p className="bk-quote-q">But what can we do better than just collecting virtual cards?</p>

                        <h3 id="battles" className="zi-sol-subhead">2. Team 1v1s</h3>
                        <p className="arrive-cs-block-text">
                            Use them against your friends. Research on{' '}
                            <Out href="https://www.doi.org/10.1007/s11031-006-9051-8">why games pull us in</Out>{' '}
                            points to three needs: competence, autonomy and relatedness. The trivia already covered
                            the first one. Battles bring in the other two.
                        </p>
                        <ul className="bk-rows">
                            <li><b>Competence</b><span>Better answers earn more coins, which buy better cards and a stronger team.</span></li>
                            <li><b>Autonomy</b><span>You choose the line-up, shape, pressing and passing. Every choice has a cost.</span></li>
                            <li><b>Relatedness</b><span>You play people you know, with a running record between you.</span></li>
                        </ul>
                        <p className="arrive-cs-block-text">
                            The simulation takes its cues from FUT Manager and Career Mode. All 22 players move, pass
                            and shoot. Quiet spells race by, and the match slows down for chances, tackles and cards.
                            Goals cut to the same animations as the trivia. For the beta you play your friends or a
                            daily rival. Players across the world come after release.
                        </p>
                        <div className="arrive-cs-block-figure bk-panel bk-panel--3">
                            <Phone name="tactics" alt="Two teams compared on one pitch before a battle"><strong>Before.</strong> Both teams on one pitch.</Phone>
                            <GameVideo name="battle" label="A simulated match between two teams" caption={<><strong>During.</strong> A live match with commentary.</>} />
                            <Phone name="report" alt="Match report with scorers and player of the match"><strong>After.</strong> The receipts for the group chat.</Phone>
                        </div>
                        <p className="arrive-cs-block-text">
                            A win pays 60 coins and a loss still pays 20, so losing to a friend stings your pride
                            and not your progress. Only the first three battles a day pay out.
                        </p>

                        <p className="bk-quote-q">Now there&apos;s a lot of incentive to earn coins. How can players earn them beyond one five-minute match a day?</p>

                        <h3 id="timed" className="zi-sol-subhead">3. Timed mode</h3>
                        <p className="arrive-cs-block-text">
                            A lightning round of 60 seconds. You get a nation, a club and a position, and name a
                            player who fits. The faster you answer, the more points. Match all three for a 4x
                            multiplier, or two for 2x. There&apos;s one daily run that counts, plus unlimited practice
                            that pays less.
                        </p>
                        <div className="arrive-cs-block-figure bk-panel bk-panel--2">
                            <GameVideo name="timed" label="A timed mode run" caption={<><strong>The run.</strong> Nation, club, position. Go.</>} />
                            <Phone name="timed-intro" alt="Timed mode rules shown as a worked example"><strong>The rules.</strong> One worked example, no manual.</Phone>
                        </div>

                        <p className="bk-quote-q">And where else can coins go, before packs get repetitive?</p>

                        <h3 id="cosmetics" className="zi-sol-subhead">4. Cosmetics</h3>
                        <p className="arrive-cs-block-text">
                            Boots, kits, celebrations, balls and goal effects. You try everything on your own player
                            before buying, and it shows up in the match. It&apos;s one more way to spend coins
                            while you wait for the next daily match, and it never makes anyone stronger.
                        </p>
                        <div className="arrive-cs-block-figure bk-panel bk-panel--2">
                            <GameVideo name="shop" label="Trying on kits, boots, celebrations, balls and goal effects" caption={<><strong>The fitting room.</strong> Every item, on your player.</>} />
                            <Phone name="shop-kits" alt="The Jungle kit tried on in the shop"><strong>One engine, every pose.</strong> Kits are recolored in code, so nothing is redrawn.</Phone>
                        </div>
                    </div>
                </section>

                {/* What's next */}
                <section id="next" className="arrive-cs-block">
                    <h2 className="arrive-cs-block-label">What&apos;s Next</h2>
                    <div className="arrive-cs-block-body">
                        <p className="arrive-cs-block-text">
                            This felt like a good point to park development and share it with my buddies to get
                            their thoughts.
                        </p>
                        <p className="arrive-cs-block-text">I&apos;m still polishing the app, working towards a beta for 100 users:</p>
                        <ul className="bk-rows">
                            <li><b>Questions</b><span>More of them, better balanced.</span></li>
                            <li><b>Analytics</b><span>To see where players come back and where they drop off.</span></li>
                            <li><b>QA</b><span>Across devices and connection speeds, mainly whether art loads in time.</span></li>
                            <li><b>Social</b><span>Polishing battles and comparing with friends.</span></li>
                            <li><b>More sports</b><span>NFL, NBA, MLB and WWE rosters and trivia.</span></li>
                        </ul>
                        <p className="arrive-cs-block-text">Best played on your phone. Enjoy!</p>
                        <PlayLink>Play Ball Knowledge</PlayLink>
                    </div>
                </section>

                <div className="case-study-bottom-nav">
                    <ScrollToTopButton />
                </div>
            </div>
            <Lightbox src={lightboxSrc} gallery={lightboxGallery} onClose={closeLightbox} />
        </>
    );
}
