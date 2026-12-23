import '@/app/styles/kalshi.css';
import '@/app/styles/story-past.css';
import type { Metadata } from 'next';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { ZOOMINFO_FILM, ZOOMINFO_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Hero, Nudge, OldHome, Refine, SwitchOff, Testers, Wrong } from './Scenes';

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
                ['Role', ['UX/UI designer', 'Led the design']],
                ['Timeline', ['June to August 2023']],
                ['With', ['Product and data teams at ZoomInfo']],
                ['Result', [<><strong>87%</strong> preferred it</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Helping sales teams search ZoomInfo in their own words">
                <p>
                    <Term info={TERMS.zoominfo}>ZoomInfo</Term> is where sales teams find the right companies and people to
                    sell to. 35,000 companies use it. But to find anyone, you first had to learn all of its filters.
                </p>
                <p>
                    ChatGPT had just taken off, and our data team built a <Term info={TERMS.model}>model</Term> that could
                    turn a plain sentence into a search. I led the design that put it on the homepage of{' '}
                    <Term info={TERMS.salesos}>SalesOS</Term>, ZoomInfo&apos;s main product.
                </p>
                <p>
                    We tried it with 15 customers. <strong>13 of them preferred it, and searches got 27% faster.</strong>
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

            <Chapter title="The easy part is when it works">
                <p>
                    If you can type anything, anything can go wrong. What you ask for could be too short, too broad, or
                    just misunderstood.
                </p>
                <p>
                    <strong>That&apos;s where most of the design work was.</strong> For each of those moments, I wanted
                    people to have a clear next step.
                </p>
            </Chapter>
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
                    I also tried AI in other parts of search. <strong>Both gave people more to look at, when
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
                <p>
                    I learned that with AI, a good answer is only half of it.{' '}
                    <strong>The other half is what happens when it doesn&apos;t understand you.</strong>
                </p>
            </Chapter>
            <Testers />
        </Story>
    );
}
