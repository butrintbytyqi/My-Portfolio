import './DotSign.css';

// Small signs drawn in the same dots as the opening screen's "B" (DotMark.jsx).
const SIGNS = {
  sent: [
    '..........',
    '........X.',
    '.......XX.',
    '......XX..',
    '.X...XX...',
    '.XX.XX....',
    '..XXX.....',
    '...X......',
    '..........',
    '..........',
  ],
  failed: [
    '..........',
    '....XX....',
    '....XX....',
    '....XX....',
    '....XX....',
    '....XX....',
    '..........',
    '....XX....',
    '....XX....',
    '..........',
  ],
};

export default function DotSign({ sign }) {
  return (
    <svg className={`dot-sign dot-sign--${sign}`} viewBox="-1 -1 12 12" aria-hidden="true">
      {SIGNS[sign].flatMap((row, y) =>
        [...row].map((dot, x) => (
          <circle
            key={`${x}-${y}`}
            cx={x + 0.5}
            cy={y + 0.5}
            r={dot === 'X' ? 0.46 : 0.12}
            className={dot === 'X' ? 'dot-sign__lit' : undefined}
            style={dot === 'X' ? { animationDelay: `${(x + (sign === 'failed' ? y : 0)) * 45}ms` } : undefined}
          />
        ))
      )}
    </svg>
  );
}
