// What Pika, the water drop, says. Each stop is a part of the page, and Pika hops to
// the element in `at` for each line. `side` is where Pika sits: on its top edge ('top'),
// just over it ('above', for text) or in the margin beside it ('right'). `along` is how far along the
// edge, from 0 to 1, on wide screens. Pick it so Pika and the caption cover no text.
// Only say things the page already says. The tone is dry and brief: short sentences, plain
// facts, and jokes only at Pika's own expense.
//
// Every line is a recording in public/guide/<id>.mp3. After changing any text, run
// scripts/guide-voice.py to record it again (see README).
export const stops = [
  {
    section: '#top',
    lines: [
      { id: 'hello', at: '.hero__mark', side: 'top', along: 0.95, text: 'Hello. I’m Pika. That’s Albanian for “the drop”. I am a drop. We didn’t overthink it.' },
      { id: 'welcome', at: '.hero__mark', side: 'top', along: 0.95, text: 'You’ve reached Butrint’s portfolio. AI systems, full stack engineering, and cloud. Scroll down. I’ll follow. I have nowhere else to be.' },
      { id: 'numbers', at: '.hero__stats', side: 'above', along: 0.3, text: 'Some numbers. Six restaurants on Diane’s Table. About three minutes to add a DianeDigital customer. And one drop of water. That’s me.' },
    ],
  },
  {
    section: '.carousel',
    lines: [
      { id: 'projects', at: '.slide--current .tile', side: 'top', along: 1, text: 'Chapter one. The projects. Swipe, and I’ll tell you what each one does.' },
    ],
  },
  {
    section: '.projects__cards',
    lines: [
      { id: 'card-dianedigital', at: '.card:nth-child(1) .dia__frame', side: 'top', along: 0.2, text: 'Now, how they work. A first payment comes in, and a whole setup gets built. Database, storage, everything. I just stand here.' },
      { id: 'card-dora-finance', at: '.card:nth-child(2) .dia__frame', side: 'top', along: 0.95, text: 'One system. Several businesses. And everyone’s books stay in their own column. Very tidy.' },
      { id: 'card-dianes-table', at: '.card:nth-child(3) .dia__frame', side: 'top', text: 'A booking comes in, and finds its table. There’s a case study for each of these. I’m in none of them.' },
    ],
  },
  {
    section: '#about',
    lines: [
      { id: 'about', at: '.statement', side: 'above', text: 'The short version. Butrint starts at the database, and keeps going until the server is running.' },
      { id: 'character', at: '.character', side: 'above', along: 0.75, text: 'Anyone can write nice things about themselves. So each of these comes with a receipt.' },
    ],
  },
  {
    section: '#experience',
    lines: [
      { id: 'job', at: '.exp__row:nth-child(1)', side: 'right', text: 'The current chapter. Software engineer, at DORA Consulting.' },
      { id: 'jobs-2026', at: '.exp__row:nth-child(3)', side: 'right', text: 'Same year, also this. Voice agents at Attanda. And checking code written by AI, for Mercor. Busy year.' },
      { id: 'doa-job', at: '.exp__row:nth-child(4)', side: 'right', text: 'Further back, in 2022, Butrint co-founds a restaurant ordering platform. Restaurants keep coming up. I’ve stopped asking.' },
    ],
  },
  {
    section: '#background',
    lines: [
      { id: 'background', at: '.bg__panel:nth-child(2)', side: 'top', along: 1.15, text: 'A thesis on web security. First place in a startup competition. A talk on face recognition. My own achievements? I evaporated once.' },
    ],
  },
  {
    section: '#skills',
    lines: [
      { id: 'skills', at: '.skills', side: 'above', text: 'The tools. Python, TypeScript, and a lot of cloud. I know clouds. I used to be in one.' },
    ],
  },
  {
    section: '#contact',
    lines: [
      { id: 'contact', at: '.contact__form', side: 'above', along: 0.62, text: 'That’s the end of the tour. A project, a role, an idea? Write it down here, and it goes to Butrint. I’d type it for you, but I’m water.' },
      { id: 'bye', at: '.contact__form', side: 'above', along: 0.62, text: 'Take your time. I evaporate very slowly.' },
    ],
  },
];

// Said when a project comes to the middle of the carousel, keyed by project id.
export const projectLines = {
  dianedigital: { id: 'dianedigital', text: 'DianeDigital. A customer’s first payment is recorded, and a worker builds them their own database, storage, and containers. The worker is software, by the way.' },
  'dora-finance': { id: 'dora-finance', text: 'DORA Finance. Invoices, payments, payroll, reports. Several businesses, one system. It’s less dull than it sounds.' },
  'dianes-table': { id: 'dianes-table', text: 'Diane’s Table. Restaurants run their bookings on a floor plan. In German, English, or Albanian. I’m only fluent in rain.' },
  'voice-ai': { id: 'voice-ai', text: 'The voice AI system. It takes the call, asks for the details, and checks them. A thing that talks. Imagine that.' },
  'copilot-for-lawyers': { id: 'copilot-for-lawyers', text: 'Co-Pilot for Lawyers. A demo that reads the contract, points at the risky parts, and answers questions. It never sighs.' },
  doa: { id: 'doa', text: 'DOA. Scan the code, order from your phone. First place at a startup competition in 2024. A jury of investors picked it. I would have, too.' },
};

export const allLines = [...stops.flatMap((stop) => stop.lines), ...Object.values(projectLines)];
