// Selected work, in display order. Statuses: 'Production' | 'In Development' | 'Completed' | 'Demo' | 'Prototype'
// `id` is the link target for a project (#dianedigital). Every project is in the carousel and has its
// artwork in ProjectTile.jsx. The first three (featuredProjects) also get a card with
// a drawing from ProjectDiagram.jsx.
// Optional fields: year, live, github, caseStudy, and short detail lines (role, challenge, outcome).
// A field is only shown when it has text, so leave out anything that is not verified.
// caseStudy is a page address; its text lives in caseStudies.js.
// `tagline` is one short, dry line. Descriptions are two or three plain sentences with no hyphens or dashes. The
// stack is shown separately, so descriptions do not list technologies again.
//
// "AI Business Automation Pipelines" is intentionally not listed. The Attanda work it
// would describe is covered by the Voice AI entry until a separate workflow with
// clear inputs, steps, and outputs can be documented.
export const projects = [
  {
    id: 'dianedigital',
    title: 'DianeDigital',
    caseStudy: 'case-studies/dianedigital/',
    tagline: 'A first payment goes in. A running restaurant system comes out.',
    description:
      'Each customer gets a separate Diane’s Table environment. A worker creates the database, secrets, storage, and containers, retries safely, and recovers from crashed jobs. Operators handle payments, renewals, and support access, and an audit log keeps track.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    year: '2026',
    status: 'In Development',
    role: 'Designed and developed the platform at DORA Consulting.',
    challenge:
      'Giving every customer a separate database and runtime without manual server setup.',
    outcome:
      'Tested the complete flow on a production host, from client creation and payment to renewal and archive.',
  },
  {
    id: 'dora-finance',
    title: 'DORA Finance',
    caseStudy: 'case-studies/dora-finance/',
    tagline: 'Several businesses, one back office, separate books.',
    description:
      'Staff run invoices, payments, payroll, profit and loss reports, and documents for several clients in one place. I worked on the architecture, database design, permissions, and data isolation, and led the hosting evaluation.',
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'Hetzner Cloud'],
    year: '2026',
    status: 'Production',
    role: 'Software engineer at DORA Consulting.',
    challenge:
      'Keeping each client’s financial data separate while staff work across businesses.',
  },
  {
    id: 'dianes-table',
    title: 'Diane’s Table',
    caseStudy: 'case-studies/dianes-table/',
    tagline: 'The floor plan is the booking system.',
    description:
      'Restaurant staff see their tables, and move bookings where they belong. Guest booking, user accounts, and role based access are built in, in German, English, and Albanian. Formerly DoraDine.',
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    year: '2026',
    status: 'Production',
    role: 'Developed the product at DORA Consulting.',
    challenge:
      'Turning a booking system built for one venue into a product installed separately for each customer.',
  },
  {
    id: 'voice-ai',
    title: 'Voice AI Lead Capture System',
    tagline: 'It takes the call, and the notes.',
    description:
      'The system collects and checks a customer’s details during the call. Each lead is stored with its call ID, time, and source, ready for reporting and follow up.',
    stack: ['Python', 'Vertex AI', 'Cloud Run', 'BigQuery', 'Webhooks'],
    year: '2026',
    status: 'Completed',
    role: 'Founding AI systems engineer at Attanda.',
  },
  {
    id: 'copilot-for-lawyers',
    title: 'Co-Pilot for Lawyers',
    tagline: 'It reads the fine print.',
    description:
      'Upload a contract, and it searches the clauses by meaning, flags possible GDPR, DORA, and contract risks, and answers questions. A demo, built with a small team.',
    stack: ['Python', 'RAG', 'LLaMA 3.3 70B', 'Groq API', 'ChromaDB', 'Streamlit'],
    year: '2026',
    status: 'Demo',
    role: 'Technical implementation of the retrieval pipeline and application.',
  },
  {
    id: 'doa',
    title: 'DOA Digital Ordering Application',
    tagline: 'Scan. Order. Eat.',
    description:
      'I co founded this ordering platform for restaurants. Guests scan a code on the table, browse the menu, and order from their phones. Staff get order management, notifications, and reporting.',
    stack: ['REST APIs', 'Auth & RBAC', 'SQL'],
    year: '2022 to 2024',
    status: 'Completed',
    role: 'Full stack engineer on the backend and ordering features.',
    outcome:
      'Won first place at the IDEA TO SCALE startup competition at ITP Prizren in 2024.',
  },
];

export const featuredProjects = projects.slice(0, 3);

// Older work, shown in a collapsed list below the selected projects.
export const earlierProjects = [
  {
    title: 'Hajde Folim',
    description:
      'Built a mental health awareness website in Albanian for the Hajde Folim brand. The first version had guided exercises, a blog, a shop, an admin dashboard, and a supportive AI chat assistant. A newer version is being rebuilt on a different codebase.',
    stack: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'OpenAI API', 'Bootstrap'],
    year: '2025 to 2026',
    status: 'In Development',
    live: 'https://hajdefolim.com',
  },
  {
    title: 'Clinic Management System',
    description:
      'Built a web based clinic management prototype for a single medical practice. It covers patient registration, appointment scheduling, doctor visit records, prescriptions, and medical reports, with separate interfaces for receptionists, doctors, and administrators.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite'],
    year: '2025',
    status: 'Prototype',
  },
];
