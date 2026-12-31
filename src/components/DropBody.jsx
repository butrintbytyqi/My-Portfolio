import './DropBody.css';

// Pika as a plain drawing. It is part of the page's HTML, so it shows before any script
// has loaded, and it stands in for the WebGL water until that is ready (see lib/drop.js).
export function DropBody() {
  return (
    <g className="drop-body">
      <defs>
        <radialGradient id="drop-water" cx="0.3" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#2F6FE0" />
          <stop offset="0.5" stopColor="#4F97FA" />
          <stop offset="1" stopColor="#B9E6FF" />
        </radialGradient>
      </defs>
      <path
        fill="url(#drop-water)"
        d="M50 0C54 7 61 10 67 15C80 26 88 40 88 56A38 38 0 0 1 12 56C12 40 20 26 33 15C39 10 46 7 50 0Z"
      />
      <ellipse cx="38" cy="30" rx="4.5" ry="13" transform="rotate(20 38 30)" fill="#fff" opacity="0.9" />
    </g>
  );
}

export function DropEyes() {
  return (
    <>
      <ellipse cx="37" cy="57" rx="5.4" ry="7.4" />
      <ellipse cx="63" cy="57" rx="5.4" ry="7.4" />
      <circle cx="39" cy="54" r="2" fill="#fff" />
      <circle cx="65" cy="54" r="2" fill="#fff" />
    </>
  );
}

// Waits on the opening screen's object, exactly where the guide then takes over.
export default function EarlyDrop() {
  return (
    <svg className="early-drop" viewBox="0 0 100 100" aria-hidden="true">
      <DropBody />
      <DropEyes />
      <ellipse cx="50" cy="70" rx="6.5" ry="1.6" />
    </svg>
  );
}
