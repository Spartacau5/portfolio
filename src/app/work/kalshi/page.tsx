import '@/app/styles/kalshi.css';
import { LivePrototype } from '@/app/components/LivePrototype';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { KALSHI_ADDON, KALSHI_FILM, KALSHI_GUIDE, KALSHI_STORY as SAY, KALSHI_TERMS as TERMS } from '@/app/lib/buddyLines';
import { AskInSlack, DayInAP, Hero, InboxSorts, LenaAsks, OwnPlace, Reply } from './Scenes';
import { Settings } from './Settings';

const IMG = '/images/kalshi';

export default function KalshiPage() {
    return (
        <Story
            theme="kalshi"
            facts={[
                ['Role', ['Sole product designer']],
                ['Timeline', ['Proof of concept in 2 weeks']],
                ['With', [<><Term info={TERMS.nuaav}>Nuaav</Term>, for Kalshi</>]],
                ['Result', [<><strong>Helped win a <span style={{ whiteSpace: 'nowrap' }}>six-figure</span> contract</strong> with a live demo to finance leadership</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Automating Kalshi’s accounts payable inbox with AI">
                <p>
                    <Term info={TERMS.kalshi}>Kalshi</Term> is a prediction market that pays <Term info={TERMS.creators}>creators</Term> to post about it. Every invoice, question
                    and odd scam lands in one shared inbox, and the <Term info={TERMS.ap}>accounts payable</Term> team works through it by hand.
                </p>
                <p>
                    I interviewed that team, shaped the requirements with our CSO, then designed, coded and pitched Tally, an AI
                    agent that works the inbox with them. Our developers built the backend
                    on <Term info={TERMS.azure}>Azure</Term>. <strong>It took two weeks, and it helped win a six-figure contract.</strong>
                </p>
            </Chapter>

            <Chapter title="Paying people was never the hard part">
                <p>
                    <Term info={TERMS.ramp}>Ramp</Term> already does that well. The work is everything around the payment. A
                    team of five shares one Gmail inbox and sorts it by hand, and creators write in constantly, often about
                    more than getting paid.
                </p>
                <p>
                    &ldquo;Is this invoice real?&rdquo; &ldquo;Did we already pay it?&rdquo; &ldquo;Who can approve this extension?&rdquo; Each answer means opening
                    another tab, chasing another person, and a lot of back and forth. A clean invoice is the easy
                    case. <strong>Everything else takes up four to five hours of their day.</strong>
                </p>
            </Chapter>
            <DayInAP say={SAY.day} />

            <Chapter title="Why not just build an add-on?">
                <p>
                    From <Term info={TERMS.research}>my sessions with the team</Term>, I learned they already
                    had <Term info={TERMS.gmelius}>Gmelius</Term>, an add-on inside Gmail. It sorted their emails, but
                    didn&apos;t act on them, and the team never really onboarded its AI features.
                </p>
                <p>
                    So I ruled out another add-on early. We&apos;re an <Term info={TERMS.nuaav}>engineering consultancy</Term>, so we could build something
                    that does the work too: <strong>an agentic workspace that comes already set up</strong>, where the team only steps in
                    when they&apos;re needed.
                </p>
            </Chapter>
            <OwnPlace cues={KALSHI_ADDON} />

            <Chapter part title="Tally reads the email, then does the work">
                <p>
                    An email comes in. Tally works out what&apos;s being asked and verifies the sender against Ramp. Then it
                    drafts the bill in Ramp, and replies to the creator from the team&apos;s own Gmail.
                </p>
                <p>
                    The inbox is laid out like Gmail, so there&apos;s little new to learn. <Term info={TERMS.panel}>The panel on the right</Term> shows
                    exactly what Tally is doing.
                </p>
            </Chapter>
            <Film later cues={KALSHI_FILM} src={`${IMG}/tally`} label="Tally at work: an invoice arrives by email, Tally reads and checks it, drafts the bill in Ramp and replies to the creator" />

            <Chapter title="Tally understands who each request is for">
                <p>
                    Some emails are for accounts payable. Some only <Term info={TERMS.owner}>the partnership owner</Term> can answer.
                    Sometimes a creator just needs help, and a link to the right place. And some aren&apos;t for the team at all.
                </p>
                <p>
                    So the first thing Tally does is work out whose email it is. Then it handles what it can, and passes on the
                    rest.
                </p>
            </Chapter>
            <InboxSorts say={SAY.sorts} />

            <Chapter title="When it needs a person">
                <p>
                    Some emails need a decision, and that isn&apos;t Tally&apos;s to make. So it stops, finds the person who can
                    decide, and brings them in.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="A request beyond AP’s control" note="Lena wants to extend an agreement. Tally understands the question, but the AP team can’t approve it.">
                    <LenaAsks />
                </Step>
                <Step n={2} title="Tally asks the right person" note={<><Term info={TERMS.priya}>Priya</Term> doesn’t need another tool to log into. The question comes to Slack, with an answer ready to send.</>}>
                    <AskInSlack />
                </Step>
                <Step n={3} wide title="Then Lena gets a real answer" note="Priya approves, and the reply goes out on the same email thread. Creators never see Tally’s screens, only its replies, which is why this is my favorite part.">
                    <Reply />
                </Step>
            </Steps>

            <Chapter title="Building trust through control">
                <p>
                    <Term info={TERMS.first}>My first version</Term> waited for a person to approve every step. The team liked it, but our CSO reminded me the
                    point was automation. So I flipped it: <strong>Tally acts by default, stops when it isn&apos;t sure, and shows
                    every step it takes.</strong>
                </p>
                <p>
                    It&apos;s hard to step in once an AI is halfway through a job, so the team sets the limits first. Each kind
                    of work has a switch. Leave it on, and Tally handles it. Turn it off, and Tally gets everything ready, then
                    waits for a person.
                </p>
            </Chapter>
            <Settings />

            <Chapter title="I showed it working, live">
                <p>
                    I presented the solution and <Term info={TERMS.demo}>ran the demo</Term> for Kalshi&apos;s finance leadership. I played the creator, sending
                    emails with different requests, and walked through how Tally handled each one: replying to the creator,
                    creating the bill in Ramp, or asking someone in Slack and getting their approval in real time.
                </p>
                <p>
                    <strong>It helped win a six-figure contract.</strong> We start building in January, and this prototype is <Term info={TERMS.spec}>the spec</Term>. I&apos;ve changed some of the workflows,
                    layouts and information here to keep the real ones confidential.
                </p>
                <p>
                    <strong>The target is for Tally to handle <Term info={TERMS.target}>90% of inbox requests</Term>.</strong> The
                    team gets to spend its time on the part that needs judgment.
                </p>
                <p>
                    I learned a lot about designing for agents: when to bring in a person, when to let the system handle it, and how
                    to show a full record of everything it did. I also learned how to pitch with <Term info={TERMS.smaller}>a working product</Term>, not just
                    slides.
                </p>
            </Chapter>
            <div className="st-try">
                <LivePrototype dark preview="/images/kalshi/prototype-dark.webp" src="/prototypes/tally/index.html?theme=dark" title="Tally prototype: nine scenarios you can click through" guide={KALSHI_GUIDE}>
                    I also made a dark mode to try out.
                </LivePrototype>
            </div>
        </Story>
    );
}
