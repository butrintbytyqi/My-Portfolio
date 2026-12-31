import { useEffect, useRef } from 'react';
import EarlyDrop from './DropBody';

// The opening screen's object: a "B" made of dots that swell around the pointer.
// Rendered as plain SVG, so it is complete before any script runs.
const LETTER = [
  'XXXXXX.',
  'XX...XX',
  'XX...XX',
  'XX...XX',
  'XXXXXX.',
  'XX...XX',
  'XX...XX',
  'XX...XX',
  'XXXXXX.',
];
const SIZE = 15;
const OFFSET_X = 4;
const OFFSET_Y = 3;

const DOTS = Array.from({ length: SIZE * SIZE }, (_, i) => {
  const x = i % SIZE;
  const y = Math.floor(i / SIZE);
  const lit = LETTER[y - OFFSET_Y]?.[x - OFFSET_X] === 'X';
  return { x: x + 0.5, y: y + 0.5, lit, r: lit ? 0.36 : 0.1 };
});

const REACH = 3.2; // how far from the pointer dots react, in dots
const GROWTH = 0.24;

export default function DotMark() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const circles = [...svg.querySelectorAll('circle')];
    const radii = DOTS.map((dot) => dot.r);
    let pointer = null;
    let ripple = 0; // radius of the ring sent out on load and on tap
    let origin = { x: SIZE / 2, y: SIZE / 2 };
    let frame = 0;

    const draw = () => {
      let moving = false;
      if (ripple !== null) {
        ripple += 0.22;
        if (ripple > SIZE * 1.5) ripple = null;
        else moving = true;
      }
      DOTS.forEach((dot, i) => {
        let target = dot.r;
        if (pointer) {
          const near = 1 - Math.hypot(dot.x - pointer.x, dot.y - pointer.y) / REACH;
          if (near > 0) target += near * GROWTH;
        }
        if (ripple !== null) {
          const ring = 1 - Math.abs(Math.hypot(dot.x - origin.x, dot.y - origin.y) - ripple) / 1.6;
          if (ring > 0) target += ring * GROWTH;
        }
        target = Math.min(target, 0.46);
        const next = radii[i] + (target - radii[i]) * 0.2;
        if (Math.abs(next - radii[i]) < 0.0005) return;
        radii[i] = next;
        circles[i].setAttribute('r', next.toFixed(3));
        moving = true;
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const locate = (event) => {
      const box = svg.getBoundingClientRect();
      return {
        x: ((event.clientX - box.left) / box.width) * SIZE,
        y: ((event.clientY - box.top) / box.height) * SIZE,
      };
    };
    const onMove = (event) => {
      pointer = locate(event);
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    const onDown = (event) => {
      origin = locate(event);
      ripple = 0;
      wake();
    };

    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerleave', onLeave);
    svg.addEventListener('pointerdown', onDown);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
      svg.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div className="hero__mark" aria-hidden="true">
      <svg ref={svgRef} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <rect width={SIZE} height={SIZE} fill="transparent" />
        {DOTS.map((dot) => (
          <circle
            key={`${dot.x}-${dot.y}`}
            cx={dot.x}
            cy={dot.y}
            r={dot.r}
            opacity={dot.lit ? 1 : 0.45}
          />
        ))}
      </svg>
      <EarlyDrop />
    </div>
  );
}
