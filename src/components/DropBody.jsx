import water from '../assets/drop.webp?inline';
import './DropBody.css';

// Pika as a still picture of the water that lib/drop.js draws. It is part of the page's
// HTML, so it shows before any script has loaded, and it stands in until WebGL is ready.
export function DropBody() {
  return <image className="drop-body" href={water} x="-20" y="-20" width="140" height="140" />;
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
