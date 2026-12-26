// The five projects, with every screen the guide can point at. The facts come from Raghav's own case studies
// (lifeofraghav-site/src/content.ts, whose SOURCES.md says where each number was measured). `say` is what the
// visitor's model reads about a screen; `caption` is what the visitor reads under it.

export interface Shot {
  id: string;
  src: string;
  video?: string;
  alt: string;
  caption: string;
  say: string;
}

export interface Project {
  slug: string;
  name: string;
  line: string;
  facts: Record<string, string>;
  story: string[];
  result: string;
  // What the case study leaves out, said to the model so it does not fill the gap.
  unknown?: string;
  link?: { label: string; href: string };
  rows: Shot[][];
}

export const person = {
  name: 'Raghav Dua',
  email: 'design@lifeofraghav.com',
  about: [
    'Product designer who also writes front end. Six years at startups and large companies: consumer apps at Ola, agentic AI at Krutrim, fintech at Pillow and Eddy Finance.',
    'In 2026 he started Depth, a health app he designs and builds himself.',
    'He says he does his best work on small teams with a real deadline, where someone needs to own how the product feels.',
    'Based in Chandigarh, India.',
  ],
  experience: [
    ['Depth', 'Founder, design and front end', '2026 to now'],
    ['Ola and Krutrim', 'Product Designer', '2024 to 2026'],
    ['Independent', 'Product Designer, fintech and web3', '2024'],
    ['Liminal Custody', 'Product Designer', '2023 to 2024'],
    ['Pillow Fund', 'Founding Product Designer', '2022 to 2023'],
    ['Moving', 'Designer, founding team', '2021 to 2022'],
  ],
  links: {
    portfolio: 'https://lifeofraghav.com',
    linkedin: 'https://www.linkedin.com/in/raghav-dua-design',
  },
};

export const projects: Project[] = [
  {
    slug: 'krutrim',
    name: 'Krutrim',
    line: 'Kruti, one assistant for food, cabs and bills across Ola.',
    facts: { Role: 'Product Designer, agents for cabs, food and bills', Team: 'Five designers', Year: '2025' },
    story: [
      'Ola runs food delivery, cabs, bills and Ola Electric. Each worked in its own silo and pushed people through separate flows. Kruti was meant to be a single entry point to all of them.',
      'On a team of five designers, Raghav led agent design for cabs, food and bill payments, on mobile and web.',
      'The question behind each interaction was: if I had a real assistant, let us call her Sakina, how would she do this for me? After six months she knows my address, my payment details and my usual lunch, so "Order lunch for me" is one prompt.',
      'The assistant shares a short list with one recommended pick, and people expand it for more.',
    ],
    result: 'Six months after launch Kruti had 200k weekly active users and 300k prompts a week, and about 6,000 cabs were booked through it every day.',
    rows: [
      [
        { id: 'krutrim-menu', src: 'krutrim/menu.webp', video: 'krutrim/menu.mp4', alt: 'Kruti showing a restaurant menu with category tabs and a cart inside the chat', caption: 'Menu first, for people who browse', say: 'Menu-first food ordering: the full restaurant menu with category tabs and a live cart, for people who like to explore before choosing.' },
        { id: 'krutrim-checkout', src: 'krutrim/checkout.webp', video: 'krutrim/checkout.mp4', alt: 'Kruti confirming a chicken biryani order placed in one message', caption: 'Agentic checkout, for the fewest taps', say: 'Agentic checkout: the assistant places the order from one message, for people who want the fewest taps.' },
        { id: 'krutrim-cab', src: 'krutrim/cab.webp', video: 'krutrim/cab.mp4', alt: 'Kruti booking a cab, with the driver and the start code in a card', caption: 'A cab from saved places', say: 'Booking a cab: saved places and a single confirmation.' },
        { id: 'krutrim-bill', src: 'krutrim/bill.webp', video: 'krutrim/bill.mp4', alt: 'Kruti showing an electricity bill with a pay button', caption: 'A bill from a remembered biller', say: 'Paying a bill: remembered billers mean a bill is settled in a few taps.' },
      ],
      [
        { id: 'krutrim-widgets', src: 'krutrim/widgets.webp', alt: 'Food and cab widgets in their order and tracking states', caption: 'One set of widgets for every agent', say: 'Common widget templates that work across food, cabs and bills. Predictable layouts lowered the learning curve and cut development effort when a category was added.' },
        { id: 'krutrim-taps', src: 'krutrim/taps.webp', video: 'krutrim/taps.mp4', alt: 'A tap counter comparing the Ola app with the Kruti assistant', caption: 'Ola app against Kruti, tap by tap', say: 'Booking a cab and ordering food in the regular Ola app against the Kruti agent, counted tap by tap. The case study does not state a final number in text.' },
      ],
    ],
  },
  {
    slug: 'ola-food',
    name: 'Ola Food',
    line: 'The order tracking screen inside the Ola app, redesigned in two weeks.',
    facts: { Role: 'Product Designer', Team: '1 designer, 1 PM, 2 developers', Year: '2025' },
    story: [
      'The tracking screen is the main touchpoint between payment and delivery. It had no real-time updates, so people refreshed it again and again or called the rider. 30% of support tickets mentioned poor tracking.',
      'Tickets, reviews and interviews pointed at one question the screen could not answer: when will my order arrive?',
      'He benchmarked Zomato, Swiggy, Uber Eats and DoorDash and went through three rounds. The early ones got the hierarchy wrong: the ETA was not at the centre and every section asked for attention.',
      'The backend logistics did not change.',
    ],
    result: 'NPS went up by 5% and taps on "Where is my order" fell by 15%.',
    rows: [
      [
        { id: 'ola-before', src: 'ola/old.webp', alt: 'Three screens of the old tracking design with a static timeline', caption: 'Before: a static timeline', say: 'The old screens. A static timeline made people work out the delivery time themselves.' },
        { id: 'ola-final', src: 'ola/final.webp', alt: 'The final tracking screen with a 14 minute ETA at the centre', caption: 'After: the ETA comes first', say: 'The final layout follows the order people think in. ETA and progress are the biggest element, order status comes next, restaurant and partner details are secondary.' },
      ],
      [
        { id: 'ola-milestones', src: 'ola/milestones.webp', video: 'ola/milestones.mp4', alt: 'Milestones advancing as the order progresses', caption: 'Milestones in place of vague status text', say: 'Real-time milestones replace vague status text.' },
        { id: 'ola-notifications', src: 'ola/notifications.webp', video: 'ola/notifications.mp4', alt: 'Stacked notifications on the tracking screen', caption: 'Updates stack, and appear when needed', say: 'Stacked notifications: important updates appear only when needed.' },
        { id: 'ola-states', src: 'ola/states.webp', video: 'ola/states.mp4', alt: 'Four illustrated tracking states from order placed to arrived', caption: 'When the rider shares no live location. Illustration: Febin Raj. Motion: Deepak Sharma', say: 'Some partners do not share live location. In place of an empty map, illustrated states explain what is happening. Illustration by Febin Raj, motion by Deepak Sharma, not by Raghav.' },
      ],
    ],
  },
  {
    slug: 'depth',
    name: 'Depth',
    line: 'A health app that makes one call for your day.',
    facts: { Role: 'Founder, design and front end', Platform: 'iOS', Year: '2026' },
    story: [
      'A watch and a ring each hand you numbers and leave the interpretation to you. Depth reads last night\'s sleep, heart rate variability, resting heart rate and recent training from Apple Health, and answers one question each morning: push, a normal day, or ease off.',
      'He built the brand, designed the product and wrote the front end. The colours are a warm fire spectrum on charcoal, and a serif is kept for the app\'s own verdicts.',
      'There is no account. Everything is read and shown on the iPhone.',
      'Depth never compares you with an average person. Every number is measured against your own recent days.',
    ],
    result: 'Live on the App Store. Version 1.1.0 was approved by App Review on 19 December 2026.',
    unknown: 'The case study gives no user or revenue numbers.',
    link: { label: 'Depth on the App Store', href: 'https://apps.apple.com/app/id6778848454' },
    rows: [
      [
        { id: 'depth-today', src: 'depth/today.webp', alt: 'Depth Today screen: 7 h 49 asleep, today is a normal day', caption: 'Today\'s call', say: 'Today screen: one clear read at the top of the day (Push today, Normal day or Ease off), with tonight\'s bedtime worked out from your wake time and sleep target.' },
        { id: 'depth-why', src: 'depth/why.webp', alt: 'Depth screen listing sleep, resting heart rate, HRV and training against the usual range', caption: 'Why it made that call', say: 'Why this call: each contributor sits next to your usual range. Sleep against your target, HRV and resting heart rate against your last 30 days, and how hard you trained in the last 3.' },
        { id: 'depth-sleep', src: 'depth/sleep.webp', alt: 'Depth Sleep screen with the last seven nights and the stages', caption: 'Sleep, against your own normal', say: 'Sleep screen: the last 7 nights, with stages shaded against your own normal.' },
        { id: 'depth-week', src: 'depth/week.webp', alt: 'Depth Week screen comparing this week with the week before', caption: 'The week against the one before', say: 'Week screen: this week compared with the week before.' },
      ],
    ],
  },
  {
    slug: 'banyan',
    name: 'Banyan',
    line: 'Homepage for a banking service for life between the US and India.',
    facts: { Role: 'Design and Framer build', Scope: 'Homepage and cards page', Year: '2026' },
    story: [
      'Banyan is for people who live in the US and still run part of their life in India: paying family by UPI, sending money home, keeping statements ready for a CA and a US adviser.',
      'The homepage has to explain that to someone who has never seen a product like it, and get them to request access.',
      'It is built in Framer with desktop, tablet and phone layouts, and the motion is written as code components. A cards page was designed and built after it and is not published.',
    ],
    result: 'The homepage is live.',
    unknown: 'The case study gives no conversion numbers.',
    link: { label: 'banyanfi.framer.website', href: 'https://banyanfi.framer.website' },
    rows: [
      [
        { id: 'banyan-hero', src: 'banyan/d-0.webp', alt: 'Banyan hero: your personal banker for life between the US and India', caption: 'The opening: one person in each country', say: 'The hero: a man in the US and a woman in India, both on their phones, under the line "Your personal banker for life between the US and India".' },
      ],
      [
        { id: 'banyan-moments', src: 'banyan/d-880.webp', alt: 'Banyan photo cards for both homes and planning with a spouse', caption: 'Features told as moments', say: 'Each feature is a moment, such as one place for both homes, paying a loved one or supporting visiting parents. A small panel on each photo shows the amount or the record involved.' },
        { id: 'banyan-phone', src: 'banyan/d-3700.webp', alt: 'A hand holding a phone that pays by UPI with a phone number', caption: 'One phone, three jobs', say: 'A pinned section keeps one phone in place while its screen changes: your US account, spending in India, sending money to India.' },
      ],
    ],
  },
  {
    slug: 'cii',
    name: 'CII',
    line: 'Events, Publications, Podcast and Past Presidents pages for the Confederation of Indian Industry.',
    facts: { Role: 'Product designer, with EPYC', Scope: 'Pages, and a design system experiment', Year: '2026' },
    story: [
      'CII is redesigning cii.in. Raghav designed these pages on the team\'s design system. The constraints came from the client: real CII content only, and layouts that still hold when a CMS fills them.',
      'Separately he rebuilt the system from scratch as an experiment: 118 variables in 5 collections, 38 colour tokens with light and dark values, 14 text styles, 30 components and 12 section component sets. It is his own file and not the client\'s published library.',
    ],
    result: 'The redesign is not live yet.',
    rows: [
      [
        { id: 'cii-events', src: 'cii/events-top.webp', alt: 'CII All Events page with the flagship events', caption: 'All Events opens on the flagship events', say: 'All Events opens on the flagship events, then event types, a gallery, and a filterable list with a calendar beside it.' },
        { id: 'cii-calendar', src: 'cii/m-calendar.webp', alt: 'CII Event Calendar at phone width', caption: 'The calendar on a phone', say: 'The event calendar switches between Month, Week and Day. Picking a day lists its events, each with a button to add it to your own calendar.' },
      ],
      [
        { id: 'cii-colours', src: 'cii/ds-colours.webp', alt: 'Colour tokens board with light and dark values', caption: 'My own rebuild: colour tokens', say: 'Colour tokens board from his own rebuild of the design system, with light and dark values.' },
        { id: 'cii-components', src: 'cii/ds-components.webp', alt: 'Base components board: eyebrow, button, icon button, text link and chip', caption: 'My own rebuild: base components', say: 'Base components board from his own rebuild of the design system.' },
      ],
    ],
  },
];
