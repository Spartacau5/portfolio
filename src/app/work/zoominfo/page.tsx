import '@/app/styles/kalshi.css';
import '@/app/styles/story-past.css';
import type { Metadata } from 'next';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { ZOOMINFO_FILM, ZOOMINFO_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Hero } from './Opening';
import { Nudge, OldHome, Refine, SwitchOff, Testers, TimeSaved, Wrong } from './Scenes';

const description = 'A search for sales teams that understands plain sentences, designed for ZoomInfo’s SalesOS.';

export const metadata: Metadata = {
    title: 'ZoomInfo | Arpit Ahluwalia',
    description,
    openGraph: { title: 'ZoomInfo | Arpit Ahluwalia', description },
};

export default function ZoominfoPage() {
    return (
        <Story
            theme="zoominfo"
            facts={[
                ['Role', ['UX/UI Designer III, one of four designers']],
                ['Timeline', ['June to August 2023']],
                ['With', ['Product and Data at ZoomInfo']],
                ['Result', [<><strong>87%</strong> of tested customers preferred our solution</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Rebuilding ZoomInfo’s homepage around natural language search">
                <p>
                    <Term info={TERMS.zoominfo}>ZoomInfo</Term> is an enterprise go-to-market platform used by sales and
                    marketing teams <Term info={TERMS.world}>around the world</Term>. But to get the most out of its data,
                    you had to master <Term info={TERMS.filters}>its filters</Term>, and there were a lot of them.
                </p>
                <p>
                    Then ChatGPT took off, and natural language search was suddenly what customers wanted. Our data team
                    built a <Term info={TERMS.model}>model</Term> that could turn a plain sentence into a search. I was one of
                    four designers who turned the homepage of <Term info={TERMS.salesos}>SalesOS</Term>, our flagship
                    product, into one search box. I focused on the UX of the search flows, researching how other AI search
                    tools worked and where ours could fill the gaps, along with the suggestion cards and how people give
                    feedback when the AI gets it wrong.
                </p>
                <p>
                    We worked through many concepts with our engineers, then ran a two-week pilot with 15 enterprise
                    customers. <strong>13 of them preferred the new homepage, and searches took 27% less time.</strong>
                </p>
            </Chapter>

            <Chapter title="People skipped the homepage and went straight to search">
                <p>
                    After years of updates, the homepage showed everything at once: news, saved searches, setup tips and{' '}
                    <Term info={TERMS.signals}>signals</Term>. Most of it wasn&apos;t relevant, and it was hard to change.
                </p>
                <p>
                    So people ignored it and used the search bar at the top.{' '}
                    <strong>If search is what they came for, search should be the homepage.</strong>
                </p>
                <p>
                    Some of the team wanted to keep a few widgets on the new homepage, and we didn&apos;t have test data yet
                    to settle it. Another designer and I <Term info={TERMS.argued}>argued for a single search box</Term>.
                    Yahoo&apos;s homepage once offered everything at once, then Google won people over with one clean search
                    bar. ChatGPT had just done the same, and our own homepage already showed us that people skip the clutter.
                </p>
            </Chapter>
            <OldHome />

            <Chapter part title="Just say who you’re looking for">
                <p>
                    You describe the list you want, the way you&apos;d say it to a colleague. ZoomInfo AI works out the
                    filters and takes you to the results.
                </p>
                <p>
                    <strong>The filters didn&apos;t go away.</strong> They&apos;re filled in for you, on the page people
                    already knew, so you can check them or change them.
                </p>
            </Chapter>
            <Film bleed later size={[1600, 972]} cues={ZOOMINFO_FILM} src="/images/zoominfo/search" label="The new search in SalesOS: the old homepage switches to a single search box, a sentence is typed in, and the results open with the filters already set" />

            <Steps>
                <Step n={1} title="When you don’t say enough, it helps" note="It tells you before you search, and gives you an example you can use.">
                    <Nudge />
                </Step>
                <Step n={2} title="When it’s close, you add to it" note="You can edit your sentence right above the results. The filters and the list follow.">
                    <Refine />
                </Step>
                <Step n={3} title="When it’s wrong, you can say so" note="A thumbs down asks what didn’t work, so we’d know what to fix.">
                    <Wrong />
                </Step>
                <Step n={4} title="When you switch it off, it asks why" note="We could learn from the people who went back to the old homepage, too.">
                    <SwitchOff />
                </Step>
            </Steps>

            <Chapter title="Two ideas that didn’t make it">
                <p>
                    We also tried AI in other parts of search. <strong>Both gave people more to look at, when
                    the whole point was less.</strong>
                </p>
            </Chapter>
            <Steps>
                <Step title="A chat window" note="It floated over the results. Leadership felt that going back and forth between a chat and a table was a lot to ask.">
                    <Film bleed later size={[1600, 972]} src="/images/zoominfo/chat" label="An early idea: a chat window that floats over the search results and answers in plain language" />
                </Step>
                <Step title="AI inside the filters" note="Filters are the most used part of search, so it made sense on paper. In practice, it made them more complicated.">
                    <Film bleed later size={[1600, 978]} src="/images/zoominfo/filters" label="An early idea: a plain-language search box inside the filters panel" />
                </Step>
            </Steps>

            <Chapter title="13 out of 15 customers preferred it">
                <p>
                    We released it to 15 customers as a pilot, including teams at Microsoft and Siemens. They found the
                    right people with less effort, and without learning every filter first.
                </p>
            </Chapter>
            <Testers />

            <Chapter title="It was faster too, so it became the new homepage">
                <p>
                    During the pilot, we timed customers running the same search both ways, and{' '}
                    <strong>the new homepage took 27% less time on average</strong>. I&apos;d expected even more, but people
                    often left details out of their prompts. That finding shaped our later work on auto-suggestions, and the
                    new homepage went on to launch to everyone.
                </p>
            </Chapter>
            <TimeSaved />

            <Chapter title="Finding the balance between AI and people">
                <p>
                    This was 2023, and one of the first times I&apos;d even used AI, let alone designed for it. A lot of it
                    came down to the search patterns people already knew, and{' '}
                    <strong>deciding what AI should handle and what you should still do yourself.</strong>
                </p>
                <p>
                    I found that balance by talking to people about how they imagined using it. I also learned that a good
                    answer is only half of it. The other half is what happens when AI doesn&apos;t understand you.
                </p>
                <p>
                    Getting to design something that hasn&apos;t been done before is super rare, and that&apos;s the fun part.
                    Doing it that early in AI still helps me stand out as a product designer today.
                </p>
            </Chapter>
        </Story>
    );
}
