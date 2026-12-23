import '@/app/styles/kalshi.css';
import '@/app/styles/story-past.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { ARRIVE_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Board, Grades, Hero, Threads } from './Scenes';

const description = 'How customer interviews and three workshops turned two regional plans into one two-year roadmap for Arrive.';

export const metadata: Metadata = {
    title: 'Arrive | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Arrive | Arpit Ahluwalia', description },
};

const SCREEN: [number, number] = [1144, 804];

export default function ArrivePage() {
    return (
        <Story
            theme="arrive"
            facts={[
                ['Role', ['UX researcher and strategist']],
                ['Timeline', ['July to December 2025']],
                ['With', [<><Term key="craft" info={TERMS.craft}>Craft</Term>, for Arrive</>]],
                ['Result', [<><strong>One roadmap</strong> for the US and EU</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Helping Arrive agree on what to build next">
                <p>
                    <Term info={TERMS.arrive}>Arrive</Term> is the company behind parking apps like EasyPark, ParkMobile
                    and RingGo, in more than 90 countries. It grew by buying six companies in four years, so its US and EU
                    teams each had their own plan.
                </p>
                <p>
                    They brought in Craft, the agency I was contracting with, to work out where their{' '}
                    <Term info={TERMS.business}>business product</Term> should go next.
                </p>
                <p>
                    I interviewed 25+ customers and ran three workshops with product, sales and leadership.{' '}
                    <strong>Together, we turned all of it into one two-year roadmap.</strong>
                </p>
            </Chapter>

            <Chapter title="First, I asked them to grade their own product">
                <p>
                    Before we talked about the future, I asked seven people on the product team to give their platform a
                    letter grade. Nobody gave it an A or a B. One person gave it an F.
                </p>
                <p>
                    <strong>The average was a D+.</strong> So everyone agreed it had to change. They just didn&apos;t agree
                    on how.
                </p>
            </Chapter>
            <Grades />

            <Chapter title="Three workshops kept landing on the same ideas">
                <p>
                    I&apos;d already spent months talking to drivers, dispatchers and the admins who manage parking for a
                    company, for <Link href="/work/fleet-management">another Arrive project</Link>. I turned that into a
                    first version of the vision, and took it to each team to pull apart.
                </p>
                <p>
                    Product, sales and leadership care about very different things.{' '}
                    <strong>Still, every idea here came up in at least two of the three.</strong>
                </p>
            </Chapter>
            <Threads />

            <Chapter title="Agreeing on ideas is easy. Choosing is harder">
                <p>
                    I gave sales ten ideas and asked them to decide what we must have, and what could wait. Then I took
                    their board to sales leaders in North America and Europe, and asked what they&apos;d change.
                </p>
                <p>
                    EV charging moved up, because in Europe it&apos;s expected. Parking limits came off, until we&apos;d
                    asked more customers. <strong>That gave both regions one list.</strong>
                </p>
            </Chapter>
            <Board />

            <Chapter part title="A roadmap you can click through">
                <p>
                    We turned that list into a prototype, so every team could look at the same thing and react to it. It
                    follows a company from finding a plan to saving money on it.
                </p>
                <p>
                    I planned the flow and wrote the recommendations for each step. Kieran and Bri, the designers on our
                    team, designed the final screens.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="Browse: find the right plan" note="It suggests a plan based on your size and industry, and makes the prices easy to compare.">
                    <Film later size={SCREEN} src="/images/arrive/browse" label="ParkMobile for Business: comparing three plans and creating an account" />
                </Step>
                <Step n={2} title="Onboard: set it up yourself" note="Add drivers from a file, connect the expense tool you already use, and you’re ready to go.">
                    <Film later size={SCREEN} src="/images/arrive/onboard" label="Setting up an account: uploading drivers, connecting SAP Concur and choosing parking rules" />
                </Step>
                <Step n={3} title="Configure: go beyond parking" note="One card for parking, fuel and car washes, with a spending limit for each driver.">
                    <Film later size={SCREEN} src="/images/arrive/configure" label="Issuing mobility cards to drivers from the dashboard, then looking at telematics" />
                </Step>
                <Step n={4} title="Analyze: know what to do next" note="It points out unusual parking and avoidable fines, then suggests how to fix them.">
                    <Film later size={SCREEN} src="/images/arrive/analyze" label="Reports that show spending, unusual parking patterns and fines that could be avoided" />
                </Step>
            </Steps>

            <Chapter title="From a D+ to an A−">
                <p>
                    At the end, I asked the same seven people one more question: if we build all of this, what grade would
                    you give it? <strong>The average went from a D+ to an A−.</strong>
                </p>
                <p>
                    I put everything into <a href="/Participant-One-Pager.pdf" target="_blank" rel="noreferrer">one
                    document</a> and shared it with the whole company, so every team could see their ideas in it. The
                    project also turned into long-term work between Craft and Arrive.
                </p>
                <p>
                    I learned that my job wasn&apos;t to bring the answer. <strong>It was to get everyone looking at the
                    same picture.</strong>
                </p>
            </Chapter>
            <Grades after />
        </Story>
    );
}
