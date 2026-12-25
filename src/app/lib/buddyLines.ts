/**
 * What Arpit's hover buddy says on each work card. Written the way I'd say it
 * out loud to someone looking over my shoulder: the bit of context the title
 * and subtitle don't give you. Keep client-confidential details out — this is
 * public (stick to what's on the resume).
 *
 * **Bold** sparingly: one (at most two) impactful number or claim per line.
 * Never inside recommendations — those are other people's words.
 */

export const CARD_LINES = {
  kalshi:
    'Kalshi’s finance team was working through payment emails by hand, so I designed an agent that does the busywork and asks when it isn’t sure. Two weeks from first idea to pitch, and it **helped us win the contract**.',
  meriton:
    'Meriton’s invoice problems kept bouncing between finance and sales over email. Now review, PO matching and the back-and-forth all live in one place, right inside MS Teams. It’s shipped, and their team is **using it now**.',
  standardChartered:
    'An AI co-advisor for the bank’s relationship managers: six agents behind one conversation that preps them for client meetings and coaches them live. It just got approved for a **15-person pilot**, which I’m pretty proud of.',
  zoominfo:
    'This was right when ChatGPT landed. We asked, what if you could just type what you want instead of learning all our filters? In our timed test, people searched **27% faster**.',
  arrive:
    'Arrive’s US and EU teams each had their own plan. We went in to test one product idea, and the interviews told us **not to build it**. That changed what went on the roadmap. So many sticky notes.',
  tashvi:
    'My own side project. Jewelers sketch on paper, so I built a tool that turns those sketches into photoreal renders in seconds. I designed it and wrote the code.',
  jnj:
    'One of my first big projects, right out of school. I redesigned how J&J presents its ESG and DEI reports, and **8 of 11 people** we tested picked the new menu. High stakes, a lot of data, and I learned a ton.',
  easypark:
    'Fun twist on this one: I set out to validate a parking planner for fleet managers, and the research said drivers had the bigger problem. So we paused the MVP and went wider. Sometimes the win is not building it.',
  vaapsi:
    'Most stores want you to buy now. This one gives you **10% off** if you wait. I’m their founding product designer, so I help shape the brand, design the store, and write the code too.',
  ballKnowledge:
    'My friends and I play trivia games on FaceTime every Saturday, so I built us one. Give a **rarer answer**, score a better goal. Yes, there’s a scorpion kick.',
} as const;

/** Cards only speak once the cursor rests on them, so sweeping across the grid stays quiet. */
export const CARD_DELAY_MS = '380';

/** More page cards. */
export const MORE_LINES = {
  hypex:
    'My first startup gig. An NFT game for sneakerheads, so the brief was basically “make it feel like the future.” I went full space-galaxy and kept their beloved Nike AirMag.',
  mountSinai:
    'A UI project for an incident-reporting app used by hospitals in Africa. The whole goal: reporting a problem should take less time than ignoring it.',
  studyBuddy:
    'It watches (politely) through your webcam and nudges you when your phone shows up. We built it because we needed it. Shoutout FL Chan.',
  microsoft:
    'Six months with Microsoft’s Inclusive Design team, designing an AI assistant for specialized teachers. Seven co-design sessions, so the teachers basically designed it with us.',
  ekko:
    'My Parsons capstone: an AI copilot for nonprofits. I run one myself, so I know how much gets done with how little.',
  offprint:
    'Every AI prompt has a carbon cost. This Chrome extension predicts yours before you hit send, and helps you lower it. Guilt-free prompting, almost.',
  aiWaste:
    'Point your camera at something and it tells you if it’s recyclable. Computer vision, a webcam, and a lot of testing on my own fridge.',
  photography:
    'Shot around Powelton Village back in my Drexel days. Black and white makes Philly look even more dramatic.',
  ragaBeats:
    'My childhood friend and I have been making music together for ten years. Hit play, “Run” is a good place to start.',
  gaming:
    'Yes, **top 0.3% in COD**. But beating Elden Ring twice is the real flex.',
} as const;

/** Home page, header and footer. */
export const SITE_LINES = {
  name: 'Pronounced **R-pit A-ah-loo-wall-ya**.',
  available:
    'I’m looking for a **full-time product design role** in New York.',
  // Two rows at CONNECT_WIDTH: the email finishes the second row instead of wrapping alone.
  connect:
    'Reach out to me on LinkedIn, it’s the fastest way to reach me.\nYou can also email me at **arpit.ahluwalia1@gmail.com**.',
  khanda:
    'That’s the Khanda, a symbol of my Sikh faith. It keeps me grounded in **Chardi Kala**: staying positive and optimistic, no matter what.',
  footer:
    'Come again!',
} as const;

/** Fits the Connect line in exactly two rows (measured in the site font). */
export const CONNECT_WIDTH = '440';

/** About page: the photo, plus a different angle on each role than the work cards give. */
export const ABOUT_LINES = {
  photo: 'Yeah, the sun was bright that day. Missing it right now, particularly.',
  // Experience
  nuaav: 'An engineering consultancy. I talk to the client’s team, design the product, build the front end, and help pitch it. Yes, I designed their website too.',
  vaapsi: 'A Dutch circular fashion brand: clothes you can wear, resell and recycle. I’m designing the store and building the front end.',
  tashvi: 'My own startup. We turn jewelry sketches into photoreal renders in seconds, and I design and build all of it.',
  arrive:
    'My first time doing strategy at this scale: research that shaped a two-year roadmap for a **$1B+ mobility company** in 90+ countries. I loved every workshop of it.',
  zoominfo:
    'Where I got serious about AI. I co-designed conversational search right as ChatGPT landed, for a platform **35,000 companies** use to sell.',
  jnj:
    'My first big enterprise client, right out of Drexel. A **Fortune 50** company, global ESG reporting, and a design system I grew by 30+ components.',
  hypex:
    'My first startup. A tiny team, a big web3 vision, and the place I learned to design fast and hand off clean.',
  // Leadership
  aiga: 'Selected as a mentor for AIGA NY’s 2026 Applied Mentorship Program. Paying forward what my own mentors did for me.',
  hackai:
    'I judged the Best Use of Figma track at HackAI 2026. The students came up with some seriously cool solutions.',
  figma:
    'As Figma’s Campus Leader at Parsons, I built a community of **1,000+ designers** and mentored 500+ of them, running sessions on how to get the most out of Figma.',
  tedx: 'I helped **bring TEDx back to Drexel** after eight years away. Getting it off the ground as students was a whole production.',
  // Community
  prabhkiseva:
    'I started this nonprofit in Pottstown during COVID. Six years later we still run monthly drives, with **200+ hot meals** every time.',
  artmate:
    'A meetup I co-founded for artists and design-curious people. Interactive sessions, a lot of making, zero pressure.',
  // Awards
  figbuild: '**We won at Parsons** and finished in the top 10 of 250+ teams at FigBuild 2025, Figma’s first national hackathon. Still one of my proudest weekends.',
  ideo: 'IDEO U’s AI × Design Thinking course: a structured way to bring AI into the design process without losing the human part.',
} as const;

/**
 * Inside case studies: one line that backs up a number, and one "favorite
 * moment" per study. Attached to figures and stats only, never body text.
 */
export const CASE_LINES = {
  zoominfoStat:
    'The two who said no really loved their filters. Honestly, fair enough. Good thing we gave them a switch.',
  zoominfoFavorite:
    'My favorite detail: even turning the new homepage off asked you why. The people who opted out were data too.',
  arriveStat:
    'Same product leaders, same rubric, before and after seeing the vision. **D+ to A−** is their grade, not mine.',
  arriveFavorite:
    'Favorite moment: three workshops with very different priorities landing on one shared roadmap.',
  jnjStat:
    'Small test, honest number: **8 of 11** designers and J&J stakeholders picked version B for its plainer language. They also didn’t want COVID as its own section.',
  jnjFavorite:
    'Favorite part: one report, six very different readers, from investors to future employees. Designing for all of them at once taught me a lot about hierarchy.',
  hypexFavorite:
    'Favorite part: our whole dev team was college students, and they shipped this space-galaxy vibe in React. Scrappy in the best way.',
  microsoftFavorite:
    'My favorite part was the co-design sessions. Seeing teachers shape their own AI assistant beat any idea we walked in with.',
} as const;

/** One thought per picture in the short Kalshi story. */
export const KALSHI_STORY = {
  day: 'The more I listened, the less it was about paying people. It was the emails around it.',
  sorts: 'The question I kept coming back to was what we actually need a person for.',
} as const;

/** What he says while the two recordings play: the idea behind each part, not the steps on screen. Times are seconds into the video. */
export const KALSHI_FILM = [
  { at: 0.4, say: 'Every invoice lands in one shared inbox. The team can open any email and see how Tally is handling it.' },
  { at: 4, phoneAt: 4.6, say: 'Tally reads the email and the PDF to understand what’s being asked, then checks it against Ramp.' },
  { at: 8, phoneAt: 9, say: 'It’s connected to Ramp, so once everything matches, it can create the bill there itself.' },
  { at: 11.4, phoneAt: 15.6, say: 'Then it replies from the team’s own Gmail, so the creator knows the invoice arrived.' },
];
/** Why Tally isn't an add-on, one line per frame. Times are seconds into the loop. */
export const KALSHI_ADDON = [
  { at: 0.4, say: 'Gmelius sorted their emails, but someone still had to act on every one. Its AI features never got set up.' },
  { at: 6.6, say: 'An add-on is at the mercy of Gmail. Any layout change could break it, and we’d need a team just to keep fixing it.' },
  { at: 13.1, say: 'Tally comes fully integrated with the tools they already use, set up and ready to go.' },
];

/** Words a visitor might not know. He explains them on hover; the ones with a link also go there. */
export const KALSHI_TERMS = {
  // Behind the scenes: what it was like to make, not what a word means
  first: {
    say: 'I built it over a weekend, then kept showing it to the team and changing it.',
  },
  panel: {
    say: 'At first I wasn’t sure where Tally should live. A chat in the middle? An inbox they already knew made more sense.',
  },
  demo: {
    say: 'Nothing was faked. Ramp was really connected, and it created **real bills** in our test accounts. I did a lot of practice runs.',
  },
  smaller: {
    say: 'If I did it again, I’d start smaller. I was designing the whole product when the pitch only needed a few great flows.',
  },
  kalshi: {
    say: 'Kalshi lets people trade on what happens next. Will it rain tomorrow? Will the Fed cut rates? Every market is a **yes or no** question.',
    href: 'https://kalshi.com',
  },
  creators: {
    say: 'People with an audience on places like X, Instagram and TikTok. Kalshi asks them to post about an upcoming event, like an election. They agree on a rate, make the posts, then send an invoice.',
  },
  ap: {
    say: 'The people who pay a company’s bills. **AP** for short. They make sure an invoice is real, correct and approved before any money moves.',
  },
  ramp: {
    say: 'Ramp is a tool for finance teams. It handles company cards, approves bills and pays them. Here, it’s where the money actually goes out.',
    href: 'https://ramp.com',
  },
  research: {
    say: 'At least five one-hour calls: what their day looks like, what slows them down, and what none of their tools cover yet.',
  },
  gmelius: {
    say: 'Gmelius is an add-on that sits inside Gmail. It turns one address into a **shared inbox**, so a team can tag emails, leave notes and hand them to each other. It has AI assistants too.',
    href: 'https://gmelius.com',
  },
  owner: {
    say: 'The person at Kalshi who works with that creator. They know what was agreed, so accounts payable has to go and ask them.',
  },
  rules: {
    say: 'Things the team has already decided, like what counts as a signature or a duplicate. Same question, same answer, every time.',
  },
  azure: {
    say: 'Azure is Microsoft’s cloud. It’s where the behind-the-scenes part of Tally runs. That was our developers. What you see, and how it behaves, was me.',
    href: 'https://azure.microsoft.com',
  },
  lookalike: {
    say: 'It’s a common scam. Pretend to be someone the company already pays, then ask them to change the bank details.',
  },
  priya: {
    say: 'Priya is the one who works with Lena, so she’s the one who’d know. She’s made up, like everyone else in these screens.',
  },
  w9: {
    say: 'A **W-9**. It’s the US tax form a company needs from the people it pays, and it has to be properly signed.',
  },
  target: {
    say: 'It’s an estimate. We gathered the different kinds of requests their team gets, and worked out how much of that we believe Tally can automate.',
  },
  spec: {
    say: 'A spec tells developers what to build, and it’s usually a long document. This one you can click through.',
  },
  nuaav: {
    say: 'Nuaav is an engineering consultancy. I did this project with them. Fun fact: I also designed the Nuaav website.',
    href: 'https://www.nuaav.com',
  },
} satisfies Record<string, { say: string; href?: string }>;

/** What he says beside the prototype's scenario list, and as each scenario plays. One entry per button, in order. */
export const KALSHI_GUIDE = {
  selector: '.side-children.tour button',
  status: '.parsing-steps li.done, .as-hero, .action-bar',
  hello: 'You can click through any of these. Each one is a different kind of email.',
  pick: 7,
  nudge: 'Try **No PDF** next. Leo typed the invoice into an email.',
  lines: [
    'This is a typical invoice. The team can open it and see how Tally handles it.',
    'People often ask about the same payment more than once. Tally reads all of those emails together.',
    'Some questions aren’t for accounts payable. This one is about a contract.',
    'This invoice is for someone who isn’t in Ramp yet, so there’s some setup first.',
    'A known creator is writing from a new address. It could be real, or it could be a scam.',
    'This invoice is missing details the team needs before it can be paid.',
    'This looks like a creator they know, but the address is one letter off.',
    'Sometimes there’s no PDF, just the details typed into an email.',
    'Duplicates are common. This creator sent an invoice again, with a change.',
  ],
  cues: [
    [
      ['On it: send', 'Everything matches, and Tally is connected to Ramp, so it creates the bill there itself.'],
      ['Handled', 'It also replied from the team’s Gmail, to confirm the invoice arrived.'],
    ],
    [
      ['ping Priya', 'It can see in Ramp that the payment needs an approval, so it asks that person in Slack.'],
      ['Waiting on Priya', 'The creator gets an update right away, and another once it’s approved.'],
      ['Handled', 'All seven emails end up with one clear answer.'],
    ],
    [
      ['send Priya', 'Tally finds the person who manages the partnership, and sends them a draft reply in Slack.'],
      ['Reply to Lena', 'Once they send it, the reply goes out on the same email thread.'],
    ],
    [
      ['who gets paid', 'Tally checks with someone who knows them, then starts their setup in Ramp.'],
      ['Waiting on Nina', 'The creator finishes the setup, and Tally keeps track of it in the meantime.'],
      ['Handled', 'Once that’s done, the invoice goes through like any other.'],
    ],
    [
      ['confirm the new address', 'So Tally checks with the address already on file before it does anything else.'],
      ['send TG-224', 'It’s confirmed, so the bill goes into Ramp and the creator gets a reply.'],
    ],
    [
      ['ask Sam', 'Tally asks for all of them in one reply, so there’s less back and forth.'],
      ['hand-signed', 'The new form is signed by hand, which Tally can’t verify. That part goes to a person.'],
    ],
    [
      ['Not fraud', 'Tally treats it as likely fraud. It holds the email, doesn’t reply, and leaves the decision to a person.'],
    ],
    [
      ['Matching leo', 'Tally turns those details into an invoice the team can check.'],
      ['create the bill', 'From there it’s the usual flow: a bill in Ramp, then a reply from the team’s Gmail.'],
    ],
    [
      ['flag HL-0917', 'Tally finds the original in Ramp, so it doesn’t get paid twice.'],
      ['ask Harper', 'The extra work still needs paying, so it asks for a separate invoice for that.'],
    ],
  ] as [string, string][][],
};

/** Case studies wait a bit longer: commentary should feel like a treat, not a pop-up. */
export const CASE_DELAY_MS = '600';

/** About page photo strip — the story behind each picture. */
export const GALLERY_LINES = {
  aiga: 'AIGA NY picked me as a 2026 mentor. Helping early-career designers find their footing is honestly my favorite kind of work.',
  figbuild: 'FigBuild, Figma’s first national hackathon. Our team **won at Parsons** and finished in the top 10 of 250+ teams. Click through for the whole story.',
  campus: 'As Figma’s Campus Leader at Parsons, I grew this into a community of **1,000+ designers**: workshops, events, and a lot of Figma help sessions.',
  prabhkiseva:
    'That’s Prabh Ki Seva, the nonprofit I started during COVID. Every month we serve **200+ hot meals** in Pottstown, six years and counting.',
} as const;

/**
 * The rest of each LinkedIn recommendation: a passage the quote on the page
 * doesn't already show, verbatim from the recommendation (Feb 2024, Amir Nov 2023).
 * Said by the recommender's own face on hover.
 */
export const RECOMMENDATION_MORE = {
  kevin:
    'Arpit is an exceptionally talented and dynamic designer. In our collaboration on various projects, I’ve had the privilege of working alongside him, particularly in user research and design for interconnected product domains.',
  vineet:
    'As an engineer, I had a great time working with Arpit. Arpit also has excellent communication skills which makes collaborating with him very easy.',
  or: 'I had the pleasure of working with Arpit, and I can confidently say that he is a standout team member. Arpit possesses a fantastic personality paired with high motivation, making him a wonderful asset to any team.',
  jeremy:
    'He brings a customer-centric approach to his work while maintaining the overall brand’s look and feel. For example, Arpit and I worked on adding SMS functionality to ZoomInfo’s TalentOS platform and the designs he made were simply amazing.',
  emily: 'Arpit has great energy, and he was a pleasure to work with.',
  // Kieran's Slack shoutout, the part not shown on the page
  kieran:
    'He presented research plans to EasyPark leadership, has been navigating uncertainty within the client’s roadmap, and confidently conducting user interviews, all without missing a beat. Glad to have you on the team!',
  amir: 'I’ve had the privilege of working closely with Arpit for nearly two years, and I wholeheartedly recommend him as an exceptional UX/UI designer. His collaborative nature, strong communication skills, and deadline-oriented approach make him an invaluable asset to any team.',
} as const;

/** Meriton: what he says while the recording plays. Times are seconds into the video. */
export const MERITON_FILM = [
  { at: 0.4, say: 'Supplier emails land in MARS. It opens the invoice and reads every line.' },
  { at: 6.7, phoneAt: 7.1, say: 'Then it puts the invoice next to the purchase order, and marks the lines that don’t match.' },
  { at: 11, phoneAt: 12.2, say: 'Two lines are off, and no document says why. So it asks the person in sales who made the deal.' },
  { at: 16, phoneAt: 17.2, say: 'Priya answers right in MS Teams. There’s nothing new to log into, and nothing to forward.' },
  { at: 21.4, phoneAt: 23.9, say: 'Her answer is back on the invoice, and finance makes the final call.' },
];
/** Why it lives in MS Teams. Times are seconds into the loop. */
export const MERITON_VIEWS = [
  { at: 0.4, say: 'Finance gets the whole invoice, because checking invoices is their day.' },
  { at: 4.2, say: 'Sales gets one question, with just enough to answer it.' },
  { at: 8.3, say: 'It’s the same invoice, so the answer shows up for finance right away.' },
];
export const MERITON_TERMS = {
  northStar: { say: 'Ramp was my **north star** here. I spent hours studying how they make finance work feel simple.' },
  teams: { say: 'A nice bonus: Teams already has a mobile app, so sales can answer from their phone.' },
  pitched: { say: 'One of my first projects at Nuaav. It taught me to plan for the pitch first, then perfect the design.' },
  mars: { say: 'It stands for **M**eriton **A**gentic **R**econciliation **S**ystem. Reconciliation just means checking that what you’re billed matches what you ordered.' },
  meriton: { say: 'They connect the companies that make heating and cooling equipment with the people who put it in buildings.', href: 'https://meriton.com' },
  po: { say: 'That’s a **purchase order**, or PO. It’s the record of what was agreed, and at what price.' },
  sales: { say: 'They agree the deal with the supplier, sometimes over the phone. So they know things the paperwork doesn’t.' },
  limit: { say: 'A few cents of rounding isn’t worth anyone’s time. Finance decides how big a difference has to be before it’s worth a question.' },
} satisfies Record<string, { say: string; href?: string }>;

/** J&J: one thought per picture, and the words he explains. */
export const JNJ_MOMENTS = {
  readers: 'My favorite part of this one. Six very different people open the same report, so I had to think hard about **what comes first**.',
  vote: 'Small test, honest number: **8 of 11** designers and J&J stakeholders. They liked the plainer words, and they didn’t want COVID as its own section.',
  motion: 'The green flags are notes for the team. A wireframe doesn’t move, so I wrote down how it should.',
} as const;

export const JNJ_TERMS = {
  lead: { say: 'The core design team was just the two of us, so I got to work on a bit of everything.' },
  heavy: { say: 'This is what I’m proudest of: making **heavy material easy to follow**, without losing the detail experts need.' },
  health: { say: 'It’s how J&J reports on what it’s doing for people and the planet, with the data to back it up. They publish one **every year**.', href: 'https://healthforhumanityreport.jnj.com' },
  jk: { say: 'A design agency that has worked with J&J for a long time. I joined them for this project.', href: 'https://www.jkcommsagency.com' },
  covid: { say: 'J&J was working on a COVID vaccine at the time, so it was a huge part of the story. We wanted **the work to speak for itself**.' },
  wireframe: { say: 'A page with the design taken out: gray boxes, real structure. It’s the cheapest time to find out something is in the wrong place.' },
} satisfies Record<string, { say: string; href?: string }>;

/** HYPEX: one thought per picture, and the words he explains. */
export const HYPEX_MOMENTS = {
  blender: 'I taught myself Blender for this project. I could watch this thing spin all day.',
  team: 'Look for the team page. That’s me at the bottom, with the beard.',
  final: 'Favorite part: our whole dev team was college students, and they shipped this space vibe in React. Scrappy in the best way.',
} as const;

export const HYPEX_TERMS = {
  nights: { say: 'One of three jobs I had at the time. Some of the team was in China, so a lot of this was designed at night.' },
  newTech: { say: 'NFTs get a lot of shade, but I love experimenting with new tech. This one taught me to learn a whole new world, fast.' },
  nft: { say: 'A digital item with proof that it’s yours. With HYPEX, each one was tied to a **real pair of sneakers**.' },
  miami: { say: 'One of the biggest startup events for crypto projects at the time.' },
  airmag: { say: 'The self-lacing sneakers from **Back to the Future Part II**. Nike released a real pair in 2011, and sneakerheads never got over it.' },
} satisfies Record<string, { say: string; href?: string }>;

/** Microsoft: one thought per picture, and the words he explains. */
export const MICROSOFT_MOMENTS = {
  wand: 'We ran these on a shared Miro board, so the teachers could move things around themselves. **Seven sessions** in all.',
  notes: 'While it reads your notes, it tells you what happens to them. With kids’ information, that can’t be buried in the settings.',
} as const;

export const MICROSOFT_TERMS = {
  studio: { say: 'It’s called the **External Engagement Studio**. A real company brings a real problem, and you work on it together for the semester.' },
  specialist: { say: 'Teachers who work with kids on one thing, like English as a second language (ESL) or speech. They often see kids from lots of different classes.' },
} satisfies Record<string, { say: string; href?: string }>;

/** ZoomInfo: what he says over the recording, and the words he explains. */
export const ZOOMINFO_FILM = [
  { at: 0.4, say: 'This is the old homepage. The switch at the top let people try the new one, and go back whenever they liked.' },
  { at: 5, say: 'We cut it down to one box and two examples. The examples show you how to ask, so there’s nothing to learn first.' },
  { at: 12, say: 'It’s the same results page as before. The filters on the left were just filled in from the sentence.' },
];
/** One per panel: what can go wrong when people can type anything. The fourth panel uses `zoominfoFavorite`. */
export const ZOOMINFO_MOMENTS = {
  faster: 'I was hoping for 40, maybe even **50%**. But it was early days, and we were all still learning how to talk to AI.',
  short: 'The easy part is when it works. If you can type anything, anything can go wrong, so **most of the design work** went into these moments.',
  close: 'Sometimes you’d ask for something too broad. The next step should be a small edit, not starting over.',
  wrong: 'And sometimes it just misunderstood you. Even then, I wanted people to have a clear next step.',
} as const;
/** The old homepage turning into the new one. Times are seconds into the loop. */
export const ZOOMINFO_OLD_HOME = [
  { at: 0.4, say: 'This was our homepage. Over the years, our team of 80 designers kept adding widgets we thought people wanted.' },
  { at: 5.1, say: 'But most people skipped all of it, and went straight to search.' },
  { at: 8.9, say: 'So we made search the new homepage, powered by an AI model that understands plain language.' },
];
export const ZOOMINFO_TERMS = {
  argued: { say: 'I was one of the least experienced designers in the room, so speaking up took some nerve. Next time, I’d do it sooner.' },
  zoominfo: { say: 'Think of it as a giant, searchable directory of companies and the people who work there.', href: 'https://www.zoominfo.com' },
  world: { say: 'About **35,000 companies** use it. When I joined in 2022, it was one of the biggest go-to-market tools out there, with more than **80 UX designers** across the globe.' },
  filters: { say: 'Industry, revenue, headcount, job title, buying signals, and plenty more. They’re powerful together, but it got complicated fast.' },
  salesos: { say: 'Salespeople use it every day to find companies and build lists. The homepage is the first thing they see, so this changed **how they start every search**. No pressure.' },
  model: { say: 'It picks out the important parts of a sentence, like an industry or a revenue number, and matches each one to a filter.' },
  signals: { say: 'Hints that a company might be ready to buy. For example, a lot of its people are suddenly reading about cybersecurity.' },
} satisfies Record<string, { say: string; href?: string }>;

/** Arrive: the words he explains. */
export const ARRIVE_TERMS = {
  interviews: { say: 'Field drivers are hard to reach, so we posted on **Craigslist**. More than 200 people replied, and I ran the whole thing, from surveys to gift cards.' },
  workshops: { say: 'I planned these with our research director. I’d sat in on the interviews, so I could bring every side into the room.' },
  polite: { say: 'When you’re paid for an interview, you tend to be polite. So I paid more attention to **what people did** than what they said.' },
  space: { say: 'If I did it again, I’d leave more space between interviews. I packed them in, and leaned on the recordings to catch up.' },
  arrive: { say: 'It used to be called **EasyPark Group**. If you’ve paid for parking on your phone, it was probably through one of their apps.', href: 'https://arrive.com' },
  regional: { say: 'Cities decide who gets to run their parking. So the quickest way into a new place is to **buy the company** that already has the rights there.' },
  craft: { say: 'A product agency. I joined them as a contractor for this project, on a team of two researchers and two designers.', href: 'https://www.madebycraft.co' },
  drivers: { say: 'Not just anyone who drives. These are people who drive **for work**, like electricians and HVAC technicians.' },
  business: { say: 'It’s for companies whose people drive for work. They get one place to manage drivers, vehicles and what everyone spends on parking.' },
  prioritize: { say: 'Two groups, ten features, one board. When everything feels like a must-have, sorting it together **forces the real conversation**.' },
  ev: { say: 'Regulation is pushing European companies toward electric, so customers there expect it. In the US, fewer fleets have switched, so it felt **less urgent**.' },
  limits: { say: 'These let a company control where and when its drivers can park. Handy in a pricey city like **Paris**, but day to day, not many customers seemed to use them.' },
} satisfies Record<string, { say: string; href?: string }>;
