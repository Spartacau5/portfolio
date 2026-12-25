import '@/app/styles/kalshi.css';
import '@/app/styles/story-past.css';
import type { Metadata } from 'next';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { ARRIVE_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Board, Grades, Hero, Journey, Reactions } from './Scenes';

const description = 'How 30+ interviews and three workshops aligned two regions on one refined two-year roadmap for Arrive.';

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
                ['Role', ['UX Researcher (Contract)']],
                ['Timeline', ['July to December 2025']],
                ['With', [<><Term key="craft" info={TERMS.craft}>Craft</Term>, for Arrive</>]],
                ['Result', [<><strong>One roadmap</strong> for the US and EU</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Getting two continents excited about one roadmap">
                <p>
                    <Term info={TERMS.arrive}>Arrive</Term> is the billion-dollar company behind parking apps like
                    EasyPark, ParkMobile and RingGo, in more than 90 countries. It grew by buying six companies in four years. But{' '}
                    <Term info={TERMS.regional}>parking is regional</Term>, so its US and EU teams had different
                    priorities. With new leadership too, nobody was sure where the next two years should go.
                </p>
                <p>
                    They brought in <Term info={TERMS.craft}>Craft</Term>, the agency I was contracting with, as
                    consultants. I conducted <Term info={TERMS.interviews}>30+ interviews</Term> with customers and field
                    drivers, then <Term info={TERMS.workshops}>co-designed and co-facilitated</Term> three workshops with
                    Product, Sales and Leadership across both markets.
                </p>
                <p>
                    I combined it all into a strategy for the whole <Term info={TERMS.business}>B2B division</Term>, and our
                    designers brought it to life as a clickable vision.{' '}
                    <strong>It aligned both markets on one refined two-year roadmap, and got them excited to build it.</strong>
                </p>
            </Chapter>

            <Chapter title="First, we asked them to grade their own product">
                <p>
                    Before we talked about the future, we asked seven of their senior product managers to give their
                    existing platform a letter grade.
                </p>
                <p>
                    <strong>The average was a D+.</strong> Everybody agreed that it had to change. They just hadn&apos;t
                    had a chance to align on how yet.
                </p>
            </Chapter>
            <Grades />

            <Chapter title="The research that told us not to build">
                <p>
                    Before this, I&apos;d worked on another Arrive project: testing a new planning tool for companies with{' '}
                    <Term info={TERMS.drivers}>field drivers</Term>. In 19 interviews,{' '}
                    <Term info={TERMS.polite}>people told us it looked nice</Term>. What they actually did told a different
                    story. Many dispatchers still relied on Google Sheets, because other tools felt too complicated or
                    expensive. Those who already had a tool needed it to work with everything else they used.
                </p>
                <p>
                    So we recommended improving the existing driver app instead, and{' '}
                    <strong>Arrive decided not to build the new tool.</strong> Those interviews also gave me a head start on
                    the bigger vision.
                </p>
            </Chapter>

            <Chapter title="Then I showed them what it could be">
                <p>
                    I mapped what I&apos;d learned from those interviews into one flow, and helped our two designers turn it into a first version of the whole vision.
                </p>
                <p>
                    It followed a customer from landing on the website to using the dashboard every day. Then I gave it to
                    the product managers to pull apart.{' '}
                    <strong>They told us what was missing, and which features mattered most.</strong>
                </p>
            </Chapter>
            <Journey />

            <Chapter title="Agreeing on ideas is easy. Choosing is harder">
                <p>
                    Product, Sales and Leadership kept coming back to the same ideas. So we ran a{' '}
                    <Term info={TERMS.prioritize}>feature prioritization activity</Term> in FigJam, where Sales sorted ten of
                    them into must have, should have and nice to have. Then we took the same board to Sales Leaders in the US
                    and EU, and asked what they&apos;d change.
                </p>
                <p>
                    <Term info={TERMS.ev}>EV charging</Term> moved up, because in Europe it&apos;s expected.{' '}
                    <Term info={TERMS.limits}>Parking limits</Term> were set aside for later, until we&apos;d asked more customers.{' '}
                    <strong>That gave both regions one list with three clear levels of priority, ready to become a product
                    roadmap.</strong>
                </p>
            </Chapter>
            <Board />

            <Chapter part title="A roadmap you can click through">
                <p>
                    We turned that list into a prototype, so every team could look at the same thing and react to it. It
                    starts before anyone logs in, on the marketing website, and follows a company all the way to saving money
                    every month.
                </p>
                <p>
                    I planned the flow and wrote the recommendations for each step. Kieran and Bri, the designers on our
                    team, designed the final screens.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="Browse: find the right plan" note="We started outside the app, on the website, because that’s where customers first meet Arrive. It suggests a plan for your industry and makes prices easy to compare.">
                    <Film later size={SCREEN} src="/images/arrive/browse" label="ParkMobile for Business: comparing three plans and creating an account" />
                </Step>
                <Step n={2} title="Onboard: make it self-serve" note="One admin can set up the whole business: add drivers, connect the expense tool they already use, and choose where and when people can park.">
                    <Film later size={SCREEN} src="/images/arrive/onboard" label="Setting up an account: uploading drivers, connecting SAP Concur and choosing parking rules" />
                </Step>
                <Step n={3} title="Configure: go beyond parking" note="One card for parking, fuel, tolls and car washes, with a spending limit for each driver. Sales and leadership both called it a must-have.">
                    <Film later size={SCREEN} src="/images/arrive/configure" label="Issuing mobility cards to drivers from the dashboard, then looking at telematics" />
                </Step>
                <Step n={4} title="Analyze: know what to do next" note="It finds unusual parking and avoidable fines, then shows how to fix them. And it meets you where you are: on desktop, on mobile or in an email digest.">
                    <Film later size={SCREEN} src="/images/arrive/analyze" label="Reports that show spending, unusual parking patterns and fines that could be avoided" />
                </Step>
            </Steps>

            <Chapter title="Same people, same question: from a D+ to an A−">
                <p>
                    At the end, we went back to the seven product managers who had graded their platform a D+, and asked them
                    one more question: if we build all of this, what grade would you give it?
                </p>
                <p><strong>This time, the average was an A−.</strong></p>
            </Chapter>
            <Grades after />

            <Chapter title="It made people excited to go to work">
                <p>
                    The grade was only part of it. Arrive had many product teams, in different markets, each with their own
                    priorities. <strong>Now they could all see where the company was going, and what they&apos;d be building
                    to get there.</strong>
                </p>
                <p>
                    I put what we heard into <a href="/Participant-One-Pager.pdf" target="_blank" rel="noreferrer">one
                    document</a> and shared it with the whole company. The excitement spread past product, too. Marketing was
                    already thinking about how to launch it. And the project turned into long-term work between Craft and
                    Arrive.
                </p>
                <p>
                    I learned that <Term info={TERMS.space}>my job wasn&apos;t to bring the answer</Term>. <strong>It was to get everyone looking at the
                    same picture.</strong>
                </p>
            </Chapter>
            <Reactions />
        </Story>
    );
}
