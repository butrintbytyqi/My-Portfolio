// Selected work, in display order. Statuses: 'Production' | 'In Development' | 'Completed' | 'Demo' | 'Prototype'
// `id` is the link target for a project (#dianedigital). The opening screen links to the first three.
// The first three (featuredProjects) are shown large, each with a drawing from
// ProjectDiagram.jsx, and the others as short rows.
// Optional fields: year, live, github, caseStudy, and short detail lines (role, challenge, outcome).
// A field is only shown when it has text, so leave out anything that is not verified.
// caseStudy is a page address; its text lives in caseStudies.js.
// Descriptions are two or three plain sentences with no hyphens or dashes. The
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
    description:
      'A SaaS control plane that provisions a separate Diane’s Table environment for each customer once their first payment is recorded. A worker creates the database, secrets, storage, and containers, with safe retries and recovery from crashed jobs. Operator tools cover payments, renewals, support access, and an audit log.',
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
    description:
      'A back office platform where staff manage several client businesses in one system. It covers invoices, payments, payroll, profit and loss reports, and documents. I worked on the architecture, database design, permissions, and data isolation, and led the hosting evaluation.',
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
    description:
      'An advanced booking system for restaurants, formerly DoraDine, where staff manage reservations and tables on an interactive floor plan. It includes guest booking, user creation, role based access, and support for German, English, and Albanian. Through DianeDigital, each customer can run an isolated installation.',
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
    description:
      'A voice AI system that collects and validates customer information during calls. Each lead is structured, stored with its call ID, time, and source, and made available for reporting and follow up.',
    stack: ['Python', 'Vertex AI', 'Cloud Run', 'BigQuery', 'Webhooks'],
    year: '2026',
    status: 'Completed',
    role: 'Founding AI systems engineer at Attanda.',
  },
  {
    id: 'copilot-for-lawyers',
    title: 'Co-Pilot for Lawyers',
    description:
      'A demo legal assistant that reviews uploaded contracts, built with a small team. It searches clauses by meaning, flags potential GDPR, DORA, and contract risks, and answers questions about the contract.',
    stack: ['Python', 'RAG', 'LLaMA 3.3 70B', 'Groq API', 'ChromaDB', 'Streamlit'],
    year: '2026',
    status: 'Demo',
    role: 'Technical implementation of the retrieval pipeline and application.',
  },
  {
    id: 'doa',
    title: 'DOA Digital Ordering Application',
    description:
      'A digital ordering platform for restaurants that I co founded. Customers scan a table QR code, browse the menu, and order from their phones, while staff get order management, notifications, and reporting.',
    stack: ['REST APIs', 'Auth & RBAC', 'SQL'],
    year: '2022 to 2024',
    status: 'Completed',
    role: 'Full stack engineer on the backend and ordering features.',
    outcome:
      'Won first place at the IDEA TO SCALE startup competition at ITP Prizren in 2024.',
  },
];

export const featuredProjects = projects.slice(0, 3);
export const otherProjects = projects.slice(3);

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
