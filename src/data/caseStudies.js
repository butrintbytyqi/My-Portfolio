// Case study text, keyed by the page's slug. Title, role, year, status, and stack
// come from the matching entry in projects.js.
//
// Everything here follows projects.js, experience.js, the CV, or figures Butrint
// confirmed in December 2026 (setup time, number of restaurants, the
// interactive plan and user accounts in Diane’s Table, every `why`), except the draft
// fields below. Drafts never show on the published site (see README):
//   guess        a likely reason that is NOT confirmed. Rename to `why` once it is.
//   missing      facts that would make the case study stronger.
export const caseStudies = {
  dianedigital: {
    summary:
      'A SaaS control plane that takes a customer from onboarding and first payment to a separate, running Diane’s Table environment.',
    problem:
      'Every customer needed a separate database and runtime, without anyone setting up servers by hand for each one.',
    stepsTitle: 'From customer to running environment',
    steps: [
      { title: 'Onboard', text: 'An operator creates the customer in DianeDigital.' },
      { title: 'Record payment', text: 'Once the first payment is recorded, provisioning can begin.' },
      { title: 'Provision', text: 'A worker runs the queued job and creates the customer’s own database, generated secrets, storage, and application containers.' },
      { title: 'Hand over', text: 'A one time setup link lets the customer’s administrator get started in Diane’s Table.' },
      { title: 'Operate', text: 'Operators record renewals, open time limited support access, and archive customers.' },
    ],
    decisions: [
      {
        title: 'A separate environment for each customer',
        text: 'Each customer has their own database, secrets, storage, and containers instead of sharing one installation.',
        why: 'This keeps a fault or a data leak at one restaurant away from every other one.',
      },
      {
        title: 'Payment comes before provisioning',
        text: 'An environment is only provisioned once the customer’s first payment is recorded.',
        guess: 'Servers and databases are only paid for and maintained for customers who have committed.',
      },
      {
        title: 'Provisioning runs as queued jobs',
        text: 'A worker does the setup, with safe retries and recovery when a job crashes partway.',
        why: 'Creating databases and containers takes too long, and can fail in too many ways, to run inside a web request.',
      },
      {
        title: 'Support access that expires',
        text: 'Support access is time limited, and an audit log is part of the operator tools.',
        why: 'Support staff sometimes need to get in, but nobody should keep permanent access to a customer’s system.',
      },
    ],
    outcome:
      'Fully adding a customer takes about three minutes. The complete flow was tested on a production host: client creation, payment, provisioning, administrator setup, support access, renewal, and archive.',
    missing: ['How long setting up a customer took by hand', 'How many environments it has provisioned'],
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
        why: 'Isolation is enforced on the server, so a mistake in the interface cannot show one business’s figures to another.',
      },
      {
        title: 'A separate backend',
        text: 'The platform uses Next.js for the interface and NestJS for the backend, with PostgreSQL through Prisma.',
        why: 'Keeping the financial rules in one backend makes them easier to test and protect than spreading them across pages.',
      },
      {
        title: 'Cash and bank payments in one ledger',
        text: 'Payments are recorded in a cash and bank ledger, in the same system as invoices and payroll.',
        guess: 'Reports can then rely on what was actually paid, not only on what was invoiced.',
      },
      {
        title: 'Hosting on Hetzner Cloud',
        text: 'I led the hosting evaluation for the production deployment, which runs in Docker.',
        why: 'Cost and keeping financial data in the EU were the main reasons for the choice.',
      },
    ],
    outcome: 'DORA Finance is in production.',
    missing: ['How many businesses or staff use it', 'What staff used before, and what became faster', 'Which hosting options were compared'],
  },

  'dianes-table': {
    summary:
      'An advanced booking system for restaurants. Guests book online, and staff manage the reservations on an interactive plan of the restaurant.',
    problem:
      'The booking system was built for one venue. It had to become a product that DianeDigital can install separately for each customer.',
    stepsTitle: 'From booking to table',
    steps: [
      { title: 'Set up the restaurant', text: 'The restaurant draws its floor plan, sets opening hours and closures, and creates user accounts for its staff.' },
      { title: 'Book', text: 'Guests reserve through the public booking flow.' },
      { title: 'Assign a table', text: 'Table assignment rules match the reservation to a table.' },
      { title: 'Run the service', text: 'Staff manage reservations on the interactive restaurant plan in the admin panel. Role based access control decides what each person can see and do.' },
    ],
    decisions: [
      {
        title: 'Separate installations',
        text: 'Each customer runs their own isolated installation, provisioned by DianeDigital.',
        why: 'Separate installations meant the original system needed fewer changes than sharing one database between restaurants.',
      },
      {
        title: 'Restaurant setup inside the application',
        text: 'The floor plan, opening hours, closures, user accounts, and staff roles are all managed in the application.',
        why: 'Moving these out of the code is what made a system for one venue reusable.',
      },
      {
        title: 'Three languages',
        text: 'The application supports German, English, and Albanian.',
        why: 'These are the languages of the first restaurants, their staff, and their guests.',
      },
      {
        title: 'Secure first access and support',
        text: 'A new customer starts with a one time administrator setup link, and support staff use a secure login.',
        why: 'No shared or default password ever has to be sent to a customer.',
      },
    ],
    outcome:
      'Six restaurants use Diane’s Table as of December 2026. It is in production, with release and rollback capabilities for its client installations.',
    missing: ['How many reservations it has handled'],
  },
};
