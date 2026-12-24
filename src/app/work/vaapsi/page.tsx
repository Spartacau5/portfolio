import '@/app/styles/vaapsi.css';
import { Chapter, Step, Steps, Story } from '@/app/components/story/Story';
import { Colors, Hero, Loop, Mend, NowOrWow, Passport, Phones, Ring } from './Scenes';
import { Flow, Site } from './Store';

const IMG = '/images/vaapsi';

/** One big picture. `shape` crops it, `at` says which part to keep. */
function Shot({ src, alt, shape, at }: { src: string; alt: string; shape?: string; at?: string }) {
    return (
        <div className="st-panel vp-shot" style={{ aspectRatio: shape }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/${src}.webp`} alt={alt} width={1672} height={941} loading="lazy" style={{ objectPosition: at }} />
        </div>
    );
}

export default function VaapsiPage() {
    return (
        <Story
            theme="vaapsi"
            facts={[
                ['Role', ['Founding Product Designer']],
                ['Timeline', ['2026 to now, on the side']],
                ['Scope', ['Branding, product design and front end']],
                ['With', ['Vaapsi’s founder and brand team']],
            ]}
        >
            <Hero />
            <Chapter lead title="Shaping a fashion brand that asks you to slow down">
                <p>
                    Vaapsi is a Dutch circular fashion brand. The name means &ldquo;return&rdquo; in Hindi, and that&apos;s the
                    whole idea: clothes you repair, pass on and send back, instead of throwing away.
                </p>
                <p>
                    They approached me to be their <strong>founding product designer</strong>. I helped develop the brand guide
                    with their team, and I design and build the store. I&apos;m still working on it today.
                </p>
            </Chapter>

            <Chapter part title="The brand">
                <p>The two a&apos;s in the middle of the name join into a loop, because nothing here is meant to end.</p>
            </Chapter>
            <Loop />
            <Shot src="mark" alt="The looped a's, sculpted out of stitched blue denim" />

            <Chapter title="Earthy colors for a sustainable brand">
                <p>
                    Vaapsi is about making clothes last, so we wanted colors that feel like they come from nature. Green leads,
                    because it says <strong>sustainable</strong> before you read a word. Rust, terracotta and natural keep it warm.
                </p>
                <p>Green is for the story and the warm tones are for the shop, so you always know which one you&apos;re in.</p>
            </Chapter>
            <Colors />

            <Chapter title="Made to be worn">
                <p>The logo gets sewn, stamped and stitched, so it had to work in thread as well as on a screen.</p>
            </Chapter>
            <Shot src="jeans" alt="A green Vaapsi label stitched to the waistband of a pair of jeans" />
            <Shot src="bag" alt="A green Vaapsi shopping bag in dappled sunlight" />
            <Shot src="hopscotch" alt="Two people in denim playing hopscotch on a bright green set" />
            <div className="vp-two">
                <Shot src="solo" alt="A model in wide-leg jeans leaning back into the light" shape="4 / 5" at="47% 50%" />
                <Shot src="basket" alt="A man smiling, carrying a basket of folded jeans" shape="4 / 5" at="47% 50%" />
            </div>
            <Shot src="duo" alt="Two models in head-to-toe denim on the green set" />

            <Chapter part title="The store">
                <p>
                    Most stores open with a sale. This one opens with five ways to keep your clothes longer, and she points you
                    to each one.
                </p>
            </Chapter>
            <Ring />

            <Chapter title="The parts only Vaapsi needs">
                <p>Every piece has a passport. Scan the label to see what it&apos;s made of and where it&apos;s been.</p>
            </Chapter>
            <Passport />
            <div className="vp-gap" />
            <Steps>
                <Step title="Now or Wow" note="There’s no Buy Now button. If you’re happy to wait a few weeks, you get 10% off.">
                    <NowOrWow />
                </Step>
                <Step title="Mend it, earn points" note="Fix something you own, send a photo, and get points toward your next piece.">
                    <Mend />
                </Step>
            </Steps>

            <Chapter title="The same feeling on every screen">
                <p>I designed and coded the storefront, from the first page to checkout.</p>
            </Chapter>
            <Phones />
            <Site page="pre" />

            <Chapter title="Slow, all the way to checkout">
                <p>
                    Most checkouts try to get you through before you change your mind. This one gives you time to think, and even
                    asks if you&apos;re sure.
                </p>
            </Chapter>
            <Flow />
            <Shot src="crouch" alt="A model in denim crouching on the green set, looking off to the side" />
        </Story>
    );
}
