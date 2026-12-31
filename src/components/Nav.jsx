import { useEffect, useRef, useState } from 'react';
import { navItems } from '../data/nav';
import { profile } from '../data/profile';
import { glass } from '../lib/glass';
import './Nav.css';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      close();
      // Focus may be on a link inside the menu, which is about to be hidden.
      toggleRef.current?.focus();
    };
    const onOutside = (event) => {
      if (!navRef.current?.contains(event.target)) close();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open]);

  return (
    <header className="nav" ref={navRef}>
      <div className="nav__bar">
        <a ref={glass} href="#top" className="glass nav__pill nav__home" aria-label="Back to top" onClick={close}>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <path d="M3.5 9 10 3.5 16.5 9v7.5h-4.5v-4.5h-4v4.5H3.5z" />
          </svg>
        </a>
        <button
          ref={(button) => {
            toggleRef.current = button;
            glass(button);
          }}
          type="button"
          className="glass nav__pill nav__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
        >
          {open ? 'Close' : 'Menu'}
          <span className={`nav__lines ${open ? 'nav__lines--open' : ''}`} aria-hidden="true" />
        </button>
        {/* Guide.jsx puts its sound button here. */}
        <span id="guide-control" className="nav__slot" />
        <a ref={glass} href="#contact" className="glass nav__pill nav__contact" onClick={close}>Contact</a>
      </div>

      <nav ref={glass} id="menu" className={`glass glass--thick nav__menu ${open ? 'nav__menu--open' : ''}`} aria-label="Sections">
        <ol>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="nav__link" onClick={close}>
                <span className="quiet" aria-hidden="true">{item.number}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
        <ul className="nav__social">
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a href={profile.cvUrl} download="ButrintBytyqiCV.pdf">CV ↓</a></li>
        </ul>
      </nav>
    </header>
  );
}
