import '@/app/styles/kalshi.css';
import '@/app/styles/story-early.css';
import type { Metadata } from 'next';
import { LivePrototype } from '@/app/components/LivePrototype';
import { Chapter, Pair, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { MICROSOFT_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Clip } from './Clip';
import { Day, Hero, Hours, Lesson, Loop, Notes, OnePlace, Quotes, Rules, Wand } from './Scenes';

const description = 'An AI assistant for specialist teachers, designed with the teachers who’d use it.';
const PROTOTYPE = 'https://embed.figma.com/proto/C41mcAy9zcHvRYnNSftE7W/Microsoft---EES?page-id=331%3A7645&node-id=331-10477&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=331%3A10477&embed-host=share&hide-ui=1';

export const metadata: Metadata = {
    title: 'Microsoft | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Microsoft | Arpit Ahluwalia', description },
};

export default function MicrosoftPage() {
    return (
        <Story
            theme="microsoft"
            facts={[
                ['Role', ['UX Researcher and UI Designer, on a team of four']],
                ['Timeline', ['January to May 2025']],
                ['With', [
                    <><a href="https://www.linkedin.com/in/christina-mallon-019ab911/" target="_blank" rel="noopener noreferrer">Christina Mallon</a>, Head of Inclusive Design</>,
                    <><a href="https://www.linkedin.com/in/brycejohnson/" target="_blank" rel="noopener noreferrer">Bryce Johnson</a>, Principal Inclusive Designer</>,
                ]],
                ['Result', [<><strong>A tested prototype,</strong> shaped over 7 co-design sessions</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Designing an AI assistant with teachers, not just for them">
                <p>
                    Emma is in second grade. She finds it hard to start conversations, and she loves art. So her teacher asks
                    for a lesson about taking turns, and gets one that starts with Emma&apos;s own drawings.
                </p>
                <p>
                    That&apos;s Bridgit. Emma is made up, but the need came from real teachers. Four of us designed it in a{' '}
                    <Term info={TERMS.studio}>studio course at Parsons</Term>, with mentors from Microsoft&apos;s Inclusive
                    Design team.
                </p>
                <p>
                    <strong>Our question was simple: can AI take work off a teacher&apos;s plate, without taking over?</strong>
                </p>
            </Chapter>

            <Chapter title="Some teachers don’t have one classroom. They have six.">
                <p>
                    We interviewed more than 15 people in New York, California, Pennsylvania and Texas: teachers, principals,
                    parents, and the <Term info={TERMS.specialist}>specialists</Term> who go from room to room.
                </p>
                <p>
                    The specialists stood out. A speech pathologist told us, &ldquo;I&apos;m juggling six classrooms.&rdquo; An
                    ESL teacher had to check 25 other teachers&apos; schedules just to make their own.
                </p>
                <p>
                    <strong>And the AI tools we looked at were made for regular classrooms, not for them.</strong>
                </p>
            </Chapter>
            <Pair title="Planning follows them home" note="It adds up. More than 40% of new teachers leave within five years.">
                <Day />
                <Hours />
            </Pair>

            <Chapter title="So we gave them a magic wand">
                <p>
                    We ran seven co-design sessions over three rounds, each about an hour long. We brought four problems from
                    the interviews and asked which one they&apos;d fix first.
                </p>
                <p>
                    On this board, the star went to admin and planning. <strong>The dream wasn&apos;t a smarter lesson. It was
                    getting some time back.</strong>
                </p>
            </Chapter>
            <Wand />

            <Chapter title="You should hear it from them">
                <p>
                    This is my favorite part of the project. The same teachers who told us what was wrong came back, moved the
                    sticky notes around, and tried what we made.
                </p>
            </Chapter>
            <Clip src="/Final4Portfolio.webm" poster="/images/microsoft/codesign.webp" label="Our co-design sessions with teachers" />

            <Chapter title="Trust had to come first">
                <p>
                    One principal asked us, &ldquo;How is this gonna happen? How are you gonna train the staff?&rdquo; Fair
                    questions. If schools can&apos;t trust it, nothing else matters.
                </p>
                <p>
                    <strong>So before we designed anything, we wrote three rules together with the teachers.</strong>
                </p>
            </Chapter>
            <Rules />

            <Chapter part title="Meet Bridgit">
                <p>
                    It&apos;s one place for a specialist&apos;s day: who they&apos;re seeing, what each kid needs, and an
                    assistant that helps with the paperwork.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="Your whole day in one place" note="Sessions, tasks and emails sit side by side. No more building a schedule by hand.">
                    <OnePlace />
                </Step>
                <Step n={2} title="Notes that write themselves up" note="Upload a photo, a recording or a document. Read it over, fix what’s off, and add it to the session.">
                    <Notes />
                </Step>
                <Step n={3} title="A lesson built around one kid" note="Everything Bridgit changed is in green, so the teacher can check it at a glance.">
                    <Lesson />
                </Step>
                <Step n={4} title="Both teachers stay in the loop" note="“Those two teachers never talk to each other,” we heard. Now they can see each other’s notes.">
                    <Loop />
                </Step>
            </Steps>

            <Chapter title="Then we showed it to them">
                <p>
                    We took the prototype back to the people who helped us make it. This is what they said, in their own words.
                </p>
            </Chapter>
            <Quotes />
            <Clip src="/bridgit.webm" poster="/images/microsoft/proud.webp" label="A co-designer reacts to the Bridgit prototype" />

            <Chapter title="The teachers were the designers, too">
                <p>
                    Bridgit is a concept, so it isn&apos;t in schools. Next, we&apos;d want to test it with more kinds of
                    specialists, and work out how it fits in with classroom teachers and principals.
                </p>
                <p>
                    I came in thinking about what AI could do. I left thinking about what a teacher has time for.{' '}
                    <strong>That&apos;s a much better place to start.</strong>
                </p>
                <p><a href="/Bridgit%20Final.pdf" target="_blank" rel="noopener noreferrer">See our final pitch (PDF)</a></p>
            </Chapter>
            <div className="st-try">
                <LivePrototype preview="/images/microsoft/prototype.webp" src={PROTOTYPE} title="Bridgit prototype you can click through">
                    Open Emma&apos;s session from the schedule, then personalize her second task.
                </LivePrototype>
            </div>
        </Story>
    );
}
