import './ProjectDiagram.css';

// Drawings for the large projects, keyed by project id in DIAGRAMS below. They
// explain how a product works and are not screenshots, so keep any names and
// numbers in them generic. Each one is read out as a single image using its `alt`.

const CUSTOMERS = ['Customer A', 'Customer B', 'Customer C'];
const ENVIRONMENT = ['Database', 'Secrets', 'Storage', 'Containers'];

function Provisioning() {
  return (
    <div className="dia-prov">
      <div className="dia-prov__row">
        <span className="dia-prov__step">Customer created</span>
        <span className="dia-prov__step">First payment recorded</span>
        <span className="dia-prov__step dia-prov__step--worker">Worker provisions</span>
      </div>
      <svg className="dia-prov__fork" viewBox="0 0 6 2" preserveAspectRatio="none">
        <path d="M5 0V2M5 1H1V2M3 1V2" />
      </svg>
      <div className="dia-prov__row">
        {CUSTOMERS.map((name) => (
          <div className="dia-prov__env" key={name}>
            <strong>{name}</strong>
            {ENVIRONMENT.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const BUSINESSES = ['A', 'B', 'C'];
// Line lengths (in %) that stand in for each business's records.
const RECORDS = [
  ['Invoices', [80, 55, 70]],
  ['Payments', [60, 75, 45]],
  ['Payroll', [45, 60, 80]],
  ['Reports', [70, 40, 55]],
  ['Documents', [55, 70, 60]],
];

function SeparateBooks() {
  return (
    <div className="dia-books">
      <span className="dia-books__staff">Staff, with role based permissions</span>
      <span />
      {BUSINESSES.map((name) => (
        <strong className="dia-books__cell dia-books__cell--head" key={name}>
          <span className="dia-books__word">Business </span>{name}
        </strong>
      ))}
      {RECORDS.map(([label, widths]) => [
        <span className="dia-books__label" key={label}>{label}</span>,
        ...widths.map((width, i) => (
          <span className="dia-books__cell" key={label + BUSINESSES[i]}>
            <i style={{ width: `${width}%` }} />
            <i style={{ width: `${width * 0.6}%` }} />
          </span>
        )),
      ])}
    </div>
  );
}

// x, y: table centre. w: width, or none for a round table. seats: chairs above and below.
const TABLES = [
  { n: 1, x: 75, y: 80, seats: 1 },
  { n: 2, x: 175, y: 80, seats: 1, state: 'reserved' },
  { n: 3, x: 300, y: 80, seats: 2, w: 96 },
  { n: 4, x: 440, y: 80, seats: 2, w: 96, state: 'reserved' },
  { n: 5, x: 75, y: 190, seats: 1, state: 'reserved' },
  { n: 6, x: 175, y: 190, seats: 1 },
  { n: 7, x: 300, y: 190, seats: 2, w: 96, state: 'new' },
  { n: 8, x: 105, y: 300, seats: 3, w: 140 },
  { n: 9, x: 300, y: 300, seats: 2, w: 96 },
];

function Table({ n, x, y, w = 52, seats, state = 'free' }) {
  const h = 52;
  const chairs = Array.from({ length: seats }, (_, i) => x + ((i + 0.5) / seats - 0.5) * w);
  return (
    <g className={`dia-plan__table dia-plan__table--${state}`}>
      {chairs.map((cx) => (
        <g className="dia-plan__chair" key={cx}>
          <rect x={cx - 11} y={y - h / 2 - 13} width="22" height="8" rx="3" />
          <rect x={cx - 11} y={y + h / 2 + 5} width="22" height="8" rx="3" />
        </g>
      ))}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={seats === 1 ? h / 2 : 4} />
      <text x={x} y={y}>{n}</text>
    </g>
  );
}

function FloorPlan() {
  return (
    <div className="dia-plan">
      <p className="dia-plan__booking">
        <span>New booking, 4 guests</span>
        <span className="dia-plan__arrow">→</span>
        <strong>Table 7</strong>
      </p>
      <svg viewBox="0 0 520 370">
        {/* Walls, with a gap for the door at the bottom right. */}
        <path className="dia-plan__wall" d="M400 362H8V8H512V362H470" />
        <path className="dia-plan__door" d="M400 362V292A70 70 0 0 1 470 362" />
        <path className="dia-plan__window" d="M60 8H190M250 8H350M390 8H490" />
        <rect className="dia-plan__bar" x="410" y="160" width="102" height="60" />
        <text className="dia-plan__bar-label" x="461" y="190">Bar</text>
        {TABLES.map((table) => (
          <Table key={table.n} {...table} />
        ))}
      </svg>
      <p className="dia-plan__legend">
        <span className="dia-plan__key">Free</span>
        <span className="dia-plan__key dia-plan__key--reserved">Reserved</span>
        <span className="dia-plan__key dia-plan__key--new">Just booked</span>
      </p>
    </div>
  );
}

const DIAGRAMS = {
  dianedigital: {
    Drawing: Provisioning,
    alt: 'Diagram: a customer is created, their first payment is recorded, and a worker provisions a separate environment for them with its own database, secrets, storage, and containers.',
    caption: 'Each customer gets a separate Diane’s Table environment.',
  },
  'dora-finance': {
    Drawing: SeparateBooks,
    alt: 'Diagram: staff with role based permissions work across three businesses. Each business has its own invoices, payments, payroll, reports, and documents.',
    caption: 'One system for staff, with separate data for each business.',
  },
  'dianes-table': {
    Drawing: FloorPlan,
    alt: 'Illustration: a restaurant floor plan with nine tables. A new booking for four guests is placed at table 7.',
    caption: 'Illustration of the floor plan, not a screenshot.',
  },
};

export default function ProjectDiagram({ id }) {
  const diagram = DIAGRAMS[id];
  if (!diagram) return null;
  const { Drawing, alt, caption } = diagram;
  return (
    <figure className="dia">
      <div className="dia__frame" role="img" aria-label={alt}>
        <Drawing />
      </div>
      <figcaption className="dia__caption">{caption}</figcaption>
    </figure>
  );
}
