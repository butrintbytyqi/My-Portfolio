// What Pika, the water drop, says. Each stop is a part of the page, and Pika hops to
// the element in `at` for each line. `side` is where Pika sits: on its top edge ('top'),
// just over it ('above', for text) or in the margin beside it ('right'). `along` is how far along the
// edge, from 0 to 1, on wide screens. Pick it so Pika and the caption cover no text.
// Only say things the page already says. Pika is a storyteller: the lines form one story
// about the work, in short, calm sentences, and Pika does not introduce or explain itself.
//
// Every line is a recording in public/guide/<id>.mp3. After changing any text, run
// scripts/guide-voice.py to record it again (see README).
export const stops = [
  {
    section: '#top',
    lines: [
      { id: 'hello', at: '.hero__mark', side: 'top', along: 0.95, text: 'Every good system begins with an empty table. So does this story.' },
      { id: 'welcome', at: '.hero__mark', side: 'top', along: 0.95, text: 'It’s about Butrint, who builds software in Vienna. From the first table in the database, to the server that keeps it all running.' },
      { id: 'numbers', at: '.hero__stats', side: 'above', along: 0.3, text: 'Six restaurants are part of it already. And when a new customer arrives, their place is ready in about three minutes.' },
    ],
  },
  {
    section: '.carousel',
    lines: [
      { id: 'projects', at: '.slide--current .tile', side: 'top', along: 1, text: 'Six projects. Six chapters. Stop at any one, and I’ll tell you how it goes.' },
    ],
  },
  {
    section: '.projects__cards',
    lines: [
      { id: 'card-dianedigital', at: '.card:nth-child(1) .dia__frame', side: 'top', along: 0.2, text: 'Now, let’s look behind the curtain. A first payment arrives. And piece by piece, a home is built for one customer.' },
      { id: 'card-dora-finance', at: '.card:nth-child(2) .dia__frame', side: 'top', along: 0.95, text: 'Here, several businesses live under one roof. But each one keeps its own books, behind its own door.' },
      { id: 'card-dianes-table', at: '.card:nth-child(3) .dia__frame', side: 'top', text: 'And here, a party of four is looking for a place to sit. Table seven lights up. Dinner can begin.' },
    ],
  },
  {
    section: '#about',
    lines: [
      { id: 'about', at: '.statement', side: 'above', text: 'Some people build the dining room. Others build the cellar. Butrint does both, and stays until the lights are on.' },
      { id: 'character', at: '.character', side: 'above', along: 0.75, text: 'You can tell a character by what they do. So here are six promises, and what stands behind each one.' },
    ],
  },
  {
    section: '#experience',
    lines: [
      { id: 'job', at: '.exp__row:nth-child(1)', side: 'right', text: 'Today, the story takes place at DORA Consulting. Invoices, payments, payroll. The quiet machinery that keeps a business moving.' },
      { id: 'jobs-2026', at: '.exp__row:nth-child(3)', side: 'right', text: 'The same year had other chapters. At Attanda, teaching machines to talk. And at Mercor, checking the code that machines had written.' },
      { id: 'doa-job', at: '.exp__row:nth-child(4)', side: 'right', text: 'But turn back the pages, to 2022. A student, a startup, and a small square code on a restaurant table.' },
    ],
  },
  {
    section: '#background',
    lines: [
      { id: 'background', at: '.bg__panel:nth-child(2)', side: 'top', along: 1.15, text: 'Along the way, a thesis on the locks of the web, and how they break. A first prize. And a stage, to speak about machines that recognise a face.' },
    ],
  },
  {
    section: '#skills',
    lines: [
      { id: 'skills', at: '.skills', side: 'above', text: 'Every craft has its tools. These are the ones on the workbench.' },
    ],
  },
  {
    section: '#contact',
    lines: [
      { id: 'contact', at: '.contact__form', side: 'above', along: 0.62, text: 'And that is the story so far. The next chapter is still blank. Perhaps it begins with a message from you.' },
      { id: 'bye', at: '.contact__form', side: 'above', along: 0.62, text: 'Take your time. Good stories do.' },
    ],
  },
];

// Said when a project comes to the middle of the carousel, keyed by project id.
export const projectLines = {
  dianedigital: { id: 'dianedigital', text: 'A payment is recorded, and somewhere, a worker wakes up. It builds a database, storage, and containers, all for one customer. Then it waits for the next.' },
  'dora-finance': { id: 'dora-finance', text: 'Several businesses, and one back office. Invoices, payments, payroll, reports. Everything has its place.' },
  'dianes-table': { id: 'dianes-table', text: 'A restaurant, seen from above. Every table is on the map, and every booking looks for its seat. In German, English, or Albanian.' },
  'voice-ai': { id: 'voice-ai', text: 'The phone rings. A voice asks the questions, checks the answers, and writes them down. The voice belongs to a machine.' },
  'copilot-for-lawyers': { id: 'copilot-for-lawyers', text: 'A contract lands on the desk, full of small print. This demo reads it, marks the risks, and answers your questions.' },
  doa: { id: 'doa', text: 'You sit down, scan the code on the table, and order from your phone. In 2024, a jury of investors gave this one first place.' },
};

export const allLines = [...stops.flatMap((stop) => stop.lines), ...Object.values(projectLines)];
