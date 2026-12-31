// What Pika, the water drop, says. Each stop is a part of the page, and Pika hops to
// the element in `at` for each line. `side` is where Pika sits: on its top edge ('top'),
// just over it ('above', for text) or in the margin beside it ('right'). `along` is how far along the
// edge, from 0 to 1, on wide screens. Pick it so Pika and the caption cover no text.
// Only say things the page already says.
//
// Every line is a recording in public/guide/<id>.mp3. After changing any text, run
// scripts/guide-voice.py to record it again (see README).
export const stops = [
  {
    section: '#top',
    lines: [
      { id: 'hello', at: '.hero__mark', side: 'top', along: 0.95, text: 'Hi, I’m Pika! That’s Albanian for “the drop”. I’m a drop of water, so nobody worked very hard on the name.' },
      { id: 'welcome', at: '.hero__mark', side: 'top', along: 0.95, text: 'This is Butrint’s portfolio: AI systems, full stack engineering, and cloud. Scroll down, and I’ll hop along.' },
      { id: 'numbers', at: '.hero__stats', side: 'above', along: 0.3, text: 'Quick numbers! Six restaurants use Diane’s Table, and adding a DianeDigital customer takes about three minutes.' },
    ],
  },
  {
    section: '.carousel',
    lines: [
      { id: 'projects', at: '.slide--current .tile', side: 'top', along: 1, text: 'Here are the projects. Swipe through them, and I’ll tell you about each one.' },
    ],
  },
  {
    section: '.projects__cards',
    lines: [
      { id: 'card-dianedigital', at: '.card:nth-child(1) .dia__frame', side: 'top', along: 0.2, text: 'Now the big three, up close. Here, a first payment turns into a complete setup for one customer.' },
      { id: 'card-dora-finance', at: '.card:nth-child(2) .dia__frame', side: 'top', along: 0.95, text: 'In this one, staff share a single system, but every business keeps its own books.' },
      { id: 'card-dianes-table', at: '.card:nth-child(3) .dia__frame', side: 'top', text: 'And here’s a booking finding its table. Each one has a case study, if you’d like to dive in. I always do.' },
    ],
  },
  {
    section: '#about',
    lines: [
      { id: 'about', at: '.statement', side: 'above', text: 'The short version? From the first database table to the running server, Butrint works on all of it.' },
      { id: 'character', at: '.character', side: 'above', along: 0.75, text: 'And this is the person behind it. Anyone can say nice things about themselves, so each one here comes with a reason to believe it.' },
    ],
  },
  {
    section: '#experience',
    lines: [
      { id: 'job', at: '.exp__row:nth-child(1)', side: 'right', text: 'The main job right now is software engineer at DORA Consulting.' },
      { id: 'jobs-2026', at: '.exp__row:nth-child(3)', side: 'right', text: '2026 also included building voice agents at Attanda, and reviewing AI written code for Mercor.' },
      { id: 'doa-job', at: '.exp__row:nth-child(4)', side: 'right', text: 'And back in 2022, Butrint co-founded a restaurant ordering platform. Restaurants come up a lot around here.' },
    ],
  },
  {
    section: '#background',
    lines: [
      { id: 'background', at: '.bg__panel:nth-child(2)', side: 'top', along: 1.15, text: 'A thesis on web security, a first place, and a conference talk on face recognition. Not a bad shelf.' },
    ],
  },
  {
    section: '#skills',
    lines: [
      { id: 'skills', at: '.skills', side: 'above', text: 'And these are the tools. Python, TypeScript, and plenty of cloud. I approve of clouds. That’s where I’m from.' },
    ],
  },
  {
    section: '#contact',
    lines: [
      { id: 'contact', at: '.contact__form', side: 'above', along: 0.62, text: 'That’s the tour! If you have a project, a role, or an idea, write to Butrint right here.' },
      { id: 'bye', at: '.contact__form', side: 'above', along: 0.62, text: 'I’ll wait with you. Take your time, I evaporate very slowly.' },
    ],
  },
];

// Said when a project comes to the middle of the carousel, keyed by project id.
export const projectLines = {
  dianedigital: { id: 'dianedigital', text: 'DianeDigital. Once a customer’s first payment is recorded, a worker builds them a database, storage, and containers of their own.' },
  'dora-finance': { id: 'dora-finance', text: 'DORA Finance. Invoices, payments, payroll, and reports for several businesses, all in one system.' },
  'dianes-table': { id: 'dianes-table', text: 'Diane’s Table. Restaurants run their bookings on an interactive floor plan, in German, English, or Albanian.' },
  'voice-ai': { id: 'voice-ai', text: 'The voice AI system. It takes a call, collects the customer’s details, and checks them. Us talking things stick together.' },
  'copilot-for-lawyers': { id: 'copilot-for-lawyers', text: 'Co-Pilot for Lawyers. It’s a demo that reads a contract, flags possible risks, and answers questions about it.' },
  doa: { id: 'doa', text: 'DOA. Scan the code on the table, and order from your phone. It won first place at a startup competition in 2024.' },
};

export const allLines = [...stops.flatMap((stop) => stop.lines), ...Object.values(projectLines)];
