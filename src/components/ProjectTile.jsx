// Icon style artwork for the project carousel, keyed by project id. Each drawing
// fills a 200 by 200 square; the tile's colour comes from `color`.

const WAVE = [22, 46, 84, 58, 112, 76, 128, 66, 98, 42, 70, 30];

// A code pattern for DOA's table codes. It is decoration and does not scan.
const CODE = [
  'XXX.X.XXX',
  'X.X..XX.X',
  'XXX.X.XXX',
  '...XX.X..',
  'X.X.XX.XX',
  '.XX..X.X.',
  'XXX.XX..X',
  'X.X..X.XX',
  'XXX.X.XX.',
];

const TILES = {
  dianedigital: {
    color: '#002FA7',
    art: (
      <g stroke="#fff" strokeWidth="5" fill="none">
        <path d="M100 68V100M45 132V100H155V132M100 100V132" />
        <rect x="76" y="28" width="48" height="40" rx="10" fill="#fff" />
        <rect x="25" y="132" width="40" height="40" rx="10" />
        <rect x="80" y="132" width="40" height="40" rx="10" />
        <rect x="135" y="132" width="40" height="40" rx="10" />
      </g>
    ),
  },
  'dora-finance': {
    color: '#E7E7E2',
    art: (
      <g fill="#161615">
        <rect x="34" y="94" width="36" height="72" rx="8" />
        <rect x="82" y="64" width="36" height="102" rx="8" />
        <rect x="130" y="34" width="36" height="132" rx="8" fill="#002FA7" />
      </g>
    ),
  },
  'dianes-table': {
    color: '#1D4B3A',
    art: (
      <g fill="#F3EBDD">
        <circle cx="62" cy="62" r="27" />
        <rect x="112" y="35" width="54" height="54" rx="10" fill="none" stroke="#F3EBDD" strokeWidth="5" />
        <rect x="35" y="118" width="80" height="48" rx="10" fill="none" stroke="#F3EBDD" strokeWidth="5" />
        <circle cx="148" cy="142" r="22" fill="#F2A65A" />
      </g>
    ),
  },
  'voice-ai': {
    color: '#161615',
    art: (
      <g fill="#fff">
        {WAVE.map((height, i) => (
          <rect key={i} x={30 + i * 12} y={100 - height / 2} width="6" height={height} rx="3" />
        ))}
      </g>
    ),
  },
  'copilot-for-lawyers': {
    color: '#F2CF5B',
    art: (
      <g>
        <rect x="50" y="30" width="100" height="140" rx="12" fill="#fff" />
        <g fill="#C4C4BD">
          <rect x="66" y="52" width="50" height="7" rx="3.5" />
          <rect x="66" y="70" width="68" height="7" rx="3.5" />
          <rect x="66" y="126" width="68" height="7" rx="3.5" />
          <rect x="66" y="144" width="40" height="7" rx="3.5" />
        </g>
        <rect x="58" y="86" width="84" height="30" rx="6" fill="#161615" />
        <rect x="66" y="97" width="56" height="8" rx="4" fill="#F2CF5B" />
      </g>
    ),
  },
  doa: {
    color: '#F1592F',
    art: (
      <g fill="#fff">
        {CODE.flatMap((row, y) =>
          [...row].map((cell, x) =>
            cell === 'X' ? (
              <rect key={`${x}-${y}`} x={33 + x * 15} y={33 + y * 15} width="14" height="14" rx="3" />
            ) : null
          )
        )}
      </g>
    ),
  },
};

export default function ProjectTile({ id }) {
  const { color, art } = TILES[id] ?? { color: 'var(--panel)' };
  return (
    <div className="tile" style={{ background: color }} aria-hidden="true">
      <svg viewBox="0 0 200 200">{art}</svg>
    </div>
  );
}
