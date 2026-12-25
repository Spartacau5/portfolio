import '@/app/styles/kalshi.css';
import '@/app/styles/story-early.css';
import type { Metadata } from 'next';
import { LivePrototype } from '@/app/components/LivePrototype';
import { Chapter, Pair, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { JNJ_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Crowd, Downloads, Hero, MotionNote, OldHub, Paths, Peers, PhoneMenu, StoriesFirst, Vote } from './Scenes';

const description = 'Two annual report sites for Johnson & Johnson, organized around the six kinds of people who read them.';

export const metadata: Metadata = {
    title: 'Johnson & Johnson | Arpit Ahluwalia',
    description,
    openGraph: { title: 'Johnson & Johnson | Arpit Ahluwalia', description },
};

export default function JnjPage() {
    return (
        <Story
            theme="jnj"
            facts={[
                ['Role', ['UX Designer (Contract)']],
                ['Timeline', ['September 2021 to February 2022']],
                ['With', [<><a key="chris" href="https://www.linkedin.com/in/christopher-holewski-06745b59/" target="_blank" rel="noreferrer">Christopher Holewski</a>, design lead at JK Design</>]],
                ['Result', [<><strong>8 of 11 people</strong> picked the new menu</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Making Johnson & Johnson’s annual reports work for everyone who reads them">
                <p>
                    Every year, Johnson &amp; Johnson publishes its{' '}
                    <Term info={TERMS.health}>Health for Humanity Report</Term> and a review of its work on diversity,
                    equity and inclusion. They&apos;re really big websites, with <Term info={TERMS.heavy}>a lot of data inside</Term>.
                </p>
                <p>
                    I&apos;d just graduated when I joined <Term info={TERMS.jk}>JK Design</Term>, the agency that makes
                    them. I redesigned both reports for 2021 in partnership with <Term info={TERMS.lead}>their design
                    lead</Term>, covering the research, how each site is organized, and the wireframes for every main page.
                </p>
                <p>
                    <strong>8 of the 11 people we tested with picked the new menu, and both reports shipped.</strong>
                </p>
            </Chapter>

            <Chapter title="Six kinds of people open the same report">
                <p>
                    I thought annual reports were for investors. Then I talked to people at J&amp;J, and learned about
                    everyone else. Someone deciding whether to work there reads it. So does a journalist, and so does a
                    nonprofit looking for a partner.
                </p>
                <p>
                    <strong>They all come with a different question, and it&apos;s the same website for all of
                    them.</strong>
                </p>
            </Chapter>
            <Crowd />

            <Chapter title="The last report had the answers, but you had to dig">
                <p>
                    I started with the 2020 site. A lot of the data people came for sat behind an icon, in one long
                    list of names you&apos;d have to know already.
                </p>
                <p>
                    Then I read reports from 15 other companies. The good ones had the same things in common:{' '}
                    <strong>a simple menu, strong visuals, and one clear story.</strong>
                </p>
            </Chapter>
            <Pair title="What 15 other companies got right" note="I pulled out what each one did well, and used it to agree on a direction with my design lead.">
                <OldHub />
                <Peers />
            </Pair>

            <Chapter part title="A menu where everyone has a place to start">
                <p>
                    I designed two versions. The first stayed close to the 2020 menu, with{' '}
                    <Term info={TERMS.covid}>COVID-19</Term> as its own section. The second used plainer words, and put
                    COVID-19 next to HIV, TB and Ebola.
                </p>
                <p>
                    We showed both to designers at JK and stakeholders at J&amp;J. <strong>8 of 11 picked the
                    second.</strong> COVID was the biggest story of the year, but they didn&apos;t want it to take over
                    everything else.
                </p>
            </Chapter>
            <Vote />

            <Chapter title="Six readers, six ways in">
                <p>
                    Here&apos;s where each of them would start. The names got even plainer in the wireframes, so
                    &ldquo;Responsible Business Practices&rdquo; became &ldquo;Accountability &amp; Innovation&rdquo;.
                </p>
            </Chapter>
            <Paths />

            <Chapter title="Then I wireframed every main page">
                <p>
                    Both reports, on desktop and on a phone. The <Term info={TERMS.wireframe}>wireframes</Term> settled what
                    goes where, and then I worked with JK&apos;s designers as they added the photos, color and final
                    polish.
                </p>
                <p>
                    Along the way, I created 30+ reusable, accessible components, so future reports wouldn&apos;t have to
                    start from scratch.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="The data comes early" note="Investors and ranking bodies can download it near the top of the homepage. No digging.">
                    <Downloads />
                </Step>
                <Step n={2} title="The diversity review leads with people" note="It has a shorter menu, and a wall of stories right on the homepage.">
                    <StoriesFirst />
                </Step>
                <Step n={3} title="Phones get the same menu" note="Same six sections, in the same order. The full report is one tap away.">
                    <PhoneMenu />
                </Step>
                <Step n={4} title="The motion is written down" note="I left notes on the wireframes, so everyone knew what should move and when.">
                    <MotionNote />
                </Step>
            </Steps>

            <Chapter title="Both reports shipped">
                <p>
                    This was one of my first big projects, for one of the biggest companies in the world. The designers at
                    JK and J&amp;J gave me feedback the whole way through, and I learned so much from them.
                </p>
                <p>
                    I learned that a big report isn&apos;t a writing problem or a data problem. <strong>It&apos;s a
                    &ldquo;who&apos;s reading this?&rdquo; problem.</strong>
                </p>
            </Chapter>
            <div className="st-try">
                <LivePrototype preview="/images/jnj/prototype.webp" src="https://xd.adobe.com/embed/32ce8e2d-3443-4736-b743-aecdc1b273fc-679d/" title="Health for Humanity Report wireframe you can click through">
                    The original wireframe. Open the menu, or scroll the page.
                </LivePrototype>
            </div>
        </Story>
    );
}
