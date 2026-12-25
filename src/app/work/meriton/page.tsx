import '@/app/styles/kalshi.css';
import Link from 'next/link';
import { LivePrototype } from '@/app/components/LivePrototype';
import { Chapter, Film, Step, Steps, Story } from '@/app/components/story/Story';
import { Term } from '@/app/components/story/Term';
import { KALSHI_TERMS, MERITON_FILM, MERITON_TERMS as TERMS } from '@/app/lib/buddyLines';
import { AuditTrail, SixAgents } from './Agents';
import { EmailChase, Hero, PoMatch, SplitPdf, TeamsCard, TwoViews } from './Scenes';

export default function MeritonPage() {
    return (
        <Story
            theme="meriton"
            facts={[
                ['Role', ['Sole product designer']],
                ['Timeline', ['Proof of concept in 6 weeks, then 2 more months of development']],
                ['With', [<><Term key="nuaav" info={KALSHI_TERMS.nuaav}>Nuaav</Term>, for <Term info={TERMS.meriton}>Meriton</Term></>]],
                ['Result', [<><strong>Shipped, and in use</strong> by their accounts payable team</>]],
            ]}
        >
            <Hero />
            <Chapter lead title="Helping Meriton’s accounts payable team automate reconciliation">
                <p>
                    <Term info={TERMS.meriton}>Meriton</Term> is a billion-dollar network of heating and cooling companies
                    across the US. Suppliers send them thousands of invoices, and the finance team checks each one against{' '}
                    <Term info={TERMS.po}>what was ordered</Term> before paying it.
                </p>
                <p>
                    I spoke to a few people on that team to understand their pain points. Then I <Term info={TERMS.northStar}>designed</Term> and
                    prototyped <Term info={TERMS.mars}>MARS</Term>, a workspace where AI agents do the checking.{' '}
                    <strong>Two weeks in, that prototype helped win the contract.</strong>
                </p>
                <p>
                    From there, our developers built it as a standalone app <Term info={TERMS.teams}>inside MS Teams</Term>, so it&apos;s already part of
                    the workspace Meriton uses. <strong>It&apos;s now shipped, and their team is using it.</strong>
                </p>
            </Chapter>

            <Chapter title="Finding the mistake is easy. Finding out why is the real work">
                <p>
                    Say an invoice is $77.80 over. Finance can see that right away. What they can&apos;t see is why.
                    &ldquo;Did the price go up?&rdquo; &ldquo;Did someone order more over the phone?&rdquo; &ldquo;Did someone add
                    to the original order?&rdquo;
                </p>
                <p>
                    The person who knows is in <Term info={TERMS.sales}>sales</Term>, because they made the deal. So finance
                    sends an email, maybe a ping on MS Teams, and waits. Every day of waiting brings the delivery date closer.{' '}
                    <strong>Delays cost money, and across thousands of invoices, that adds up fast.</strong>
                </p>
            </Chapter>
            <EmailChase />

            <Chapter part title="MARS has an agent for every step">
                <p>
                    An invoice comes in by email. The <strong>inbox agent</strong> finds it, the <strong>parsing agent</strong>{' '}
                    reads the PDF, and the <strong>comparison agent</strong> checks every line against the order.
                </p>
                <p>
                    If something&apos;s off, the <strong>discrepancy agent</strong> flags it, and the <strong>MS Teams
                    agent</strong> asks the right person. The <strong>audit agent</strong> records all of it.
                </p>
            </Chapter>
            <Film later cues={MERITON_FILM} src="/images/meriton/film" label="MARS at work: an invoice arrives, MARS compares it with the purchase order, asks sales about two lines in MS Teams, and finance approves it once sales has answered" />

            <Chapter title="Six agents, one job each">
                <p>
                    Each agent takes in one thing and hands over another. That makes it easy to see where an invoice is, and
                    which agent to fix if something goes wrong.
                </p>
            </Chapter>
            <SixAgents />

            <Chapter title="When AI decides, and when it asks">
                <p>
                    This was the hardest part to design. My rule became simple: <strong>if the answer is in a document, MARS
                    finds it. If it&apos;s in someone&apos;s head, MARS asks them.</strong>
                </p>
                <p>
                    Small differences, under <Term info={TERMS.limit}>a limit finance sets</Term>, just get a note. And MARS
                    never approves a payment by itself.
                </p>
            </Chapter>
            <Steps>
                <Step n={1} title="When it’s sure, it does the work" note="A supplier sends four invoices in one PDF. MARS splits them up and reads each one.">
                    <SplitPdf />
                </Step>
                <Step n={2} title="When it’s fairly sure, it suggests" note="This order number doesn’t exist, but a very close one does. MARS shows why, and finance confirms.">
                    <PoMatch />
                </Step>
                <Step n={3} title="When only a person knows, it asks" note="Nobody wrote down why the invoice is $77.80 over. Priya made the deal, so the question goes to her, with everything she needs to answer it.">
                    <TeamsCard />
                </Step>
                <Step n={4} title="Whatever happens, it keeps a record" note="The audit agent logs every step, and whether an agent or a person did it. Months later, anyone can see why an invoice was paid.">
                    <AuditTrail />
                </Step>
            </Steps>

            <Chapter title="Why put it inside MS Teams?">
                <p>
                    Finance works through invoices all day. Sales just wants to answer one question and get back to selling.
                    I didn&apos;t want them to need another tool for that, and one screen couldn&apos;t work for both.
                </p>
                <p>
                    So we deployed my proof of concept as its own app inside MS Teams, where they already talk to each other.{' '}
                    <strong>It&apos;s one workspace, and each side sees only what they need.</strong>
                </p>
            </Chapter>
            <TwoViews />

            <Chapter title="From prototype to a tool their team uses">
                <p>
                    Two weeks into the proof of concept, we <Term info={TERMS.pitched}>pitched Meriton</Term> a working prototype, and it helped us win the
                    contract. They then invested in two more months of development, which gave us the time to refine MARS from
                    an early concept into <strong>a shipped product that their accounts payable team uses today.</strong>
                </p>
                <p>
                    I learned that there&apos;s a limit to how much you should automate. AI doesn&apos;t need to know every
                    answer. <strong>People trust a system that says when it isn&apos;t sure, and brings in the right
                    person.</strong> I took that idea further in <Link href="/work/kalshi">Tally, for Kalshi</Link>.
                </p>
            </Chapter>
            <div className="st-try">
                <LivePrototype preview="/images/meriton/prototype.webp" src="/prototypes/mars/index.html" title="MARS prototype: six scenarios you can click through">
                    Six invoices, all made up.
                </LivePrototype>
            </div>
        </Story>
    );
}
