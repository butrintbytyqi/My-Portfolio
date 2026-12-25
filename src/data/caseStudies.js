// Case study text, keyed by the page's slug. Title, role, year, status, and stack
// come from the matching entry in projects.js.
//
// Everything here follows projects.js, experience.js, or the CV, except the draft
// fields below. Drafts never show on the published site (see README):
//   guess        a likely reason that is NOT confirmed. Rename to `why` once it is.
//   screenshots  slots for images that do not exist yet. Demo data only: no real
//                customers or figures.
//   missing      facts that would make the case study stronger.
export const caseStudies = {
  doratech: {
    summary:
      'A SaaS control plane that takes a customer from onboarding and first payment to a separate, running Diane’s Table environment.',
    problem:
      'Every customer needed a separate database and runtime, without anyone setting up servers by hand for each one.',
    stepsTitle: 'From customer to running environment',
    steps: [
      { title: 'Onboard', text: 'An operator creates the customer in DORATECH.' },
      { title: 'Record payment', text: 'Once the first payment is recorded, provisioning can begin.' },
      { title: 'Provision', text: 'A worker runs the queued job and creates the customer’s own database, generated secrets, storage, and application containers.' },
      { title: 'Hand over', text: 'A one time setup link lets the customer’s administrator get started in Diane’s Table.' },
      { title: 'Operate', text: 'Operators record renewals, open time limited support access, and archive customers.' },
    ],
    decisions: [
      {
        title: 'A separate environment for each customer',
        text: 'Each customer has their own database, secrets, storage, and containers instead of sharing one installation.',
        guess: 'This keeps a fault or a data leak at one restaurant away from every other one.',
      },
      {
        title: 'Provisioning runs as queued jobs',
        text: 'A worker does the setup, with safe retries and recovery when a job crashes partway.',
        guess: 'Creating databases and containers takes too long, and can fail in too many ways, to run inside a web request.',
      },
      {
        title: 'Support access that expires',
        text: 'Support access is time limited, and an audit log is part of the operator tools.',
        guess: 'Support staff sometimes need to get in, but nobody should keep permanent access to a customer’s system.',
      },
    ],
    outcome:
      'The complete flow was tested on a production host: client creation, payment, provisioning, administrator setup, support access, renewal, and archive.',
    screenshots: ['Customer list in the operator view', 'A provisioning job in progress', 'Audit log'],
    missing: ['How long provisioning takes, compared with setting up a customer by hand', 'How many environments it has provisioned'],
  },

  'dora-finance': {
    summary:
      'A financial back office platform where staff manage several client businesses in one system.',
    problem:
      'Staff work across several client businesses, but each business’s financial data has to stay separate.',
    stepsTitle: 'What each business gets',
    steps: [
      { title: 'Outgoing invoices', text: 'Staff create invoices, and the system generates the PDFs.' },
      { title: 'Supplier invoices', text: 'Incoming invoices from suppliers are tracked alongside outgoing ones.' },
      { title: 'Payments', text: 'Payments are recorded in a cash and bank ledger.' },
      { title: 'Payroll', text: 'Payroll is handled in the same system.' },
      { title: 'Reports and documents', text: 'Each business has profit and loss reports and its own document storage.' },
    ],
    decisions: [
      {
        title: 'Data isolation between businesses',
        text: 'I worked on the database design, the role based permissions, and the isolation that keeps businesses apart.',
        guess: 'Isolation is enforced on the server, so a mistake in the interface cannot show one business’s figures to another.',
      },
      {
        title: 'A separate backend',
        text: 'The platform uses Next.js for the interface and NestJS for the backend, with PostgreSQL through Prisma.',
        guess: 'Keeping the financial rules in one backend makes them easier to test and protect than spreading them across pages.',
      },
      {
        title: 'Hosting on Hetzner Cloud',
        text: 'I led the hosting evaluation for the production deployment, which runs in Docker.',
        guess: 'Cost and keeping financial data in the EU were the main reasons for the choice.',
      },
    ],
    outcome: 'DORA Finance is in production.',
    screenshots: ['Business switcher and overview', 'Invoice with its generated PDF', 'Profit and loss report'],
    missing: ['How many businesses or staff use it', 'What staff used before, and what became faster', 'Which hosting options were compared'],
  },

  'dianes-table': {
    summary:
      'A reservation and table management application for restaurants, with a public booking flow for guests and an admin panel for staff.',
    problem:
      'The booking system was built for one venue. It had to become a product that DORATECH can install separately for each customer.',
    stepsTitle: 'From booking to table',
    steps: [
      { title: 'Set up the restaurant', text: 'Staff draw the floor plan and set opening hours and closures.' },
      { title: 'Book', text: 'Guests reserve through the public booking flow.' },
      { title: 'Assign a table', text: 'Table assignment rules match the reservation to a table.' },
      { title: 'Run the service', text: 'Staff manage reservations in the admin panel, with access based on their role.' },
    ],
    decisions: [
      {
        title: 'Separate installations',
        text: 'Each customer runs their own isolated installation, provisioned by DORATECH.',
        guess: 'Separate installations meant the original system needed fewer changes than sharing one database between restaurants.',
      },
      {
        title: 'Restaurant setup inside the application',
        text: 'The floor plan, opening hours, closures, and staff roles are all managed in the application.',
        guess: 'Moving these out of the code is what made a system for one venue reusable.',
      },
      {
        title: 'Three languages',
        text: 'The application supports German, English, and Albanian.',
        guess: 'These are the languages of the first restaurants, their staff, and their guests.',
      },
      {
        title: 'Secure first access and support',
        text: 'A new customer starts with a one time administrator setup link, and support staff use a secure login.',
        guess: 'No shared or default password ever has to be sent to a customer.',
      },
    ],
    outcome:
      'Diane’s Table is in production, with release and rollback capabilities for its client installations.',
    screenshots: ['Guest booking flow on a phone', 'Floor plan editor', 'Reservations in the admin panel'],
    missing: ['How many restaurants use it', 'How many reservations it has handled'],
  },
};
