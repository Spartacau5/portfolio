import '@/app/styles/story-early.css';
import type { Metadata } from 'next';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { HYPEX_MOMENTS, HYPEX_TERMS as TERMS } from '@/app/lib/buddyLines';
import { Final, FirstVersion, Idea, Layout, Mockup, Mood } from './Scenes';

const description = 'The website for an NFT game where sneakerheads could own a piece of a $20,000 pair.';

export const metadata: Metadata = {
    title: 'HYPEX | Arpit Ahluwalia',
    description,
    openGraph: { title: 'HYPEX | Arpit Ahluwalia', description },
};

export default function HypexPage() {
    return (
        <Story
            theme="hypex"
            facts={[
                ['Role', ['Sole UI Designer']],
                ['Timeline', ['July to December 2021']],
                ['With', ['The CMO and two engineers']],
                ['Result', [<><strong>Built and launched</strong> by a team of college students</>]],
            ]}
        >
            <Film bleed size={[1440, 900]} src="/images/hypex/sneaker" say={HYPEX_MOMENTS.blender} label="A purple high-top sneaker I made in Blender, spinning slowly above a wet street full of neon signs" />
            <Chapter lead title="Making a sneaker startup feel like its own universe">
                <p>
                    HYPEX was an <Term info={TERMS.nft}>NFT</Term> trading game for sneakerheads, from a startup in Irvine,
                    California. It was <Term info={TERMS.nights}>my first startup</Term>, and I was the only designer.
                </p>
                <p>
                    I designed their website, working closely with the CMO and two engineers. I also made
                    their social posts and motion graphics, and designed their booth at{' '}
                    <Term info={TERMS.miami}>Decentralized Miami</Term>.
                </p>
                <p>
                    I taught myself Blender for this project, and made the sneaker up there with it. <strong>I wanted HYPEX to feel like
                    somewhere you could go, not just a page you scroll.</strong>
                </p>
            </Chapter>

            <Chapter title="First, what does HYPEX even do?">
                <p>
                    Some sneakers cost more than a car. HYPEX turned them into cards you could collect, and split the
                    expensive ones into pieces, so you could own a bit of a pair you&apos;d never buy.
                </p>
                <p>
                    That&apos;s a lot to explain on a website. <strong>And it had to look good enough for people who really
                    care how things look.</strong>
                </p>
            </Chapter>
            <Idea />

            <Chapter title="They gave me a rough mockup and one strong opinion">
                <p>
                    The CEO and the marketing team had put a few screens together when they started. It gave me the content,
                    and a feel for the style they were after.
                </p>
                <p>
                    Some of it could change. <strong>The <Term info={TERMS.airmag}>Nike AirMag</Term> had to stay.</strong>{' '}
                    Fair enough.
                </p>
            </Chapter>
            <Mockup />

            <Chapter title="The sites I loved felt like places">
                <p>
                    I collected the crypto projects people were following the most. The best ones didn&apos;t feel like web
                    pages. They had weather, characters and light, and you landed somewhere.
                </p>
                <p>
                    <strong>So I took their space idea and went all the way with it,</strong> mixing 3D objects with 2D
                    shapes.
                </p>
            </Chapter>
            <Mood />

            <Chapter title="The investors needed to see something first">
                <p>
                    We didn&apos;t have much time. So before going all out, I got the basics right, and gave our developers
                    something they could build quickly.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="Sort out the layout" note="Gray boxes, real order. What do you need to know first, and what can wait?">
                    <Layout />
                </Step>
                <Step n={2} title="Get a simple version built" note="Enough to explain HYPEX to the investors. They liked it, so I got to keep going.">
                    <FirstVersion />
                </Step>
            </Steps>

            <Chapter part title="Then I got to go to space">
                <p>
                    In the final version, the page is one big scene. Glowing shapes flow from one section into the next, and
                    the sneakers float through it on cards you want to pick up.
                </p>
                <p>
                    <strong>And yes, the first card is an AirMag.</strong>
                </p>
            </Chapter>
            <Final />

            <Chapter title="College students built the whole thing">
                <p>
                    Our developers were still in college, and they turned all of this into a working React site. It isn&apos;t
                    online anymore, but I&apos;m still proud of how much a tiny team pulled off.
                </p>
                <p>
                    This is where I learned to design fast, and to hand over designs that developers could actually build.{' '}
                    <strong><Term info={TERMS.newTech}>A tiny team</Term> with one clear idea can go really far.</strong>
                </p>
            </Chapter>
        </Story>
    );
}
